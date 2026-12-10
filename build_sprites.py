# يولّد sprites-data.js من مجلدات الصور الأصلية.
# الاستخدام: ضع مجلدي ninja و white_samurai (غير مضغوطين) بجانب هذا الملف وشغّل: python3 build_sprites.py
# يحتاج: pip install pillow numpy
import os,io,json,base64
import numpy as np
from PIL import Image
PACKS={'nj':('ninja/ninja',{'idle':'idle','run':'NEWrun','jump':'jump','atk':'attack','jatk':'JumpAttack','dead':'dead','throw':'throw'},375,14),
       'ws':('white_samurai/white samurai',{'idle':'idle','run':'run','jump':'jump','atk':'sword','jatk':'jumpsword','dead':'death','throw':'throw'},520,26)}
out={};G=2000
for key,(root,anims,target,thr) in PACKS.items():
    fr={}
    for a,d in anims.items():
        fs=sorted(os.listdir(f'{root}/{d}'))
        fr[a]=[Image.open(f'{root}/{d}/{f}').convert('RGBA') for f in fs if f.endswith('.png')]
    idle0=fr['idle'][0];bb=idle0.getbbox();charh=bb[3]-bb[1];xref=(bb[0]+bb[2])/2
    info={}
    ux0=uy0=10**9;ux1=uy1=-1
    for a,L in fr.items():
        info[a]=[]
        for im in L:
            al=np.array(im)[:,:,3]>128;rows=al.sum(1);feet=int(np.max(np.where(rows>=thr)[0])) if (rows>=thr).any() else im.getbbox()[3]
            b=im.getbbox();dy=G-feet
            info[a].append((b,dy))
            ux0=min(ux0,b[0]);ux1=max(ux1,b[2]);uy0=min(uy0,b[1]+dy);uy1=max(uy1,b[3]+dy)
    cw=ux1-ux0;ch=uy1-uy0;k=target/charh
    meta={'h':round(charh*k,1)};res={}
    for a,L in fr.items():
        strip=Image.new('RGBA',(int(cw*k)*len(L),int(ch*k)),(0,0,0,0))
        for i,im in enumerate(L):
            b,dy=info[a][i]
            cell=Image.new('RGBA',(cw,ch),(0,0,0,0))
            cell.alpha_composite(im.crop(b),(b[0]-ux0,b[1]+dy-uy0))
            cell=cell.resize((int(cw*k),int(ch*k)),Image.LANCZOS)
            strip.alpha_composite(cell,(i*int(cw*k),0))
        buf=io.BytesIO();strip.save(buf,'WEBP',quality=80,method=6)
        res[a]={'n':len(L),'cw':int(cw*k),'ch':int(ch*k),'ax':round((xref-ux0)*k,1),'ay':round((G-uy0)*k,1),'src':'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()}
        print(key,a,len(L),strip.size,len(buf.getvalue())//1024,'KB')
    res['h']=meta['h'];out[key]=res
open('spd.js','w').write('const SPD='+json.dumps(out,separators=(',',':'))+';')
print('total',os.path.getsize('spd.js')//1024,'KB')
