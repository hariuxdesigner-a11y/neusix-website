import json
L='ap-ln';T='ap-ln ap-thin';A='ap-ac'
def svg(label,body):
    return f'<svg viewBox="0 0 200 120" class="ap-svg" aria-hidden="true" focusable="false">{body}<text x="10" y="114" class="ap-lbl">{label}</text></svg>'
def cloud(cx,cy,cls,s=1):
    # cloud outline centred on (cx,cy), about 52 x 30 at s=1
    return f'<path transform="translate({cx} {cy}) scale({s})" d="M-20 12H18A10 10 0 0 0 19-8A14 14 0 0 0-6-13A10 10 0 0 0-21-3A8 8 0 0 0-20 12Z" class="{cls}"/>'
D={}
# 1 Enterprise AI: document stack, retrieved chunk, agent
docs=''.join(f'<rect x="{22+i*6}" y="{16+i*6}" width="40" height="52" rx="3" class="{L} ap-paper"/>' for i in range(3))
lines=''.join(f'<path d="M41 {y}H{w}" class="{T}"/>' for y,w in [(40,67),(48,62),(56,67),(64,60),(72,66)])
D['EAI']=svg('documents → RAG → agent',docs+lines+
  '<rect x="38" y="44" width="32" height="8" rx="2" class="ap-hl ap-chunk"/>'
  '<path d="M80 48H108" class="ap-ac ap-flow"/><path d="M104 44l4 4-4 4" class="ap-ac"/>'
  '<rect x="114" y="34" width="68" height="28" rx="14" class="ap-ac ap-fillac"/>'
  '<circle cx="129" cy="48" r="4" class="ap-dot ap-pulse"/><text x="139" y="51" class="ap-lbl ap-lbl-ac">agent</text>')
# 2 Computer vision: camera frame, crate, tracking brackets, tag
D['CV']=svg('detect / locate / inspect',
  '<rect x="30" y="6" width="140" height="92" rx="4" class="ap-ln ap-thin"/>'
  '<path d="M76 42L100 54V84L76 72Z" class="ap-ln ap-paper"/><path d="M124 42L100 54V84L124 72Z" class="ap-ln ap-paper"/><path d="M76 42L100 30L124 42L100 54Z" class="ap-ln ap-fillac"/>'
  '<g class="ap-brackets"><path d="M66 30V22H74 M134 30V22H126 M66 84V92H74 M134 84V92H126" class="ap-ac"/></g>'
  '<rect x="66" y="9" width="30" height="10" rx="2" class="ap-tagbg"/><text x="70" y="16.6" class="ap-lbl ap-lbl-w">crate</text>'
  '<circle cx="112" cy="67" r="2.6" class="ap-dot ap-pulse"/>')
# 3 Digital twins: physical and digital in sync
def twin(x,cls,extra=''):
    return (f'<rect x="{x}" y="22" width="52" height="52" rx="4" class="{cls}{extra}"/><circle cx="{x+26}" cy="48" r="13" class="{cls}{extra}"/>'
            f'<path d="M{x+26} 35V29 M{x+26} 61V67 M{x+13} 48H{x+7} M{x+39} 48H{x+45}" class="{cls}"/>')
D['DTW']=svg('physical ↔ digital sync', twin(24,L)+'<g class="ap-twin">'+twin(124,A,' ap-dash')+'</g>'
  '<path d="M84 40H114" class="ap-ac ap-flow"/><path d="M110 36l4 4-4 4" class="ap-ac"/>'
  '<path d="M116 56H86" class="ap-ln ap-flow"/><path d="M90 52l-4 4 4 4" class="ap-ln"/>')
# 4 IoT: sensors to a gateway, gateway to cloud
sens=[(30,42),(30,82),(170,42),(170,82)]
links=''.join(f'<path d="M{x+(5 if x<100 else -5)} {y}L{84 if x<100 else 116} {54 if y<60 else 62}" class="ap-ln ap-thin ap-dash ap-flow"/>' for x,y in sens)
nodes=''.join(f'<circle cx="{x}" cy="{y}" r="5" class="{L} ap-paper"/>' for x,y in sens)
D['IOT']=svg('sensors → gateway → cloud', links+nodes+cloud(100,20,A,.62)+
  '<path d="M100 48V30" class="ap-ac ap-flow"/>'
  '<rect x="84" y="48" width="32" height="20" rx="4" class="ap-ac ap-fillac"/><text x="100" y="60.6" text-anchor="middle" class="ap-lbl ap-lbl-ac">gw</text>'
  '<circle cx="57" cy="49" r="2.4" class="ap-dot ap-pulse"/><circle cx="143" cy="73" r="2.4" class="ap-dot ap-pulse" style="animation-delay:.9s"/>')
# 5 Edge AI: big model, compressed, on a device
grid=''.join(f'<circle cx="{42+c*12}" cy="{30+r*12}" r="3" class="{T}"/>' for r in range(4) for c in range(3))
D['EDG']=svg('compress / deploy / update',
  '<rect x="30" y="18" width="48" height="60" rx="4" class="ap-ln ap-paper"/>'+grid+
  '<path d="M84 48H114" class="ap-ac ap-flow"/><path d="M110 44l4 4-4 4" class="ap-ac"/>'
  '<rect x="94" y="44" width="8" height="8" rx="1.5" class="ap-dot ap-pulse"/>'
  '<rect x="122" y="26" width="48" height="40" rx="6" class="ap-ac ap-fillac"/><circle cx="146" cy="46" r="10" class="ap-ac"/><circle cx="146" cy="46" r="3.5" class="ap-dot"/>'
  '<path d="M140 66V76H152V66 M132 76H160" class="ap-ln"/>')
# 6 Physical AI: arm, planned path, target
D['PAI']=svg('perceive / plan / act',
  '<path d="M18 86H182" class="ap-ln ap-thin"/><rect x="28" y="76" width="24" height="10" rx="2" class="ap-ln ap-paper"/>'
  '<path d="M40 74L62 42L98 30H106" class="ap-ln"/><path d="M112 24H106V36H112" class="ap-ln"/>'
  '<circle cx="40" cy="74" r="4" class="ap-ln ap-paper"/><circle cx="62" cy="42" r="3.5" class="ap-ln ap-paper"/><circle cx="98" cy="30" r="3" class="ap-ln ap-paper"/>'
  '<path d="M116 30C138 20 156 32 152 54" class="ap-ac ap-dash ap-flow"/><circle cx="138" cy="25" r="2.6" class="ap-dot ap-pulse"/>'
  '<rect x="140" y="62" width="24" height="16" rx="3" class="ap-ln ap-paper"/>'
  '<g class="ap-brackets"><path d="M134 62V56H140 M170 62V56H164 M134 78V84H140 M170 78V84H164" class="ap-ac"/></g>')
# 7 XR: headset, line of sight, holographic part with a tag
D['XR']=svg('spatial overlay / remote assist',
  '<path d="M32 44H64A8 8 0 0 1 72 52V60A8 8 0 0 1 64 68H55L48 61L41 68H32A8 8 0 0 1 24 60V52A8 8 0 0 1 32 44Z" class="ap-ln ap-paper"/>'
  '<path d="M78 56H108" class="ap-ac ap-dash ap-flow"/>'
  '<g class="ap-twin"><rect x="114" y="46" width="30" height="30" class="ap-ac ap-fillac"/><rect x="124" y="36" width="30" height="30" class="ap-ac"/>'
  '<path d="M114 46L124 36 M144 46L154 36 M144 76L154 66 M114 76L124 66" class="ap-ac"/></g>'
  '<circle cx="134" cy="56" r="3" class="ap-dot ap-pulse"/>'
  '<path d="M154 36L162 26" class="ap-ln ap-thin"/><rect x="156" y="16" width="30" height="10" rx="2" class="ap-tagbg"/><text x="160" y="23.6" class="ap-lbl ap-lbl-w">valve</text>')
# 8 NLP: text lines, entities marked inline, intent
ln=''.join(f'<path d="M24 {y}H{x}" class="{T}"/>' for y,x in [(22,162),(38,150),(54,168),(70,110)])
def ent(x,y,w,t,d):
    return f'<g class="ap-field" style="animation-delay:{d}s"><rect x="{x}" y="{y-5}" width="{w}" height="10" rx="2" class="ap-hl"/><text x="{x+4}" y="{y+2.6}" class="ap-lbl ap-lbl-ac">{t}</text></g>'
D['NLP']=svg('text → entities / intent', ln+ent(58,22,22,'ORG',0)+ent(102,38,28,'DATE',.4)+ent(42,54,40,'AMOUNT',.8)+
  '<rect x="126" y="62" width="50" height="16" rx="8" class="ap-ac ap-fillac"/><text x="151" y="72.6" text-anchor="middle" class="ap-lbl ap-lbl-ac">intent</text>')
# 9 Blockchain: chain of blocks, a new one appended and verified
blk=''
for i,(h,last) in enumerate([('#a1f',0),('#7c2',0),('#e90',0),('#3b4',1)]):
    x=22+i*42
    blk+=f'<rect x="{x}" y="36" width="30" height="24" rx="3" class="{"ap-ac ap-fillac" if last else "ap-ln ap-paper"}"/><text x="{x+15}" y="50.6" text-anchor="middle" class="ap-lbl{" ap-lbl-ac" if last else ""}">{h}</text>'
    if i<3: blk+=f'<path d="M{x+30} 48H{x+42}" class="{"ap-ac ap-flow" if i==2 else L}"/>'
D['BCH']=svg('append / verify / share', blk+'<circle cx="163" cy="24" r="3" class="ap-dot ap-pulse"/><path d="M156 68l4 4 8-8" class="ap-ac ap-tick"/>')
# 10 Deep neural networks
Ls=[(40,[31,49,67]),(80,[22,40,58,76]),(120,[37,61])]
e=''
for (x1,ys1),(x2,ys2) in zip(Ls,Ls[1:]):
    for a in ys1:
        for b in ys2: e+=f'<path d="M{x1} {a}L{x2} {b}" class="{T}"/>'
for b in Ls[-1][1]: e+=f'<path d="M120 {b}L160 49" class="ap-ac"/>'
n=''.join(f'<circle cx="{x}" cy="{y}" r="5" class="{L} ap-paper"/>' for x,ys in Ls for y in ys)
D['DNN']=svg('layers / weights / output', e+n+'<circle cx="160" cy="49" r="7" class="ap-ac ap-fillac"/><circle cx="160" cy="49" r="3" class="ap-dot ap-pulse"/>')
# 11 Frontier and sovereign models
srv=''.join(f'<rect x="124" y="{y}" width="44" height="11" rx="2" class="{L} ap-paper"/><circle cx="131" cy="{y+5.5}" r="1.8" class="ap-dot"/><path d="M138 {y+5.5}H160" class="{T}"/>' for y in (34,50,66))
D['FSM']=svg('frontier API / sovereign infra', cloud(46,50,L,1.05)+
  '<path d="M74 52H98" class="ap-ln ap-dash ap-flow"/>'
  '<rect x="108" y="8" width="72" height="84" rx="6" class="ap-ac ap-dash"/><text x="114" y="20" class="ap-lbl ap-lbl-ac">sovereign</text>'+srv+
  '<path d="M108 42L116 45.5V52C116 56.5 112.5 59.5 108 61C103.5 59.5 100 56.5 100 52V45.5Z" class="ap-ac ap-paper"/><path d="M104.5 51.5l2.5 2.5 4.5-4.5" class="ap-ac"/>')
# 12 Fractals: Sierpinski, one cell lit
import math
def tri(ax,ay,s):
    h=s*math.sqrt(3)/2
    return (ax,ay),(ax-s/2,ay+h),(ax+s/2,ay+h)
paths=[];fills=[]
def sier(ax,ay,s,d):
    if d==0:
        (x1,y1),(x2,y2),(x3,y3)=tri(ax,ay,s);paths.append(f'M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}L{x3:.1f} {y3:.1f}Z');return
    h=s*math.sqrt(3)/2
    sier(ax,ay,s/2,d-1);sier(ax-s/4,ay+h/2,s/2,d-1);sier(ax+s/4,ay+h/2,s/2,d-1)
S=92;sier(100,8,S,3)
(x1,y1),(x2,y2),(x3,y3)=tri(100,8,S/8)
h=S*math.sqrt(3)/2
D['FRC']=svg('self-similar at every scale', f'<path d="{" ".join(paths)}" class="ap-ln"/>'
  f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}L{x3:.1f} {y3:.1f}Z" class="ap-ac ap-fillac ap-twin"/>'
  f'<circle cx="100" cy="{8+h*2/3:.1f}" r="3" class="ap-dot ap-pulse"/>')
assert all('·' not in v for v in D.values())
open(__import__('os').path.join(__import__('os').path.dirname(__file__),'drawings.js'),'w').write('/* capability drawings, redrawn on one 200x120 grid: centred, label clear below, one purple accent, one orange signal */\nwindow.NX_DRAW='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
print('ok',len(D))
