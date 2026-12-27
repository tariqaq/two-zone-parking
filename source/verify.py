import json,random,sys,re
from collections import defaultdict,deque
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open(D+'data.json',encoding='utf-8'));PARTS=J['PARTS'];NETS=J['NETS']
P={p['id']:p for p in PARTS};WIRES=[w for n in NETS for w in n['wires']]
OUT=[];ERR=[];RES={}
def log(s):OUT.append(s)
def err(cat,msg):ERR.append((cat,msg))
# ---------- holes and nodes
def parse(h):
    m=re.match(r'^BB([1-5]) (?:([a-j])(\d+)|([TB][+-])(\d+))$',h)
    if not m:return None
    return (int(m[1]),m[2] or m[4],int(m[3] or m[5]))
def strip(h):
    p=parse(h)
    if not p:return h
    b,r,c=p
    if len(r)==2:return 'BB%d %s %s'%(b,r,'left' if c<=31 else 'right')
    return 'BB%d %d %s'%(b,c,'a-e' if r<='e' else 'f-j')
up={}
def find(k):
    up.setdefault(k,k)
    while up[k]!=k:up[k]=up[up[k]];k=up[k]
    return k
def join(a,b):up[find(a)]=find(b)
for w in WIRES:join(strip(w['from']),strip(w['to']))
pins={(p['id'],q['n']):q for p in PARTS for q in p['pins']}
def N(i,n):return find(strip(pins[(i,n)]['hole']))
def hn(i,n):return '%s.%d@%s'%(i,n,pins[(i,n)]['hole'])
# ---------- static: holes
used=defaultdict(list)
for p in PARTS:
    for q in p['pins']:used[q['hole']].append('%s.%d'%(p['id'],q['n']))
for w in WIRES:used[w['from']].append(w['id']+' from');used[w['to']].append(w['id']+' to')
for h,u in used.items():
    if len(u)>(2 if h.startswith('J1') else 1):err('holes','hole %s used by %s'%(h,u))
    p=parse(h)
    if not p:
        if h not in('J1 +','J1 -'):err('holes','bad hole '+h)
    else:
        b,r,c=p
        if not(1<=c<=63) or (len(r)==2 and not(3<=c<=61 and (c-3)%6!=5)):err('holes','nonexistent hole '+h)
log('holes used: %d, pins %d, wires %d'%(len(used),len(pins),len(WIRES)))
VR=[p['id'] for p in PARTS if p['kind']=='REG'][0];JK=[p['id'] for p in PARTS if p['kind']=='J'][0]
VCC=N(VR,3);GND=N(JK,2);VIN=N(VR,1)
if len({VCC,GND,VIN})!=3:err('power','VCC/GND/VIN shorted')
if N(JK,1)!=VIN:err('power','J1+ does not reach VR1 IN')
if N(VR,2)!=GND:err('power','VR1 GND pin not on GND')
for b in range(1,6):
    for r in('T+','T-','B+','B-'):
        for c in(3,61):
            if find(strip('BB%d %s%d'%(b,r,c)))!=(VCC if r[1]=='+' else GND):err('power','rail BB%d %s col %d not powered'%(b,r,c))
# ---------- pinouts (Gate 2 section 4)
def pl(s):return s.split()
PIN={'74LS191':pl("B QB QA CTEN DU QC QD GND D C LOAD MM RCO CLK A VCC"),
'74LS175':pl("CLR 1Q 1Qn 1D 2D 2Qn 2Q GND CLK 3Q 3Qn 3D 4D 4Qn 4Q VCC"),
'74LS85':pl("B3 ILT IEQ IGT OGT OEQ OLT GND B0 A0 B1 A1 A2 B2 A3 VCC"),
'74LS283':pl("S2 B2 A2 S1 A1 B1 C0 GND C4 S4 B4 A4 S3 A3 B3 VCC"),
'74LS47':pl("B C LT BI RBI D A GND e d c b a g f VCC"),
'NE555':pl("GND TRIG OUT RESET CONT THRES DISCH VCC")}
OUTS={'74LS191':['QA','QB','QC','QD','MM','RCO'],'74LS175':['1Q','1Qn','2Q','2Qn','3Q','3Qn','4Q','4Qn'],'74LS85':['OGT','OEQ','OLT'],'74LS283':['S1','S2','S3','S4','C4'],'74LS47':list('abcdefg'),'NE555':['OUT']}
def inv(t):return [([a],y) for a,y in((1,2),(3,4),(5,6),(9,8),(11,10),(13,12))]
def quad():return [([1,2],3),([4,5],6),([9,10],8),([12,13],11)]
GATES={'74LS04':(inv(0),lambda v:1-v[0]),'74LS14':(inv(0),lambda v:1-v[0]),'74LS08':(quad(),lambda v:v[0]&v[1]),'74LS32':(quad(),lambda v:v[0]|v[1]),'74LS86':(quad(),lambda v:v[0]^v[1]),'74LS11':([([1,2,13],12),([3,4,5],6),([9,10,11],8)],lambda v:v[0]&v[1]&v[2])}
ICS=[p for p in PARTS if p['kind']=='IC']
outpins=[];inpins=[]
for p in ICS:
    t=p['type'];n=len(p['pins'])
    if t in GATES:
        g,_=GATES[t];o=[y for _,y in g];i=[x for a,_ in g for x in a];v,gd=14,7
    else:
        names=PIN[t];v=len(names);gd=names.index('GND')+1
        o=[names.index(x)+1 for x in OUTS[t]];i=[k for k in range(1,v+1) if k not in o and k not in(v,gd)]
        if t=='NE555':i=[4]
    if n!=v:err('pinout','%s %s has %d pins'%(p['id'],t,n))
    if N(p['id'],v)!=VCC:err('power',hn(p['id'],v)+' VCC pin not on +5V')
    if N(p['id'],gd)!=GND:err('power',hn(p['id'],gd)+' GND pin not on GND')
    outpins+= [(p['id'],k) for k in o];inpins+=[(p['id'],k) for k in i]
    # geometry
    cols=[parse(q['hole']) for q in sorted(p['pins'],key=lambda q:q['n'])];c0=cols[0][2];h=n//2
    for k,x in enumerate(cols):
        exp=('e',c0+k) if k<h else ('f',c0+n-1-k)
        if (x[1],x[2])!=exp:err('orientation','%s pin %d at %s, expected %s%d'%(p['id'],k+1,pins[(p['id'],k+1)]['hole'],*exp))
for p in PARTS:
    if p['kind']=='DISP':
        c0=parse(p['pins'][0]['hole'])[2]
        for q in p['pins']:
            exp=('d',c0+q['n']-1) if q['n']<=5 else ('h',c0+10-q['n'])
            if parse(q['hole'])[1:]!=exp:err('orientation','%s wrong position'%hn(p['id'],q['n']))
        for k in(3,8):
            if N(p['id'],k)!=VCC:err('power',hn(p['id'],k)+' common not on +5V')
# ---------- passive elements
def ohms(v):
    m=re.match(r'^([\d.]+)([kM]?)([\d]*)$',v.replace(' Ohm',''))
    f=float(m[1]+('.'+m[3] if m[3] else ''));return f*{'':1,'k':1e3,'M':1e6}[m[2]]
RS=[(p['id'],N(p['id'],1),N(p['id'],2),ohms(p['value'])) for p in PARTS if p['kind']=='R']
for r in RS:
    if r[1]==r[2]:err('shorts','%s both leads on one node'%r[0])
for p in PARTS:
    if p['kind'] in('C','CE','LED') and N(p['id'],1)==N(p['id'],2):err('shorts',p['id']+' leads on one node')
# outputs
drv=defaultdict(list)
for i,k in outpins:drv[N(i,k)].append((i,k))
for nd,l in drv.items():
    if len(l)>1:err('outputs','outputs joined: '+', '.join(hn(*x) for x in l))
    if nd in(VCC,GND,VIN):err('outputs','output on rail: '+', '.join(hn(*x) for x in l))
log('driven output nodes: %d'%len(drv))
BTN=[p for p in PARTS if p['kind']=='SW'];btn={}
for p in BTN:
    q=p['id']
    if N(q,1)!=N(q,2) or N(q,3)!=N(q,4):err('button','%s left pins or right pins not common'%q)
    l,r=N(q,1),N(q,3)
    if l!=VCC or r in(VCC,GND) or r in drv:err('button','%s left not +5V or right bad'%q)
    c=[parse(pins[(q,k)]['hole']) for k in(1,2,3,4)]
    if not(c[0][2]==c[1][2] and c[2][2]==c[3][2] and c[0][1]=='f' and c[1][1]=='e'):err('button',q+' footprint')
    btn[p['label']]=r
# floating inputs
pull={}
for i,a,b,o in RS:
    for x,y in((a,b),(b,a)):
        if y in(VCC,GND) and x not in(VCC,GND):
            if x in pull and pull[x]!=(y==VCC):err('pulls','node pulled both ways near '+i)
            pull[x]=int(y==VCC)
floating=[]
for i,k in inpins:
    nd=N(i,k)
    if nd not in(VCC,GND) and nd not in drv and nd not in pull:floating.append(hn(i,k));err('floating','input %s floating'%hn(i,k))
def what(nd):return '+5V' if nd==VCC else 'GND' if nd==GND else 'signal'
allpins=defaultdict(list)
for (i,k),q in pins.items():allpins[find(strip(q['hole']))].append((i,k))
spare=[]
for p in ICS:
    if p['type'] in GATES:
        for a,y in GATES[p['type']][0]:
            if len(allpins[N(p['id'],y)])==1:
                d=[(k,what(N(p['id'],k))) for k in a]
                spare.append('%s %s gate out pin %d: '%(p['id'],p['type'],y)+', '.join('pin %d(%s)=%s'%(k,pins[(p['id'],k)]['hole'],w) for k,w in d))
                if any(w=='signal' for _,w in d):err('floating','spare gate input not tied: '+spare[-1])
# NE555
u=[p['id'] for p in ICS if p['type']=='NE555'][0]
def rbetween(a,b,v):return any({x,y}=={a,b} and o==v for _,x,y,o in RS)
def cap(a,b,val):return any(p['kind'] in('C','CE') and {N(p['id'],1),N(p['id'],2)}=={a,b} and p['value'].startswith(val) for p in PARTS)
for ok,m in [(N(u,2)==N(u,6),'2-6 joined'),(rbetween(VCC,N(u,7),10e3),'10k 7-VCC'),(rbetween(N(u,7),N(u,6),68e3),'68k 7-6'),(cap(N(u,6),GND,'0.1'),'100n 6-GND'),(cap(N(u,5),GND,'10 n'),'10n 5-GND'),(N(u,4)==VCC,'4 to VCC')]:
    if not ok:err('ne555','NE555 missing '+m)
# resistor values per spec
for lab in('A_IN','A_OUT','B_IN','B_OUT'):
    if not rbetween(btn[lab],GND,1000):err('values','no 1k pulldown on '+lab)
if not rbetween(btn['Master-rst'],GND,470):err('values','no 470 pulldown on Master-rst')
# decoupling
taken=set();miss=[]
for p in ICS:
    v=len(p['pins']) ;vs=strip(pins[(p['id'],v if p['type']!='NE555' else 8)]['hole'])
    for c in PARTS:
        if c['kind']=='C' and c['value'].startswith('0.1 uF') and c['id'] not in taken and {strip(c['pins'][0]['hole']),strip(c['pins'][1]['hole'])}&{vs} and GND in(N(c['id'],1),N(c['id'],2)):taken.add(c['id']);break
    else:miss.append(p['id']);err('decoupling','no local 0.1uF for '+p['id'])
log('decoupling: %d/%d ICs'%(len(ICS)-len(miss),len(ICS)))
# orientation
for p in PARTS:
    i=p['id']
    if p['kind']=='CE' and not(N(i,1) in(VCC,VIN) and N(i,2)==GND):err('orientation','electrolytic %s + %s - %s'%(i,hn(i,1),hn(i,2)))
    if p['kind']=='NPN':
        e,b,c=N(i,1),N(i,2),N(i,3);cs=[parse(pins[(i,k)]['hole'])[2] for k in(1,2,3)]
        if e!=GND or not any(rbetween(N(i,2),o,3300) and rbetween(o,VCC,2200) for o in drv) or b in drv or c in drv or cs!=list(range(cs[0],cs[0]+3)):err('orientation','transistor %s E/B/C wrong'%i)
    if p['kind']=='REG':
        cs=[parse(pins[(i,k)]['hole'])[2] for k in(1,2,3)]
        if cs!=list(range(cs[0],cs[0]+3)):err('orientation','regulator pin order')
Q=[p['id'] for p in PARTS if p['kind']=='NPN'][0]
# series resistors
LEDS={p['label']:p['id'] for p in PARTS if p['kind']=='LED'}
DISPS={p['label']:p['id'] for p in PARTS if p['kind']=='DISP'}
SEG={1:'e',2:'d',4:'c',6:'b',7:'a',9:'f',10:'g'}
sinks=set(drv)|{N(Q,3)}
ledpath={};segpath={}
for lab,i in LEDS.items():
    a,c=N(i,1),N(i,2)
    r=[(x[0],x[2] if x[1]==c else x[1],x[3]) for x in RS if c in x[1:3]]
    if a!=VCC or len(r)!=1 or r[0][2]!=470 or r[0][1] not in sinks or len(allpins[c])!=2:err('led','%s %s anode %s cathode %s resistors %s'%(i,lab,hn(i,1),hn(i,2),r))
    else:ledpath[lab]=r[0][1]
nseg=0
for lab,i in DISPS.items():
    for k,s in SEG.items():
        nd=N(i,k)
        r=[(x[0],x[2] if x[1]==nd else x[1],x[3]) for x in RS if nd in x[1:3]]
        if len(allpins[nd])==1:
            if lab!='TENS' or s in 'bc':err('segment','%s seg %s unconnected %s'%(i,s,hn(i,k)))
            continue
        if len(r)!=1 or r[0][2]!=470 or r[0][1] not in sinks or len(allpins[nd])!=2:err('segment','%s %s seg %s %s resistors %s'%(i,lab,s,hn(i,k),r))
        else:segpath[(lab,s)]=r[0][1];nseg+=1
    if len(allpins[N(i,5)])!=1:err('segment',hn(i,5)+' DP connected')
log('LEDs with single 470: %d/%d; lit segments with single 470: %d (expect 23)'%(len(ledpath),len(LEDS),nseg))
# decoder outputs reach the matching segment letter
for (lab,s),nd in segpath.items():
    if lab!='TENS':
        d=drv.get(nd,[(None,0)])[0]
        if d[0] is None or PIN['74LS47'][d[1]-1]!=s:err('segment','%s seg %s driven by %s'%(lab,s,d))
# ---------- simulator
FONT=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','cdefg','abc','abcdefg','abcfg','deg','cdg','bfg','adfg','defg','']
QB=N(Q,2);T_R=([x for x in RS if QB in x[1:3]] or [(None,QB,GND,0)])[0];base_src=T_R[1] if T_R[2]==QB else T_R[2]
class Sim:
    def __init__(s,seed=0):
        rnd=random.Random(seed)
        s.pressed=set();s.clk555=0;s.state={};s.V={}
        for p in ICS:
            if p['type']=='74LS191':s.state[p['id']]=rnd.randrange(16)
            if p['type']=='74LS175':s.state[p['id']]=[rnd.randrange(2) for _ in range(4)]
        s.readers=defaultdict(set)
        for i,k in inpins:s.readers[N(i,k)].add(i)
        s.readers[base_src].add(Q)
        s.ov={}
        for p in ICS:
            for i,k in outpins:pass
        s.outval={(i,k):1 for i,k in outpins};s.outval[(Q,3)]=1
        s.hazard=0
        for nd in set(find(strip(q['hole'])) for q in pins.values()):s.V[nd]=s.resolve(nd)
        s.prevclk={}
        s.settle([p['id'] for p in ICS]+[Q]);s.prevclk=s.clocks()
    def resolve(s,nd):
        if nd==VCC:return 1
        if nd==GND:return 0
        if nd in drv:
            i,k=drv[nd][0];v=s.outval[(i,k)]
            if P[i]['type']=='74LS47' and v==1:return pull.get(nd,1)
            return v
        if nd==N(Q,3) and s.outval[(Q,3)]==0:return 0
        for l,r in btn.items():
            if r==nd and l in s.pressed:return 1
        return pull.get(nd,1)
    def I(s,i,name):return s.V[N(i,PIN[P[i]['type']].index(name)+1)]
    def ev(s,i):
        if i==Q:return {(Q,3):0 if s.V[base_src] else 1}
        t=P[i]['type']
        if t in GATES:
            g,f=GATES[t];return {(i,y):f([s.V[N(i,k)] for k in a]) for a,y in g}
        I=lambda n:s.I(i,n);o={}
        if t=='74LS191':
            if not I('LOAD'):s.state[i]=I('A')|I('B')<<1|I('C')<<2|I('D')<<3
            q=s.state[i];o={'QA':q&1,'QB':q>>1&1,'QC':q>>2&1,'QD':q>>3&1,'MM':0,'RCO':1}
        elif t=='74LS175':
            if not I('CLR'):s.state[i]=[0]*4
            for k,q in enumerate(s.state[i]):o['%dQ'%(k+1)]=q;o['%dQn'%(k+1)]=1-q
        elif t=='74LS283':
            a=sum(I('A%d'%k)<<(k-1) for k in(1,2,3,4));b=sum(I('B%d'%k)<<(k-1) for k in(1,2,3,4));x=a+b+I('C0')
            o={'S1':x&1,'S2':x>>1&1,'S3':x>>2&1,'S4':x>>3&1,'C4':x>>4}
        elif t=='74LS85':
            a=sum(I('A%d'%k)<<k for k in range(4));b=sum(I('B%d'%k)<<k for k in range(4))
            if a>b:g,e,l=1,0,0
            elif a<b:g,e,l=0,0,1
            else:
                il,ie,ig=I('ILT'),I('IEQ'),I('IGT')
                if ie:g,e,l=0,1,0
                else:e=0;g,l=(0,0) if ig and il else (1,1) if not ig and not il else (ig,il)
            o={'OGT':g,'OEQ':e,'OLT':l}
        elif t=='74LS47':
            x=I('A')|I('B')<<1|I('C')<<2|I('D')<<3
            bi=s.V[N(i,4)]
            if not bi:on=''
            elif not I('LT'):on='abcdefg'
            elif not I('RBI') and x==0:on=''
            else:on=FONT[x]
            o={c:0 if c in on else 1 for c in 'abcdefg'}
        elif t=='NE555':o={'OUT':s.clk555 if I('RESET') else 0}
        return {(i,PIN[t].index(n)+1):v for n,v in o.items()}
    def upd(s,nd,q):
        v=s.resolve(nd)
        if s.V[nd]!=v:
            s.V[nd]=v
            for i in s.readers[nd]:q.append(i)
    def settle(s,ids=(),nodes=()):
        q=deque(ids)
        for nd in nodes:s.upd(nd,q)
        n=0
        while q:
            i=q.popleft();n+=1
            if n>5000:raise Exception('oscillation at '+i)
            for key,v in s.ev(i).items():
                if s.outval[key]!=v:
                    s.outval[key]=v;s.upd(N(*key),q)
    def clocks(s):return {p['id']:s.I(p['id'],'CLK') for p in ICS if p['type'] in('74LS191','74LS175')}
    def edges(s):
        c=s.clocks();rise=[i for i in c if c[i] and not s.prevclk[i]];s.prevclk=c
        new={}
        for i in rise:
            if P[i]['type']=='74LS175':new[i]=[s.I(i,'%dD'%k) for k in(1,2,3,4)]
            elif not s.I(i,'CTEN') and s.I(i,'LOAD'):new[i]=(s.state[i]+(-1 if s.I(i,'DU') else 1))%16
        s.state.update(new);s.settle(list(new))
    def ctl(s):return [(i,s.I(i,'CTEN'),s.I(i,'DU'),s.I(i,'CLK'),s.I(i,'LOAD')) for i in s.state if P[i]['type']=='74LS191']
    def half(s):
        before=s.ctl();s.clk555^=1;s.settle([u]);s.edges()
        for a,b in zip(before,s.ctl()):
            # D/U' or CTEN' moving while CLK LOW (not during reset)
            if (a[1:3]!=b[1:3]) and not b[3] and b[4]:s.hazard+=1
    def tick(s,n=1):
        for _ in range(2*n):s.half()
    def set(s,pressed):
        ch=s.pressed^set(pressed);s.pressed=set(pressed);s.settle(nodes=[btn[l] for l in ch]);s.edges()
    def press(s,b,hold=4,gap=4):
        b={b} if isinstance(b,str) else set(b)
        s.set(s.pressed|b);s.tick(hold);s.set(s.pressed-b);s.tick(gap)
    def reset(s):s.press('Master-rst',3,3)
    def cnt(s):return tuple(s.state[i] for i in sorted([p['id'] for p in ICS if p['type']=='74LS191'],key=lambda x:int(x[1:])))
    def low(s,nd):
        return s.V[nd]==0
    def led(s,l):return l in ledpath and s.low(ledpath[l])
    def disp(s,d):
        on=''.join(c for c in 'abcdefg' if (d,c) in segpath and s.low(segpath[(d,c)]))
        if on=='':return ''
        return FONT.index(on) if on in FONT else '?'+on
def expect(A,B):
    T=14-A-B;full=(A==7,B==7)
    return {'Zone A':A,'Zone B':B,'TENS':1 if T>=10 else '','ONES':T%10,'FULL_A':A==7,'FULL_B':B==7,'EMPTY_A':A==0,'EMPTY_B':B==0,'AV_A':0<A<7,'AV_B':0<B<7,'NONE':A==7 and B==7,'REC_A':A<=B and not(A==7 and B==7),'REC_B':A>B}
fails=defaultdict(list)
def check(s,A,B,tag):
    e=expect(A,B);g={k:(s.disp(k) if k in DISPS else s.led(k)) for k in e}
    bad={k:(g[k],e[k]) for k in e if g[k]!=e[k]}
    if s.cnt()!=(A,B):bad['count']=(s.cnt(),(A,B))
    if bad:fails[tag].append('A=%d B=%d got/exp %s'%(A,B,bad))
    return not bad
def T(name,n):
    RES[name]='%s (%d checks, %d failures)'%('PASS' if not fails[name] else 'FAIL',n,len(fails[name]))
    for f in fails[name][:8]:err('sim:'+name,f)
# reset, from 40 random power-up states
for k in range(40):
    s=Sim(k);s.tick(3);s.reset();check(s,0,0,'reset')
T('reset',40)
# 64 pairs by presses
s=Sim(1);s.tick(3);s.reset();A=B=0;n=0
for a in range(8):
    if a:s.press('A_IN');A+=1
    for j in range(8):
        if j:
            d=1 if a%2==0 else -1;s.press('B_IN' if d>0 else 'B_OUT');B+=d
        check(s,A,B,'64pairs');n+=1
T('64pairs',n)
def goto(A,B):
    s=Sim(2);s.tick(3);s.reset()
    for _ in range(A):s.press('A_IN')
    for _ in range(B):s.press('B_IN')
    return s
# clamps
n=0
for other in range(8):
    for z in 'AB':
        for lim,b in((0,'_OUT'),(7,'_IN')):
            A,B=(lim,other) if z=='A' else (other,lim);s=goto(A,B)
            for _ in range(9):s.press(z+b);check(s,A,B,'clamp');n+=1
T('clamp',n)
# simultaneous
n=0
for A in range(8):
    for B in range(8):
        s=goto(A,B)
        for grp in(('A_IN','A_OUT'),('B_IN','B_OUT'),('A_IN','A_OUT','B_IN','B_OUT')):
            for h in(0,1):
                if h:s.half()
                s.press(grp);check(s,A,B,'simultaneous');n+=1
T('simultaneous',n)
n=0
for b,d in(('A_IN',(1,0)),('A_OUT',(-1,0)),('B_IN',(0,1)),('B_OUT',(0,-1))):
    s=goto(3,3);s.set({b});s.tick(3000);check(s,3+d[0],3+d[1],'longhold');s.set(set());s.tick(10);check(s,3+d[0],3+d[1],'longhold');n+=2
T('longhold',n)
n=0
for b in('A_IN','A_OUT','B_IN','B_OUT'):
    for A,B in((0,0),(7,7),(3,4)):
        s=goto(A,B)
        ok0=not s.led('GOP');s.set({b});s.tick(3);held=[]
        for _ in range(40):s.half();held.append(s.led('GOP'))
        s.set(set());s.tick(4);n+=1
        if not(ok0 and all(held) and not s.led('GOP')):fails['gateop'].append('%s at %d,%d idle=%s held=%s after=%s'%(b,A,B,ok0,all(held),s.led('GOP')))
T('gateop',n)
s=goto(2,5);n=0
for _ in range(5):
    a=s.led('RST');s.set({'Master-rst'});b=s.led('RST');s.tick(5);c=s.led('RST');check(s,0,0,'resetled');s.set(set());d=s.led('RST');s.tick(3);n+=1
    if a or not b or not c or d:fails['resetled'].append((a,b,c,d))
T('resetled',n)
# random walk against an edge-sampled reference model
rnd=random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 7)
s=Sim(3);s.tick(3);s.reset()
NAMES=['A_IN','A_OUT','B_IN','B_OUT'];cnt=[0,0];hist=[{n:0 for n in NAMES}]*2
presses=0;resets=0;checks=0;held=set();hz0=s.hazard;reach=set()
def mhalf():
    global cnt,hist
    s.half()
    if s.clk555==0:   # SYS_n rising edge
        a,b=hist[-2],hist[-1]
        if 'Master-rst' not in held:
            for z,i,o in((0,'A_IN','A_OUT'),(1,'B_IN','B_OUT')):
                d=(b[i] and not a[i])-(b[o] and not a[o])
                cnt[z]=min(7,max(0,cnt[z]+d))
        hist=[b,{n:int(n in held) for n in NAMES}]
while presses<24000 or checks<20000:
    nb=rnd.choice(NAMES+['A_IN','B_IN'] if (presses//600)%2==0 else NAMES+['A_OUT','B_OUT'])
    if rnd.random()<0.003:nb='Master-rst'
    if nb in held:held.discard(nb)
    else:
        held.add(nb)
        if nb!='Master-rst':presses+=1
    if 'Master-rst' in held and nb!='Master-rst' and rnd.random()<.5:held.discard('Master-rst')
    if 'Master-rst' in held:
        if 'Master-rst' not in s.pressed:resets+=1
        cnt=[0,0]
    s.set(held)
    for _ in range(rnd.randrange(0,6)):mhalf()
    checks+=1;reach.add(tuple(cnt))
    check(s,cnt[0],cnt[1],'random')
    if len(fails['random'])>20:break
log('random: %d car-button presses, %d resets, %d state checks, %d pairs visited'%(presses,resets,checks,len(reach)))
T('random',checks)
log('74LS191 D/U or CTEN changes while CLK low (outside reset): %d'%(s.hazard-hz0))
if s.hazard-hz0:err('timing','CTEN/DU changed with CLK low %d times'%(s.hazard-hz0))
# LED drivers vs Gate 3 table
exp={'GOP':('U2',10),'FULL_A':('U10',12),'FULL_B':('U11',12),'EMPTY_A':('U24',2),'EMPTY_B':('U24',4),'NONE':('U24',6),'AV_A':('U25',3),'AV_B':('U25',6),'REC_A':('U25',8),'REC_B':('U25',11)}
log('LED drivers: '+', '.join('%s=%s.%d'%(l,*drv[n][0]) for l,n in ledpath.items() if n in drv))
for l,e in exp.items():
    if drv.get(ledpath.get(l),[None])[0]!=e:err('mapping','%s LED driver differs from Gate 3 table %s'%(l,e))
# ---------- compare with net names
node_names=defaultdict(set);name_nodes=defaultdict(set);diff=[]
for (i,k),q in pins.items():
    nd=find(strip(q['hole']))
    if q['net']:node_names[nd].add(q['net']);name_nodes[q['net']].add(nd)
    elif len(allpins[nd])>1:diff.append('%s has no net but connects to %s'%(hn(i,k),allpins[nd]))
for nd,v in node_names.items():
    if len(v)>1:diff.append('one node carries names %s: %s'%(v,allpins[nd]))
for n,v in name_nodes.items():
    if len(v)>1:diff.append('net %s split over %d nodes'%(n,len(v)))
for n in NETS:
    got={'%s.%d'%x for nd in name_nodes.get(n['name'],()) for x in allpins[nd]}
    if got!=set(n['pins']):diff.append('net %s pin list differs: extra %s missing %s'%(n['name'],got-set(n['pins']),set(n['pins'])-got))
    for w in n['wires']:
        if find(strip(w['from'])) not in name_nodes.get(n['name'],()):diff.append('wire %s %s-%s not on net %s'%(w['id'],w['from'],w['to'],n['name']))
for d in diff:err('netnames',d)
# wire path ends vs hole positions
ROWY={'a':0,'b':2,'c':4,'d':6,'e':8,'f':14,'g':16,'h':18,'i':20,'j':22,'T-':28,'T+':30,'B+':-6,'B-':-8}
def xy(h):
    if h=='J1 +':return(140,90)
    if h=='J1 -':return(140,82)
    b,r,c=parse(h);return(c*2,ROWY[r]+(5-b)*44)
bad=[w['id'] for w in WIRES if tuple(w['path'][0][:2])!=xy(w['from']) or tuple(w['path'][-1][:2])!=xy(w['to']) or w['path'][0][2]!=0 or w['path'][-1][2]!=0]
if bad:err('paths','wire path ends not at from/to: %s'%bad[:20])
log('path ends checked: %d wires, %d mismatched'%(len(WIRES),len(bad)))
# ---------- report
cats=['holes','shorts','outputs','floating','power','pinout','orientation','button','pulls','ne555','values','decoupling','led','segment','mapping','netnames','paths','timing']
rep=['VERIFY REPORT','','SIMULATION']+['  %s: %s'%x for x in RES.items()]+['','STATIC']+['  %s: %s'%(c,'PASS' if not any(e[0]==c for e in ERR) else 'FAIL (%d)'%sum(e[0]==c for e in ERR)) for c in cats]+['','INFO']+['  '+x for x in OUT]+['','SPARE GATE INPUTS (%d spare gates)'%len(spare)]+['  '+x for x in spare]+['','ERRORS (%d)'%len(ERR)]+['  [%s] %s'%e for e in ERR]
open(D+'verify.txt','w').write('\n'.join(rep)+'\n');print('\n'.join(rep))
