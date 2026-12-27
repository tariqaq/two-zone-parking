"""Labelled 2D top views of the five-breadboard circuit. Reads data.json next to this file, writes img/*.png."""
import json, math, re, os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'data.json'), encoding='utf-8'))
BOARDS, PARTS, NETS = D['BOARDS'], D['PARTS'], D['NETS']
OUT = os.path.join(HERE, 'img')
ROWY = {'a':0,'b':2,'c':4,'d':6,'e':8,'f':14,'g':16,'h':18,'i':20,'j':22,'T-':28,'T+':30,'B+':-6,'B-':-8}
PITCH, SS = 44, 2
NB = max(int(b['id'][2:]) for b in BOARDS)
Y0 = {int(b['id'][2:]): (NB - int(b['id'][2:])) * PITCH for b in BOARDS}
WCOL = {'red':(214,40,40),'black':(20,20,20),'blue':(30,100,215),'green':(25,150,70),'yellow':(240,190,0)}
LEDCOL = {'red':(230,50,45),'green':(40,175,80),'yellow':(250,200,20),'blue':(40,110,230)}
INK, BG, BOARD = (30,30,30), (255,255,255), (243,242,237)
WIRES = [dict(w, net=n['name'], color=w.get('color') or n['color']) for n in NETS for w in n['wires']]

def parse(h):
    m = re.match(r'^BB(\d) (?:([a-j])(\d+)|([TB][+-])(\d+))$', h)
    if not m: return None
    return (int(m[1]), m[2] or m[4], int(m[3] or m[5]))

def hole(h):
    if h == 'J1 +': return (140, J1Y + 2)
    if h == 'J1 -': return (140, J1Y - 6)
    b, r, c = parse(h)
    return (c * 2, ROWY[r] + Y0[b])

jp = next((p for p in PARTS if p['kind'] == 'J'), None)
J1Y = (jp['box'][1] + jp['box'][3]) / 2 + 2 if jp else 2 * PITCH
J1Y = 2 * PITCH

def bno(x):
    p = parse(x)
    return p[0] if p else None

_fc = {}
def font(px, bold=False):
    k = (px, bold)
    if k not in _fc:
        _fc[k] = ImageFont.truetype('C:/Windows/Fonts/' + ('arialbd.ttf' if bold else 'arial.ttf'), max(6, int(round(px))))
    return _fc[k]

def overlap(a, b):
    return max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(0, min(a[3], b[3]) - max(a[1], b[1]))

class View:
    def __init__(s, width, xmin, xmax, ymax, ymin, head, foot):
        s.s = width * SS / (xmax - xmin)
        s.xmin, s.ymax, s.head = xmin, ymax, head * SS
        s.W = width * SS
        s.H = int(s.head + (ymax - ymin) * s.s + foot * SS)
        s.im = Image.new('RGB', (s.W, s.H), BG)
        s.d = ImageDraw.Draw(s.im)
        s.mask = Image.new('L', (s.W, s.H), 0)
        s.md = ImageDraw.Draw(s.mask)
        s.texts, s.bodies, s.labels = [], [], []

    def X(s, x): return (x - s.xmin) * s.s
    def Y(s, y): return s.head + (s.ymax - y) * s.s
    def P(s, x, y): return (s.X(x), s.Y(y))
    def R(s, x0, y0, x1, y1): return [s.X(x0), s.Y(y1), s.X(x1), s.Y(y0)]

    def rect_of(s, cx, cy, t, f):
        l, tp, r, b = s.bbox(t, f)
        w, h = r - l, b - tp
        return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]

    def bbox(s, t, f):
        return s.d.multiline_textbbox((0, 0), t, font=f, align='center', spacing=0) if '\n' in t else f.getbbox(t)

    def text(s, cx, cy, t, px, fill=INK, bold=False, halo=None, record=True):
        f = font(px, bold)
        r = s.rect_of(cx, cy, t, f)
        l, tp = s.bbox(t, f)[:2]
        kw = dict(stroke_width=max(2, int(px * 0.14)), stroke_fill=halo) if halo else {}
        if '\n' in t:
            s.d.multiline_text((r[0] - l, r[1] - tp), t, font=f, fill=fill, align='center', spacing=0, **kw)
        else:
            s.d.text((r[0] - l, r[1] - tp), t, font=f, fill=fill, **kw)
        if record: s.texts.append((t, r))
        return r

    def place(s, t, px, cands, bold=False):
        """Choose the candidate centre (pixels) that avoids other text and bodies and covers the fewest wires."""
        f = font(px, bold)
        best = None
        for i, (cx, cy) in enumerate(cands):
            r = s.rect_of(cx, cy, t, f)
            g = [r[0] - 3, r[1] - 3, r[2] + 3, r[3] + 3]
            cost = i * 2.0
            cost += 100 * sum(overlap(g, q) for _, q in s.texts)
            cost += 60 * sum(overlap(g, q) for q in s.bodies)
            box = [int(v) for v in g]
            cost += sum(s.mask.crop(box).histogram()[255:]) * 1.0
            if r[0] < 0 or r[2] > s.W: cost += 1e9
            if best is None or cost < best[0]: best = (cost, cx, cy)
        return s.text(best[1], best[2], t, px, bold=bold, halo=(255, 255, 255))

    def save(s, name):
        s.im.resize((s.W // SS, s.H // SS), Image.LANCZOS).save(os.path.join(OUT, name), optimize=True)
        bad = []
        for i in range(len(s.texts)):
            for k in range(i + 1, len(s.texts)):
                a, b = s.texts[i], s.texts[k]
                if overlap(a[1], b[1]) > 4: bad.append((a[0], b[0], int(a[1][0] / SS), int(a[1][1] / SS)))
        print(name, s.W // SS, 'x', s.H // SS, 'text overlaps:', len(bad), bad[:12])

def draw_board(v, b):
    n = int(b['id'][2:]); y0, u = Y0[n], v.s
    v.d.rounded_rectangle(v.R(-2, y0 - 10.9, 130, y0 + 32.9), radius=u, fill=BOARD, outline=(150,150,145), width=2 * SS)
    v.d.rectangle(v.R(1, y0 + 9.6, 127, y0 + 12.4), fill=(222,220,212))
    for r, col, off in (('T+', (214,40,40), 0.95), ('T-', (30,100,215), -0.95), ('B+', (214,40,40), 0.95), ('B-', (30,100,215), -0.95)):
        yy = y0 + ROWY[r] + off
        for a, c in ((4.5, 62.5), (65.5, 123.5)):
            v.d.line([v.P(a, yy), v.P(c, yy)], fill=col, width=max(2, int(u * 0.18)))
        for x in (0.2, 127.8):
            v.text(v.X(x), v.Y(y0 + ROWY[r]), r[1], u * 2.1, fill=col, bold=True)
    hr = u * 0.42
    def dot(x, y):
        v.d.rectangle([v.X(x) - hr, v.Y(y) - hr, v.X(x) + hr, v.Y(y) + hr], fill=(120,118,112))
    for c in range(1, 64):
        for r in 'abcdefghij': dot(c * 2, y0 + ROWY[r])
        if 3 <= c <= 61 and (c - 3) % 6 != 5:
            for r in ('T+', 'T-', 'B+', 'B-'): dot(c * 2, y0 + ROWY[r])
        if c == 1 or c % 5 == 0:
            for yy in (32.05, -10.05):
                v.text(v.X(c * 2), v.Y(y0 + yy), str(c), u * 1.25, fill=(70,70,70), bold=True)
    for r in 'abcdefghij':
        for x in (0.2, 127.8):
            v.text(v.X(x), v.Y(y0 + ROWY[r]), r, u * 1.35, fill=(70,70,70))

def two(p):
    return hole(p['pins'][0]['hole']), hole(p['pins'][1]['hole'])

def capsule(v, a, c, width, fill, frac=0.66, maxlen=None, leg=(130,130,130)):
    u = v.s
    pa, pc = v.P(*a), v.P(*c)
    v.d.line([pa, pc], fill=leg, width=max(2, int(u * 0.3)))
    for q in (pa, pc):
        v.d.ellipse([q[0] - u * .45, q[1] - u * .45, q[0] + u * .45, q[1] + u * .45], fill=leg)
    dx, dy = pc[0] - pa[0], pc[1] - pa[1]
    L = math.hypot(dx, dy); ln = L * frac
    if maxlen: ln = min(ln, maxlen * u)
    ex, ey = dx / L, dy / L
    nx, ny = -ey * width * u / 2, ex * width * u / 2
    mx, my = (pa[0] + pc[0]) / 2, (pa[1] + pc[1]) / 2
    pts = [(mx + sx * ex * ln / 2 + sy * nx, my + sx * ey * ln / 2 + sy * ny) for sx, sy in ((-1,1),(1,1),(1,-1),(-1,-1))]
    v.d.polygon(pts, fill=fill, outline=(90,80,60))
    if maxlen is None and frac > .3: v.md.polygon(pts, fill=255)
    return (mx, my, ex, ey, ln)

def draw_passive_bodies(v, parts):
    u = v.s
    for p in parts:
        k = p['kind']
        if k == 'R':
            a, c = two(p)
            mx, my, ex, ey, ln = capsule(v, a, c, 1.5, (226,200,150))
            p['_g'] = (mx, my, ex, ey, ln)
        elif k == 'C':
            a, c = two(p)
            mx, my = (v.X(a[0]) + v.X(c[0])) / 2, (v.Y(a[1]) + v.Y(c[1])) / 2
            capsule(v, a, c, 0.3, (130,130,130), frac=0.05)
            r = u * 0.95
            box = [mx - r, my - r, mx + r, my + r]
            v.d.ellipse(box, fill=(240,160,60), outline=(120,70,20), width=SS)
            p['_g'] = (mx, my, r); v.bodies.append(box)
        elif k == 'CE':
            a, c = two(p)
            v.d.line([v.P(*a), v.P(*c)], fill=(130,130,130), width=int(u * .3))
            if p.get('box'):
                x0, y0, x1, y1 = p['box']
            else:
                x0, y0, x1, y1 = (a[0]+c[0])/2-2, (a[1]+c[1])/2-2, (a[0]+c[0])/2+2, (a[1]+c[1])/2+2
            box = v.R(x0, y0, x1, y1)
            v.d.ellipse(box, fill=(70,90,140), outline=(25,35,70), width=2 * SS)
            cx, cy = (box[0]+box[2])/2, (box[1]+box[3])/2
            for q, sign in ((a, '+'), (c, '-')):
                dx, dy = v.X(q[0]) - cx, v.Y(q[1]) - cy
                L = math.hypot(dx, dy) or 1
                v.text(cx + dx / L * u * 1.15, cy + dy / L * u * 1.15, sign, u * 1.5, fill=(255,255,255), bold=True, record=False)
            p['_g'] = (cx, cy, (box[2]-box[0])/2); v.bodies.append(box)

def draw_solid_bodies(v, parts):
    u = v.s
    for p in parts:
        k = p['kind']
        if k == 'IC':
            x0, y0, x1, y1 = p['box']; box = v.R(x0, y0, x1, y1)
            for q in p['pins']:
                x, y = hole(q['hole'])
                yy = y0 if y < (y0 + y1) / 2 else y1
                v.d.line([v.P(x, y), v.P(x, yy)], fill=(150,150,150), width=int(u * .7))
            v.d.rectangle(box, fill=(28,28,30), outline=(0,0,0), width=SS)
            cy = (box[1] + box[3]) / 2
            v.d.pieslice([box[0] - u * .9, cy - u * .9, box[0] + u * .9, cy + u * .9], -90, 90, fill=BOARD, outline=(170,170,170), width=SS)
            d0 = v.P(x0 + 1.0, y0 + 1.75)
            v.d.ellipse([d0[0]-u*.35, d0[1]-u*.35, d0[0]+u*.35, d0[1]+u*.35], fill=(255,255,255))
            v.bodies.append(box)
        elif k == 'LED':
            x0, y0, x1, y1 = p['box']; box = v.R(x0, y0, x1, y1)
            for q in p['pins']:
                v.d.line([v.P(*hole(q['hole'])), ((box[0]+box[2])/2, (box[1]+box[3])/2)], fill=(130,130,130), width=int(u * .35))
            v.d.ellipse(box, fill=LEDCOL.get(p['value'], (200,200,200)), outline=(60,50,30), width=2 * SS)
            v.bodies.append(box)
        elif k == 'SW':
            x0, y0, x1, y1 = p['box']; box = v.R(x0, y0, x1, y1)
            for q in p['pins']:
                x, y = hole(q['hole'])
                v.d.line([v.P(x, y), v.P(min(max(x, x0 + .4), x1 - .4), min(max(y, y0), y1))], fill=(130,130,130), width=int(u * .6))
            v.d.rounded_rectangle(box, radius=u * .5, fill=(75,75,80), outline=(20,20,20), width=SS)
            cx, cy = (box[0]+box[2])/2, (box[1]+box[3])/2
            v.d.ellipse([cx-u*1.4, cy-u*1.4, cx+u*1.4, cy+u*1.4], fill=(190,190,195), outline=(20,20,20), width=SS)
            v.bodies.append(box)
        elif k == 'DISP':
            x0, y0, x1, y1 = p['box']; box = v.R(x0, y0, x1, y1)
            for q in p['pins']:
                x, y = hole(q['hole'])
                v.d.line([v.P(x, y), v.P(x, min(max(y, y0), y1))], fill=(150,150,150), width=int(u * .6))
            v.d.rectangle(box, fill=(48,40,40), outline=(0,0,0), width=2 * SS)
            cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
            w, h, t = 2.3, 4.0, 0.75
            segs = [(-w, h, w, h), (w, h, w, 0), (w, 0, w, -h), (-w, -h, w, -h), (-w, 0, -w, -h), (-w, h, -w, 0), (-w, 0, w, 0)]
            for i, (ax, ay, bx, by) in enumerate(segs):
                v.d.line([v.P(cx+ax, cy+ay), v.P(cx+bx, cy+by)], fill=(215,70,60), width=int(u * t))
            names = 'abcdefg'
            pos = [(0, h-1.1), (w-1.0, h/2), (w-1.0, -h/2), (0, -h+1.1), (-w+1.0, -h/2), (-w+1.0, h/2), (0, 1.0)]
            for nm, (ax, ay) in zip(names, pos):
                v.text(v.X(cx+ax), v.Y(cy+ay), nm, u * 1.05, fill=(255,215,205), record=False)
            dp = v.P(x1 - 1.1, cy - h)
            v.d.ellipse([dp[0]-u*.4, dp[1]-u*.4, dp[0]+u*.4, dp[1]+u*.4], fill=(215,70,60))
            v.bodies.append(box)
        elif k == 'NPN':
            x0, y0, x1, y1 = p['box']; box = v.R(x0 - 1.1, y0, x1 + 1.1, y1 + .6)
            for q in p['pins']:
                x, y = hole(q['hole'])
                v.d.line([v.P(x, y), v.P(x, y0 + 1)], fill=(130,130,130), width=int(u * .4))
            v.d.rounded_rectangle(box, radius=u * 1.6, fill=(28,28,30), corners=(True, True, False, False))
            v.bodies.append(box)
        elif k == 'REG':
            x0, y0, x1, y1 = p['box']
            yb = y0 + (y1 - y0) * 0.42
            sink = v.R(x0, yb, x1, y1)
            for q in p['pins']:
                x, y = hole(q['hole'])
                v.d.line([v.P(x, y), v.P(x, y0 + 2)], fill=(130,130,130), width=int(u * .6))
            v.d.rectangle(sink, fill=(178,182,188), outline=(80,80,85), width=SS)
            fx = x0 + 1
            while fx < x1 - .5:
                v.d.line([v.P(fx, yb + .5), v.P(fx, y1 - .5)], fill=(128,132,140), width=int(u * .5)); fx += 2
            xs = [hole(q['hole'])[0] for q in p['pins']]
            body = v.R(min(xs) - 2.6, y0 + 1.6, max(xs) + 2.6, yb)
            v.d.rectangle(body, fill=(28,28,30), outline=(0,0,0))
            v.bodies += [sink, body]
        elif k == 'J':
            x0, x1 = 138, 153
            box = v.R(x0, J1Y - 9, x1, J1Y + 7)
            v.d.rounded_rectangle(box, radius=u, fill=(60,62,66), outline=(10,10,10), width=2 * SS)
            for h, sign in (('J1 +', '+'), ('J1 -', '-')):
                x, y = hole(h)
                c = v.P(x, y)
                v.d.ellipse([c[0]-u*1.3, c[1]-u*1.3, c[0]+u*1.3, c[1]+u*1.3], fill=(200,200,205), outline=(0,0,0))
                v.text(v.X(x + 3.4), v.Y(y), sign, u * 3, fill=(255,255,255), bold=True)
            v.text(v.X((x0+x1)/2 + 1), v.Y(J1Y + 4.8), 'J1 DC jack', u * 1.9, fill=(255,255,255), bold=True)
            v.text(v.X((x0+x1)/2 + 4), v.Y(J1Y - 2), '9 V', u * 1.9, fill=(255,255,255))
            v.bodies.append(box)

def stroke(v, pts, color, mask=True):
    u = v.s
    w = u * 0.56
    edge = (235,235,235) if color == 'black' else (25,25,25)
    ew = w + max(2 * SS, u * (0.26 if color == 'black' else 0.2))
    for wd, col in ((ew, edge), (w, WCOL.get(color, (128,128,128)))):
        v.d.line(pts, fill=col, width=int(round(wd)), joint='curve')
        for q in pts[1:-1]:
            v.d.ellipse([q[0]-wd/2+.5, q[1]-wd/2+.5, q[0]+wd/2-.5, q[1]+wd/2-.5], fill=col)
    if mask: v.md.line(pts, fill=255, width=int(ew))

def enddot(v, h, color):
    u = v.s; c = v.P(*hole(h)); r = u * 0.55
    v.d.ellipse([c[0]-r, c[1]-r, c[0]+r, c[1]+r], fill=WCOL.get(color, (128,128,128)),
                outline=(235,235,235) if color == 'black' else (25,25,25), width=max(SS, int(u * .12)))

def dedupe(path):
    out = []
    for p in path:
        q = (p[0], p[1])
        if not out or out[-1] != q: out.append(q)
    return out

def clip_from(path, lo, hi):
    """Follow path from its start until it leaves the y band; return points up to the edge and the exit side."""
    out = [path[0]]
    for a, b in zip(path, path[1:]):
        if lo <= b[1] <= hi:
            out.append(b); continue
        edge = hi if b[1] > hi else lo
        t = (edge - a[1]) / (b[1] - a[1])
        out.append((a[0] + (b[0] - a[0]) * t, edge))
        return out, ('top' if edge == hi else 'bottom')
    return out, None

def draw_labels(v, parts):
    u = v.s
    def around(box, gap, px):
        x0, y0, x1, y1 = box; cx, cy = (x0+x1)/2, (y0+y1)/2; h = px * .5 + gap; out = []
        for k in (0, .6, 1.2, 2.0, 3.0, 4.2):
            e = k * px
            out += [(cx, y0 - h - e), (cx, y1 + h + e), (x1 + gap + px * 1.6 + e, cy), (x0 - gap - px * 1.6 - e, cy),
                    (x1 + gap + px, y0 - h - e), (x0 - gap - px, y0 - h - e), (x1 + gap + px, y1 + h + e), (x0 - gap - px, y1 + h + e)]
        return out
    # fixed text first: ICs and resistor values
    for p in parts:
        k = p['kind']
        if k == 'IC':
            x0, y0, x1, y1 = p['box']; cx, cy = (x0+x1)/2, (y0+y1)/2
            for q in p['pins']:
                x, y = hole(q['hole'])
                yy = y0 + .72 if y < cy else y1 - .72
                v.text(v.X(x), v.Y(yy), str(q['n']), u * 1.0, fill=(215,215,215))
            t = p['id'] + ' ' + p['type']
            px = u * 1.62
            room = (x1 - x0 - 2.3) * u
            px *= min(1, room / font(px, True).getbbox(t)[2])
            v.text(v.X(cx + .7), v.Y(cy), t, px, fill=(255,255,255), bold=True)
        elif k == 'R':
            mx, my, ex, ey, ln = p['_g']
            px = u * 1.15
            f = font(px, True); w = f.getbbox(p['value'])[2]
            if abs(ex) > .9 and ln > w + u * .2:
                v.text(mx, my, p['value'], px, bold=True)
                v.bodies.append([mx - ln/2, my - u * .75, mx + ln/2, my + u * .75])
            else:
                side = u * 2.2
                cands = [(mx + side, my), (mx - side, my), (mx + side, my - u*1.6), (mx - side, my - u*1.6), (mx + side, my + u*1.6), (mx - side, my + u*1.6), (mx, my - u*2.2), (mx, my + u*2.2)]
                v.labels.append((p['value'], px, cands, True))
        elif k == 'NPN':
            x0, y0, x1, y1 = p['box']
            for q in p['pins']:
                x, y = hole(q['hole'])
                v.text(v.X(x), v.Y(y0 + 1.9), q['name'], u * 1.15, fill=(255,255,255), bold=True)
        elif k == 'REG':
            x0, y0, x1, y1 = p['box']
            v.text(v.X((x0+x1)/2), v.Y(y1 - 2.2), p['id'] + ' ' + p['value'], u * 1.8, bold=True, halo=(215,218,222))
            v.text(v.X((x0+x1)/2), v.Y(y1 - 4.6), 'heatsink', u * 1.5, halo=(215,218,222))
            for q, nm in zip(p['pins'], ('IN', 'GND', 'OUT')):
                x, y = hole(q['hole'])
                v.text(v.X(x + (x - hole(p['pins'][1]['hole'])[0]) * .6), v.Y(y0 + 3.3), nm, u * 1.05, fill=(255,255,255), bold=True)
    for p in parts:
        k = p['kind']
        if k == 'DISP':
            x0, y0, x1, y1 = p['box']
            v.text(v.X((x0 + x1) / 2), v.Y(y1 - 1.3), p['id'] + ' ' + p.get('label', ''), u * 1.45, fill=(255,255,255), bold=True)
        if k in ('LED', 'SW', 'NPN'):
            x0, y0, x1, y1 = p['box']; box = v.R(x0, y0, x1, y1)
            px = u * (1.16 if k == 'LED' else 1.5)
            if k == 'NPN': t = p['id'] + ' ' + p['value']
            elif k == 'LED': t = p['id'] + '\n' + p.get('label', '')
            else: t = p['id'] + ' ' + p.get('label', '')
            cands = around(box, u * .35, px)
            if k == 'LED':
                cx = (box[0] + box[2]) / 2
                cands = [(cx, box[3] + px * 1.25), (cx, box[1] - px * 1.25)] + cands
            v.labels.insert(0, (t, px, cands, True, box))
            if k == 'LED':
                a, c = hole(p['pins'][0]['hole']), hole(p['pins'][1]['hole'])
                dx = 1 if a[0] > c[0] else -1
                ax, ay = v.P(*a)
                v.labels.append(('+', u * 1.6, [(ax + dx*u*2.1, ay), (ax + dx*u*2.1, ay - u*1.5), (ax + dx*u*2.1, ay + u*1.5), (ax, ay - u*2.6), (ax, ay + u*2.6)], True))
        elif k == 'CE':
            cx, cy, r = p['_g']
            px = u * 1.3
            v.labels.append((p['id'] + ' ' + p['value'].replace(' ', ''), px, around([cx-r, cy-r, cx+r, cy+r], u * .25, px), False))
        elif k == 'C':
            mx, my, r = p['_g']
            px = u * 1.05
            t = p['value'].replace(' uF', 'u').replace(' nF', 'n').replace(' film', ' film')
            f = font(px); hw = f.getbbox(t)[2] / 2
            cands = []
            for k2 in (0, 1, 2):
                off = r + hw + u * (.25 + k2 * 1.2)
                cands += [(mx + off, my), (mx - off, my), (mx + off, my - u*1.4), (mx - off, my - u*1.4), (mx + off, my + u*1.4), (mx - off, my + u*1.4), (mx, my - u*(2+k2)), (mx, my + u*(2+k2))]
            v.labels.append((t, px, cands, False))
    for t, px, cands, bold, *own in v.labels:
        r = v.place(t, px, cands, bold)
        if own:
            x0, y0, x1, y1 = own[0]
            cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2
            qx, qy = min(max(cx, x0), x1), min(max(cy, y0), y1)
            ex, ey = min(max(qx, r[0]), r[2]), min(max(qy, r[1]), r[3])
            if math.hypot(qx - ex, qy - ey) > u * 1.3:
                v.d.line([(ex, ey), (qx, qy)], fill=INK, width=int(u * .18))

def legend(v, y, px):
    items = [('red', '+5V'), ('black', 'GND'), ('blue', 'Zone A'), ('green', 'Zone B'), ('yellow', 'Shared')]
    sw, gap = px * 2.6, px * 2.2
    f = font(px)
    total = sum(sw + px * .6 + f.getbbox(t)[2] for _, t in items) + gap * (len(items) - 1)
    x = (v.W - total) / 2
    for c, t in items:
        stroke_w = px * .45
        v.d.line([(x, y), (x + sw, y)], fill=(25,25,25), width=int(stroke_w + 3 * SS))
        v.d.line([(x + 1, y), (x + sw - 1, y)], fill=WCOL[c], width=int(stroke_w))
        x += sw + px * .6
        w = f.getbbox(t)[2]
        v.text(x + w / 2, y, t, px)
        x += w + gap

def extent(wires, parts):
    xs = [-3, 131] + [p[0] for w in wires for p in w['path']]
    if any(p['kind'] == 'J' for p in parts): xs.append(154)
    return min(xs) - 1.5, max(xs) + 1.5

def single(b):
    n = int(b['id'][2:]); y0 = Y0[n]
    parts = [dict(p) for p in PARTS if p['board'] == b['id']]
    wires = [w for w in WIRES if n in (bno(w['from']), bno(w['to']))]
    lo, hi = y0 - 11.6, y0 + 33.6
    drawn, tags = [], []
    for w in wires:
        path = dedupe(w['path'])
        ends = [bno(w['from']), bno(w['to'])]
        jwire = None in ends
        # the DC jack is drawn on the image of its own board
        inside = lambda e: e == n or (e is None and any(p['kind'] == 'J' for p in parts))
        if inside(ends[0]) and inside(ends[1]):
            drawn.append((w, path, [w['from'], w['to']])); continue
        if ends[0] == n: start, other, pth = w['from'], w['to'], path
        else: start, other, pth = w['to'], w['from'], path[::-1]
        pts, side = clip_from(pth, lo, hi)
        if side is None:
            o = parse(other)
            side = 'top' if (o is None or Y0[o[0]] > y0) else 'bottom'
            pts = pts + [(pts[-1][0], hi if side == 'top' else lo)]
        drawn.append((w, pts, [start]))
        tags.append((side, pts[-1][0], 'to ' + other + '\nfrom ' + start.split()[-1], w['color']))
    xmin, xmax = extent([{'path': pts} for _, pts, _ in drawn], parts)
    width = 3200
    u = width / (xmax - xmin)
    tagpx = u * 1.3
    f = font(tagpx * SS, True)
    def layout(side):
        items = sorted([t for t in tags if t[0] == side], key=lambda t: t[1])
        out = [[x, x, max(f.getbbox(q)[2] for q in t.split('\n')) / SS / u + .9, t, c] for _, x, t, c in items]
        for _ in range(1):
            right = xmin
            for o in out:
                o[1] = max(o[1], right + o[2] / 2); right = o[1] + o[2] / 2 + .25
            left = xmax
            for o in reversed(out):
                o[1] = min(o[1], left - o[2] / 2); left = o[1] - o[2] / 2 - .25
            if out and out[0][1] - out[0][2] / 2 < xmin - .01: print('tags do not fit', b['id'], side)
        return out
    top, bot = layout('top'), layout('bottom')
    TH = 7.6
    ymax = hi + (TH if top else 0)
    ymin = lo - (TH if bot else 0)
    v = View(width, xmin, xmax, ymax, ymin, 150, 110)
    draw_board(v, b)
    draw_passive_bodies(v, parts)
    draw_solid_bodies(v, parts)
    for side, lst in (('top', top), ('bottom', bot)):
        sg = 1 if side == 'top' else -1
        edge = hi if side == 'top' else lo
        for x, cx, wd, t, col in lst:
            stroke(v, [v.P(x, edge), v.P(cx, edge + sg * 3.4), v.P(cx, edge + sg * 4.6)], col)
    drawn.sort(key=lambda d: max(p[2] for p in d[0]['path']))
    for w, pts, ends in drawn:
        stroke(v, [v.P(*p) for p in pts], w['color'])
    for w, pts, ends in drawn:
        for h in ends: enddot(v, h, w['color'])
    for side, lst in (('top', top), ('bottom', bot)):
        sg = 1 if side == 'top' else -1
        edge = hi if side == 'top' else lo
        for x, cx, wd, t, c in lst:
            yy = edge + sg * 5.5
            box = v.R(cx - wd / 2, yy - 2.0, cx + wd / 2, yy + 2.0)
            v.d.rounded_rectangle(box, radius=v.s * .5, fill=(255,255,255), outline=WCOL[c] if c != 'yellow' else (170,130,0), width=int(v.s * .25))
            v.text(v.X(cx), v.Y(yy), t, tagpx * SS, bold=True)
            v.bodies.append(box)
    draw_labels(v, parts)
    v.text(v.W / 2, 52 * SS, 'Board %d (%s): %s' % (n, b['id'], b['label']), 58 * SS, bold=True)
    v.text(v.W / 2, 112 * SS, 'Top view. Columns 1 to 63, rows a to j. Edge tags: where a wire goes, and the hole it leaves from on this board.', 29 * SS, fill=(70,70,70))
    legend(v, v.H - 55 * SS, 34 * SS)
    v.save('Board %d - Sub %s.png' % (n, b['sub']))

def combined():
    parts = [dict(p) for p in PARTS]
    xmin, xmax = extent(WIRES, parts)
    ys = [p[1] for w in WIRES for p in w['path']]
    ymin = min(min(ys), min(Y0.values()) - 10.9) - 1.5
    ymax = max(max(ys), max(Y0.values()) + 32.9) + 1.5
    xmin -= 11
    v = View(2400, xmin, xmax, ymax, ymin, 130, 100)
    for b in BOARDS: draw_board(v, b)
    draw_passive_bodies(v, parts)
    draw_solid_bodies(v, parts)
    for w in sorted(WIRES, key=lambda w: max(p[2] for p in w['path'])):
        stroke(v, [v.P(*p) for p in dedupe(w['path'])], w['color'])
    for w in WIRES:
        for h in (w['from'], w['to']): enddot(v, h, w['color'])
    for b in BOARDS:
        n = int(b['id'][2:])
        x = v.X(xmin + 5.2)
        v.text(x, v.Y(Y0[n] + 14), b['id'], v.s * 3.2, bold=True)
        v.text(x, v.Y(Y0[n] + 9), 'Sub %s' % b['sub'], v.s * 2.4)
    draw_labels(v, parts)
    v.text(v.W / 2, 45 * SS, 'All five boards, top view', 48 * SS, bold=True)
    v.text(v.W / 2, 98 * SS, 'Board 1 at the top, Board 5 at the bottom, including the wires between boards.', 26 * SS, fill=(70,70,70))
    legend(v, v.H - 50 * SS, 30 * SS)
    v.save('All boards.png')

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for b in BOARDS: single(b)
    combined()
