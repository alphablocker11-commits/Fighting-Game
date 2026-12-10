const cv=document.getElementById('c');let x=cv.getContext('2d');
const W=1920,H=1080,GY=930,DT=1/120,R=Math.PI/180,FONT='Tahoma,"Segoe UI",sans-serif';
const TOUCH=('ontouchstart' in window)||navigator.maxTouchPoints>0;
let RES=TOUCH?1080:2160,rot=false,cssW=1,cssH=1,S=1,OC=null;
function rs(){cv.width=Math.round(RES*16/9);cv.height=RES;S=cv.width/W;OC=null}rs();
function lay(){rot=innerHeight>innerWidth*1.1;cssW=rot?Math.min(innerHeight,innerWidth*1.7778):Math.min(innerWidth,innerHeight*1.7778);cssH=cssW*9/16;cv.style.cssText='position:fixed;left:50%;top:50%;width:'+cssW+'px;height:'+cssH+'px;margin:'+(-cssH/2)+'px 0 0 '+(-cssW/2)+'px;transform:'+(rot?'rotate(90deg)':'none')}
addEventListener('resize',lay);lay();
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function dk(c,k){let r,g,b;if(c[0]=='#'){const n=parseInt(c.slice(1),16);r=n>>16;g=n>>8&255;b=n&255}else[r,g,b]=c.match(/\d+/g).map(Number);return'rgb('+Math.min(255,r*k|0)+','+Math.min(255,g*k|0)+','+Math.min(255,b*k|0)+')'}
let AC=null,MG=null,REV=null,NB=null,muted=false,DR=null,AUTO=true,GP=null;
function cycRes(){AUTO=false;RES=RES==2160?1440:RES==1440?1080:2160;rs()}
function ensureAudio(){if(AC){if(AC.state=='suspended')AC.resume();return}
 try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=muted?0:.85;const cp=AC.createDynamicsCompressor();MG.connect(cp);cp.connect(AC.destination);
  const n=Math.floor(AC.sampleRate*2.8),rb=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=rb.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}
  REV=AC.createConvolver();REV.buffer=rb;const rg=AC.createGain();rg.gain.value=.55;REV.connect(rg);rg.connect(MG);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const nd=NB.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  startDrone();setInterval(ambTick,900)}catch(e){AC=null}}
function toggleMute(){muted=!muted;if(MG)MG.gain.value=muted?0:.85;if(muted&&window.speechSynthesis)speechSynthesis.cancel()}
function speak(t){if(muted||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(t);u.pitch=.05;u.rate=.6;u.volume=1;u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function route(g,wet){g.connect(MG);if(wet){const w=AC.createGain();w.gain.value=wet;g.connect(w);w.connect(REV)}}
function env(g,t,a,d,pk){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function tone(f0,f1,d,ty,v,wet,w){if(!AC)return;const t=AC.currentTime+(w||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);env(g,t,.006,d,v);o.connect(g);route(g,wet);o.start(t);o.stop(t+d+.1)}
function nz(d,f0,f1,v,wet,w,q,ty){if(!AC)return;const t=AC.currentTime+(w||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;s.loop=true;fl.type=ty||'bandpass';fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);fl.Q.value=q||1;env(g,t,Math.min(.03,d/4),d,v);s.connect(fl);fl.connect(g);route(g,wet);s.start(t);s.stop(t+d+.1)}
function startDrone(){const o1=AC.createOscillator(),o2=AC.createOscillator(),o3=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();o1.type='sawtooth';o2.type='sawtooth';o3.type='sine';lp.type='lowpass';lp.frequency.value=160;lp.Q.value=6;g.gain.value=.16;lf.frequency.value=.11;lg.gain.value=90;lf.connect(lg);lg.connect(lp.frequency);o1.connect(lp);o2.connect(lp);lp.connect(g);o3.connect(g);route(g,.6);o1.start();o2.start();o3.start();lf.start();const o4=AC.createOscillator(),g4=AC.createGain();o4.type='triangle';g4.gain.value=.03;o4.connect(g4);route(g4,.8);o4.start();DR={o1,o2,o3,o4};setDrone(arn)}
function setDrone(i){if(!DR)return;const b=[55,41,62,49,46][i]||50,t=AC.currentTime;DR.o1.frequency.linearRampToValueAtTime(b,t+2);DR.o2.frequency.linearRampToValueAtTime(b*1.0145,t+2);DR.o3.frequency.linearRampToValueAtTime(b/2,t+2);DR.o4.frequency.linearRampToValueAtTime(b*2.83,t+2)}
function ambTick(){if(!AC||muted)return;const r=Math.random(),k=AR[mode=='sel'?mi[1]:arn].k;
 if(r<.12)nz(2.5,900,2200,.06,.8,0,6);
 if(r>.96)tone(196,190,5,'sine',.08,.9);
 if(k=='city'&&r>.9)nz(3,400,60,.35,.7,0,.7,'lowpass');
 if(k=='volcano'&&r<.5)nz(.05,2500,1200,.08,.1);
 if(k=='ice'&&r>.93)tone(1900,1700,3,'sine',.03,.9);
 if(mode=='fight'&&P&&Math.min(P.hp,C.hp)<28){tone(62,40,.14,'sine',.6,.1);tone(55,38,.16,'sine',.45,.1,.2)}}
// ===== الصوت والمؤثرات =====
function sfx(k,a){if(!AC||muted)return;
 switch(k){
 case 'lp':case 'cp':case 'lk':case 'jp':case 'jk':nz(.1,1200,3200,.12,.1,0,1.5);break;
 case 'hp':case 'hk':case 'cu':case 'sw':nz(.18,600,2600,.22,.15,0,1.2);tone(110,60,.12,'sine',.12);break;
 case 'sp1':case 'sp2':case 'sp3':case 'sp4':nz(.25,400,2200,.25,.3,0,1);tone(140,70,.3,'sawtooth',.1,.2);break;
 case 'hit':tone(170,42,.2,'sine',.9,.2);nz(.07,3200,300,.5,.15);if(a){tone(70,28,.6,'sine',1,.45);nz(.35,300,60,.5,.4,0,.6,'lowpass')}break;
 case 'block':tone(1250,1100,.18,'square',.07,.3);tone(1870,1500,.14,'triangle',.06,.3);nz(.05,5000,2000,.2,.1);break;
 case 'thud':tone(95,38,.28,'sine',.8,.25);nz(.12,500,80,.35,.2,0,.8,'lowpass');break;
 case 'jump':nz(.12,300,900,.06,.05,0,1);break;
 case 'ko':tone(55,28,2.6,'sine',.9,.7);[220,330,494].forEach((f,i)=>tone(f,f*.99,3,'sine',.12,.9,i*.05));break;
 case 'round':tone(98,92,2.4,'sine',.5,.8);tone(147,140,2,'triangle',.25,.8);nz(1.5,200,80,.3,.6,0,.5,'lowpass');break;
 case 'click':tone(520,380,.07,'triangle',.18,.1);break;
 case 'cast':[()=>{nz(.6,500,1800,.35,.3);nz(.4,2500,900,.12,.2,.05,.7)},()=>{tone(2200,1900,.8,'sine',.16,.8);tone(3300,2900,.6,'sine',.1,.8,.04);nz(.4,5000,3000,.1,.2)},()=>{tone(62,40,.7,'sine',.7,.5);nz(.6,260,70,.4,.4,0,.7,'lowpass')},()=>{nz(.55,300,1500,.3,.4,0,.9);tone(380,820,.15,'sine',.1,.3,.1)},()=>{nz(.3,7000,300,.8,.4,0,.5);tone(130,38,.5,'sawtooth',.25,.5)},()=>{tone(70,210,.8,'sawtooth',.18,.7);nz(.9,800,2400,.12,.8,0,5)},()=>{nz(.5,2000,500,.3,.5,0,1.5);tone(900,300,.5,'sine',.06,.6)}][a||0]();break;
 case 'finish':tone(48,40,2.5,'sine',.9,.7);tone(73,70,2.5,'sawtooth',.14,.8);nz(2,150,60,.35,.7,0,.5,'lowpass');break;
 case 'fatstart':tone(40,36,5,'sine',.8,.6);[110,116.5,165].forEach(f=>tone(f,f*.97,4.5,'sawtooth',.06,.9));break;
 case 'crackle':nz(.04,3000,1500,.14,.1);break;
 case 'bolt':nz(.5,8000,150,1,.5,0,.4);tone(90,30,1.2,'sine',1,.6);nz(2,300,60,.5,.8,.05,.5,'lowpass');break;
 case 'shatter':nz(.9,9000,2500,.55,.4,0,.5);for(let i=0;i<8;i++)tone(2000+Math.random()*3000,1500,.25,'sine',.08,.6,Math.random()*.4);tone(120,40,.6,'sine',.7,.4);break;
 case 'boom':tone(65,25,1.4,'sine',1,.6);nz(1,500,60,.8,.5,0,.5,'lowpass');break;
 case 'splash':nz(1.2,1800,200,.55,.5,0,.6);tone(90,35,.8,'sine',.6,.5);break}}
function voice(el,kind,pw){if(!AC||muted)return;pw=pw||0;
 const V=[{f:120},{f:250},{f:78},{f:190},{f:230},{f:68},{f:205}][el],t=AC.currentTime,d=kind=='ko'?1.6:kind=='scream'?2.4:kind=='atk'?.28:.35+.4*pw;
 const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),f1=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),lf=AC.createOscillator(),lg=AC.createGain();
 o.type='sawtooth';o2.type=el==5?'square':'sawtooth';
 const hi=kind=='atk'?1.3:kind=='pain'?1.9+pw*.5:kind=='scream'?2.4:1.1,base=V.f*hi;
 o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(Math.max(40,base*(kind=='atk'?.8:.45)),t+d);
 o2.frequency.setValueAtTime(base*(el==5?.5:1.01),t);o2.frequency.exponentialRampToValueAtTime(Math.max(40,base*(el==5?.25:.46)),t+d);
 lf.frequency.value=el==3?9:6;lg.gain.value=base*.04;lf.connect(lg);lg.connect(o.frequency);
 f1.type='bandpass';f2.type='bandpass';const fm=kind=='atk'?[700,1100]:kind=='pain'?[480,1500]:[400,800];
 f1.frequency.setValueAtTime(fm[0],t);f2.frequency.setValueAtTime(fm[1],t);f1.frequency.linearRampToValueAtTime(fm[0]*.7,t+d);f2.frequency.linearRampToValueAtTime(fm[1]*.6,t+d);f1.Q.value=6;f2.Q.value=8;
 env(g,t,.02,d,.3+pw*.15);o.connect(f1);o2.connect(f2);o.connect(f2);o2.connect(f1);f1.connect(g);f2.connect(g);route(g,el==1||el==5?.7:.35);
 o.start(t);o2.start(t);lf.start(t);o.stop(t+d+.1);o2.stop(t+d+.1);lf.stop(t+d+.1);nz(d*.8,1500,600,.06+pw*.04,.2,0,1.2)}
function fatbed(el,v){if(!AC||muted)return;
 [()=>{nz(3.4,300,1200,.4,.5,0,.6);nz(3,2000,500,.1,.2,.3,.8)},()=>{tone(300,80,2.6,'sawtooth',.1,.8);nz(2.6,1500,400,.15,.6,0,2)},()=>{tone(45,30,3,'sine',.9,.5);nz(2.2,200,50,.6,.5,0,.5,'lowpass')},()=>{nz(2.6,200,1400,.3,.5,0,.8);tone(200,600,2.5,'sine',.08,.7)},()=>{tone(60,500,2.2,'sawtooth',.14,.6);nz(2.2,500,5000,.12,.4,0,1)},()=>{for(let i=0;i<3;i++)tone(165*(1+i*.06),150*(1+i*.06),4.5,'sawtooth',.07,.95);nz(4,2500,800,.1,.9,0,8)},()=>{nz(3.5,150,900,.45,.5,0,.7);tone(500,1200,3,'sine',.06,.7)}][el]();
 setTimeout(()=>voice(v.el,'scream'),700);setTimeout(()=>voice(v.el,'scream',1),1700)}
function padRead(){const o={};try{const gl=navigator.getGamepads?[...navigator.getGamepads()].find(q=>q):null;if(!gl)return o;const b=i=>gl.buttons[i]&&gl.buttons[i].pressed,ax=gl.axes;o.l=b(14)||ax[0]<-.5;o.r=b(15)||ax[0]>.5;o.u=b(12)||ax[1]<-.6;o.d=b(13)||ax[1]>.6;o.lp=b(2);o.hp=b(3);o.lk=b(0);o.hk=b(1);o.bl=b(4);o.s1=b(5);o.s2=b(6)||b(7)}catch(e){}return o}
function post(){x.save();const dy=AR[arn].day;let g=x.createRadialGradient(960,540,320,960,540,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,dy?'rgba(0,0,0,.28)':'rgba(0,0,0,.75)');x.fillStyle=g;x.fillRect(-10,-10,W+20,H+20);
 x.globalCompositeOperation='multiply';x.globalAlpha=dy?.05:.3;x.fillStyle=dy?'#ffd9a0':'#8aa0b4';x.fillRect(-10,-10,W+20,H+20);
 if(!GP){const gc=document.createElement('canvas');gc.width=gc.height=200;const gx=gc.getContext('2d'),id=gx.createImageData(200,200);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255|0;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}gx.putImageData(id,0,0);GP=x.createPattern(gc,'repeat')}
 x.globalCompositeOperation='overlay';x.globalAlpha=.09;x.translate(Math.random()*200,Math.random()*200);x.fillStyle=GP;x.fillRect(-200,-200,W+400,H+400);x.restore()}
function ra(c,a){const n=parseInt(c.slice(1),16);return'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
// ===== القاعدة: الشخصيات السبعة (ألوان، قوة، مدى) =====
const CH=[
{n:'نار',s:'#2a1612',h:'#6a3220',a:'#ff7a2a',pl:'#241512',sk:'#a9805f',hr:0,hc:'#2b1a14',kr:.85,pd:1.2,spd:1100,dm:12,r:34,kb:300},
{n:'ثلج',s:'#1a2430',h:'#3b4f63',a:'#bfe9ff',pl:'#8fb2c8',sk:'#c9b9aa',hr:1,hc:'#e8eef6',kr:1.2,pd:.9,spd:800,dm:10,r:38,kb:200,fz:.8},
{n:'تراب',s:'#1e1812',h:'#4f4332',a:'#c9a56a',pl:'#5a5044',sk:'#8a6a4b',hr:2,hc:'#3a2a1a',kr:.8,pd:1.35,spd:650,dm:15,r:48,kb:520},
{n:'ماء',s:'#0c1626',h:'#27415e',a:'#59c8ff',pl:'#1d4a5a',sk:'#b59880',hr:3,hc:'#0a1220',kr:1,pd:.95,spd:1000,dm:11,r:36,kb:650},
{n:'رعد',s:'#16161a',h:'#3d3d46',a:'#ffe14a',pl:'#2c2c33',sk:'#c0a088',hr:4,hc:'#d9c25a',kr:1,pd:1,spd:1900,dm:9,r:28,kb:250,fz:.3},
{n:'ظلام',s:'#0a0710',h:'#2a1c3a',a:'#a24bff',pl:'#18121e',sk:'#9a8585',hr:5,hc:'#0b0612',kr:1.05,pd:1,spd:900,dm:11,r:36,kb:350},
{n:'هواء',s:'#1d2b2f',h:'#4c7076',a:'#9ff5d6',pl:'#7fa3a0',sk:'#c4a98d',hr:6,hc:'#dff6ee',kr:1.1,pd:.9,spd:1500,dm:10,r:34,kb:700}];
// ===== الحلبات (الليلية والنهارية) =====
const AR=[
{n:'غابة الخيزران',k:'bamboo',sk:['#040a0c','#0c1c1a','#24443a'],fl:['#1a2216','#060905'],o:'#cfd0bd'},
{n:'معبد البركان',k:'volcano',sk:['#080100','#340c03','#8a2a0e'],fl:['#2a1510','#0c0403'],o:'#ff9a3a'},
{n:'كهف الجليد',k:'ice',sk:['#02060c','#0c1e30','#3f6c86'],fl:['#7fa6bb','#1d3a50'],o:'#dff3ff'},
{n:'سطح العاصفة',k:'city',sk:['#020307','#0b0f1a','#20273c'],fl:['#222733','#08090e'],o:'#b9c4f0'},
{n:'عالم الظلام',k:'void',sk:['#020005','#12041f','#341060'],fl:['#22103a','#050008'],o:'#b987f5'},
{n:'ساحة المعبد (نهار)',k:'temple',day:1,sk:['#4fb0ff','#9ad8ff','#fff0d0'],fl:['#cdbba0','#8c7a62'],o:'#fff6c8'},
{n:'الصحراء الذهبية',k:'desert',day:1,sk:['#2a7fd6','#7ec0f0','#ffe2a0'],fl:['#e2c183','#a98652'],o:'#fffbe0'},
{n:'الشاطئ المشمس',k:'beach',day:1,sk:['#3aa0ff','#8ad4ff','#e8f6ff'],fl:['#e8d3a2','#b59a64'],o:'#fffbd0'},
{n:'قمة الجبل الثلجية',k:'snow',day:1,sk:['#4aa0e8','#a8d8f8','#eef8ff'],fl:['#f4f9ff','#b8cfe0'],o:'#fffef0'}];
const RC=[{pk:'nj',lo:160,hi:260,h:185,s:1.15},{pk:'ws',ice:1},{pk:'nj',lo:160,hi:260,h:-100,s:1},{pk:'nj'},{pk:'nj',lo:160,hi:260,h:-145,s:1.2},{pk:'nj',lo:160,hi:260,h:75,s:1,v:.85},{pk:'nj',lo:160,hi:260,h:-40,s:1}];
const SPALL=['idle','run','jump','atk','jatk','dead','throw'];let SPI=[],SPV=[],SPIMG=null,SPREADY=false;
function recolor(img,rc){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);if(rc.h===undefined&&!rc.ice)return c;
 const id=g.getImageData(0,0,c.width,c.height),d=id.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),dl=mx-mn;let h=0;if(dl){h=mx==r?((gg-b)/dl)%6:mx==gg?(b-r)/dl+2:(r-gg)/dl+4;h*=60;if(h<0)h+=360}
  let sa=mx?dl/mx:0,v=mx,ch=0;
  if(rc.ice){if(sa<.22&&v>.55){h=205;sa=Math.min(.3,.45*(v-.4));ch=1}}
  else if(sa>.22&&h>=rc.lo&&h<=rc.hi){h=(h+rc.h+360)%360;sa=Math.min(1,sa*(rc.s||1));v=Math.min(1,v*(rc.v||1));ch=1}
  if(ch){const cc=v*sa,xx=cc*(1-Math.abs((h/60)%2-1)),m=v-cc,q=Math.floor(h/60)%6,t=[[cc,xx,0],[xx,cc,0],[0,cc,xx],[0,xx,cc],[xx,0,cc],[cc,0,xx]][q];d[i]=(t[0]+m)*255;d[i+1]=(t[1]+m)*255;d[i+2]=(t[2]+m)*255}}
 g.putImageData(id,0,0);return c}
function buildOne(store,el,anims){const rc=RC[el],P=store[el]||{};for(const a of anims){const m=SPD[rc.pk][a];P[a]={n:m.n,cw:m.cw,ch:m.ch,ax:m.ax,ay:m.ay,img:recolor(SPIMG[rc.pk+a],rc)}}P.h=SPD[rc.pk].h;P.sc=376/P.h;store[el]=P}
function loadSprites(){const imgs={};let left=0;for(const pk in SPD)for(const a in SPD[pk]){if(a=='h')continue;left++;const im=new Image();im.onload=()=>{imgs[pk+a]=im;if(--left==0){SPIMG=imgs;for(let el=0;el<RC.length;el++)buildOne(SPI,el,['idle']);SPREADY=true}};im.src=SPD[pk][a].src}}
// ===== مستويات الصعوبة =====
const DF=[{n:'سهل',t:'خصم بطيء وضعيف',int:.5,blk:.12,agg:.35,sp:.12,dm:.7},{n:'عادي',t:'مباراة متوازنة',int:.3,blk:.32,agg:.55,sp:.28,dm:1},{n:'صعب',t:'خصم سريع يصد ويكوّن كومبو',int:.17,blk:.55,agg:.75,sp:.42,dm:1.1},{n:'جحيم',t:'بلا رحمة',int:.08,blk:.75,agg:.9,sp:.6,dm:1.25}];
const FN=['حرق الرماد','تحطيم الجليد','سحق الصخور','طوفان الماء','صاعقة الرعد','بوابة الظلام','إعصار الهواء'];
const ID=[6,0,40,75,25,95,22,-40,-24,36,0],CR=[16,0,45,85,30,100,60,-115,-50,100,0],JM=[2,0,55,70,30,80,50,-75,10,-60,0];
const CASTP=[4,0,90,5,88,5,24,-42,-26,38,14],PUNCHP=[14,0,35,95,92,3,30,-50,-34,30,36],RAISE=[-6,-6,150,20,150,20,22,-40,-24,36,0];
const PK={
lp:[[0,ID],[.15,[10,0,30,100,25,95,22,-40,-24,36,-6]],[.33,[2,0,88,2,25,95,22,-40,-24,36,22]],[.55,[2,0,88,2,25,95,22,-40,-24,36,22]],[1,ID]],
hp:[[0,ID],[.18,[-8,0,20,110,-10,120,24,-50,-30,40,-14]],[.34,PUNCHP],[.58,PUNCHP],[1,ID]],
lk:[[0,ID],[.2,[4,0,40,75,25,95,60,-110,-20,30,0]],[.38,[-4,0,45,80,30,90,82,-6,-12,10,14]],[.6,[-4,0,45,80,30,90,82,-6,-12,10,14]],[1,ID]],
hk:[[0,ID],[.22,[-6,0,50,70,30,90,70,-120,-14,24,-4]],[.4,[-24,-6,50,70,40,80,112,-8,-8,6,8]],[.62,[-24,-6,50,70,40,80,112,-8,-8,6,8]],[1,ID]],
cp:[[0,CR],[.3,[16,0,88,3,30,100,60,-115,-50,100,18]],[.55,[16,0,88,3,30,100,60,-115,-50,100,18]],[1,CR]],
cu:[[0,CR],[.22,[24,0,10,100,30,100,50,-100,-40,90,8]],[.4,[-8,-10,160,15,30,90,14,-20,-14,12,22]],[.62,[-8,-10,160,15,30,90,14,-20,-14,12,22]],[1,ID]],
sw:[[0,CR],[.22,[-10,0,40,90,30,100,40,-80,-70,130,-6]],[.4,[-26,-4,50,80,40,90,88,-4,-64,118,4]],[.64,[-26,-4,50,80,40,90,88,-4,-64,118,4]],[1,CR]],
jp:[[0,JM],[.15,[-2,0,92,2,40,90,50,-70,15,-55,8]],[.8,[-2,0,92,2,40,90,50,-70,15,-55,8]],[1,JM]],
jk:[[0,JM],[.15,[-14,0,50,70,40,80,85,-8,15,-70,8]],[.8,[-14,0,50,70,40,80,85,-8,15,-70,8]],[1,JM]],
cast:[[0,ID],[.25,[-4,0,70,60,60,70,22,-40,-24,36,-6]],[.4,CASTP],[.72,CASTP],[1,ID]],
dp:[[0,CR],[.15,[-6,-8,150,20,20,100,14,-24,-14,14,16]],[.55,[-6,-8,150,20,20,100,14,-24,-14,14,16]],[1,JM]],
dash:[[0,ID],[.2,[30,6,100,5,95,5,40,-60,-50,-10,30]],[.7,[30,6,100,5,95,5,40,-60,-50,-10,30]],[1,ID]]};
const PS={hit:[-18,-12,-20,40,-30,30,8,-20,-22,18,-14],blk:[14,0,70,100,60,110,24,-45,-26,38,0],cbk:[20,0,70,100,60,110,60,-115,-50,100,0],kn:[30,28,10,30,5,40,90,-90,-10,-80,0],dn:[0,0,10,10,10,10,0,0,0,0,0]};
const STY=[
{lp:[[8,0,40,110,25,95,22,-40,-24,36,-8],[8,-2,96,62,22,95,24,-42,-26,38,18]],hp:[[-6,0,70,120,25,95,24,-46,-28,40,-10],[20,6,105,125,30,90,32,-54,-36,30,34]],lk:[[4,0,40,75,25,95,70,-125,-20,30,0],[-4,0,50,80,30,90,96,-112,-12,10,14]],hk:[[-8,0,50,70,30,90,75,-120,-14,24,-4],[-32,-8,50,70,60,80,116,-10,-8,8,6]]},
{lp:[[8,0,35,105,30,95,24,-42,-26,38,-4],[14,0,90,2,30,92,26,-44,-28,40,26]],hp:[[-4,-2,30,100,15,100,34,-60,-34,34,-10],[30,6,92,3,18,85,44,-66,-38,16,42]],lk:[[-2,0,40,80,28,92,62,-112,-20,30,0],[-8,0,45,80,32,88,90,-4,-12,10,14]],hk:[[-10,-2,40,80,45,70,120,-20,-14,24,0],[-22,-6,40,80,45,70,168,-6,-6,6,2]]},
{lp:[[12,0,30,100,25,95,34,-58,-34,50,-4],[12,2,82,8,25,95,36,-60,-36,52,12]],hp:[[-12,-6,175,10,175,10,34,-58,-34,50,-8],[32,14,105,8,108,8,40,-62,-38,52,26]],lk:[[2,0,40,75,25,95,70,-110,-30,40,0],[6,0,45,80,25,95,62,-38,-30,40,12]],hk:[[18,6,60,30,50,20,44,-60,-38,48,6],[44,18,60,30,50,20,52,-70,-42,44,46]]},
{lp:[[6,0,40,100,25,95,22,-40,-24,36,-6],[8,0,92,-12,25,95,24,-42,-26,38,20]],hp:[[-24,-10,12,80,20,90,24,-46,-30,40,-14],[26,8,102,-24,42,70,32,-52,-34,34,34]],lk:[[8,2,50,80,40,70,60,-100,-24,40,0],[22,10,58,38,50,40,74,-8,-30,30,10]],hk:[[-14,-4,40,60,60,60,90,-80,-10,20,-2],[-36,-12,36,40,100,30,126,-6,-10,20,4]]},
{lp:[[6,0,34,100,25,95,22,-40,-24,36,-4],[2,0,90,0,25,95,26,-44,-28,40,24]],hp:[[-10,0,40,100,0,100,26,-48,-30,38,-10],[20,2,40,90,96,3,34,-54,-36,28,34]],lk:[[0,0,40,80,28,92,60,-100,-18,30,0],[0,0,45,80,30,90,86,-70,-12,10,10]],hk:[[-6,0,45,75,35,85,70,-100,-12,18,0],[-18,-4,50,70,40,80,102,-2,-8,6,10]]},
{lp:[[8,0,50,60,25,95,22,-40,-24,36,-4],[10,0,72,0,25,95,24,-42,-26,38,22]],hp:[[-4,-2,40,100,50,60,30,-52,-32,36,-10],[30,8,92,0,64,48,44,-66,-40,24,40]],lk:[[6,0,45,80,30,90,56,-90,-22,30,-2],[10,0,50,80,30,90,62,-10,-16,12,10]],hk:[[-4,0,45,75,30,85,80,-100,-10,20,0],[-12,-4,50,70,40,80,102,-2,64,-92,30]]},
{lp:[[6,0,40,100,25,95,22,-40,-24,36,-6],[6,0,94,-6,28,92,24,-42,-26,38,22]],hp:[[-22,-10,20,90,30,80,24,-46,-30,40,-14],[24,8,100,-16,60,60,30,-52,-34,36,30]],lk:[[4,0,40,80,28,92,64,-104,-20,30,0],[0,0,45,80,30,90,80,-30,-14,10,16]],hk:[[-16,-4,40,70,60,60,86,-90,-10,20,-2],[-40,-12,36,50,110,20,130,-8,-8,16,6]]}];
const PT={lp:[.15,.33,.55],hp:[.18,.34,.58],lk:[.2,.38,.6],hk:[.22,.4,.62]},PKC=STY.map(st=>{const o={};for(const mv in st){const t=PT[mv],w=st[mv][0],q=st[mv][1];o[mv]=[[0,ID],[t[0],w],[t[1],q],[t[2],q],[1,ID]]}return o});
const EF=[{sp1:'burn',sp2:'burn',sp3:'burn',sp4:'burn',fin:'burn'},{sp1:'freeze',sp2:'freeze',sp3:'slow',sp4:'freeze',fin:'slow'},{sp1:'quake',sp2:'choke',sp3:'quake',sp4:'root',fin:'quake'},{sp1:'slow',sp2:'bubble',sp3:'slow',sp4:'bubble',fin:'slow'},{sp1:'shock',sp2:'shock',sp3:'shock',sp4:'shock',fin:'shock'},{sp1:'blind',sp2:'drain',sp3:'fear',sp4:'root',fin:'drain'},{sp1:null,sp2:'lift',sp3:'slow',sp4:'lift',fin:'lift'}];
const CMBS=[[['lp','hp','lk','hk'],['lk','lk','hk'],['hp','hp','sp2']],[['lp','lp','lk','hk'],['lk','hk','sp1'],['lp','hp','sw']],[['hp','hp','hk'],['lp','hp','sp4'],['lk','hp','sp3']],[['lp','lk','hp','hk'],['lp','sw','sp2'],['lk','hk','sp1']],[['lp','lp','lp','hp'],['lk','lp','hk','sp3'],['lp','lk','sp1']],[['lp','sw','hk'],['lk','hp','sp3'],['hp','hk','sp4']],[['lp','lk','hp','hk'],['lk','hk','sp2'],['lp','sw','sp1']]];
// ===== جدول الحركات: مدة، ضرر، مدى لكل ضربة =====
const M={
lp:{d:.32,a:[.09,.15],dm:4,kb:140,rg:125,st:.32,pz:'lp',c:1,nl:1},
hp:{d:.52,a:[.15,.25],dm:8,kb:300,rg:150,st:.45,pz:'hp',c:1,nl:1,hi:1},
lk:{d:.36,a:[.11,.19],dm:5,kb:170,rg:160,st:.34,pz:'lk',c:1,nl:1},
hk:{d:.62,a:[.2,.31],dm:10,kb:480,rg:200,st:.5,pz:'hk',nl:1,hi:1,kd:1},
cp:{d:.3,a:[.07,.13],dm:4,kb:120,rg:120,st:.3,pz:'cp',c:1,nl:1},
cu:{d:.55,a:[.12,.26],dm:11,kb:300,rg:110,st:.6,pz:'cu',nl:1,ln:1,vy:-900},
sw:{d:.62,a:[.16,.3],dm:9,kb:380,rg:215,st:.5,pz:'sw',nl:1,low:1,kd:1},
jp:{d:.5,a:[.04,.42],dm:6,kb:220,rg:120,st:.35,pz:'jp',air:1},
jk:{d:.5,a:[.04,.42],dm:7,kb:260,rg:150,st:.38,pz:'jk',air:1},
sp1:{d:.6,pz:'cast',cd:.9},sp4:{d:.7,pz:'cast',cd:2},
sp2:{sp:'sp2',d:.7,a:[.06,.34],dm:13,kb:300,rg:120,st:.7,pz:'dp',cd:1.6,ln:1,vy:-1350},
sp3:{sp:'sp3',d:.7,a:[.14,.48],dm:11,kb:520,rg:150,st:.5,pz:'dash',cd:1.4,kd:1}};
const BTN=['hp','hk','lp','lk','s1','s2','s3','s4'];
const COMBOS=[['lp','lp','hp','hk'],['lk','lp','hp','sp1'],['hp','hk'],['lp','lk','sw'],['lp','lp','cu'],['lk','hk','sp3'],['hp','sp4']];
const K={},Kp={},TL={};let finL=0,mode='sel',stage=0,mi=[0,0,1],ci=0,selC=1,arn=0,dif=1,P,C,proj=[],zones=[],part=[],rings=[],amb=[],wins=[0,0],rnd=0,timer=60,et=0,bannerT=0,banner='',shake=0,hs=0,flash=0,GT=0,fat=null,finT=0,TB={},ptr={},aiT=0,aiI={},aiQ=[],aiQT=0;
let sd=1;function rn(){sd=(sd*16807)%2147483647;return(sd-1)/2147483646}
function kf(k,p){for(let n=1;n<k.length;n++)if(p<=k[n][0]){const a=k[n-1],b=k[n],u=(p-a[0])/(b[0]-a[0]||1),s=u*u*(3-2*u);return a[1].map((v,i)=>v+(b[1][i]-v)*s)}return k[k.length-1][1]}
function mk(el,xx,d){return{el,x:xx,y:GY,vx:0,vy:0,d,hp:100,atk:null,blk:false,cr:false,stun:0,down:0,hit:0,inv:0,t:Math.random()*9,pz:ID.slice(),buf:[],pb:{},cd:{sp1:0,sp2:0,sp3:0,sp4:0},st:{burn:0,freeze:0,shock:0,root:0,slow:0,fear:0},lev:0,cmb:0,cmbT:0,conn:false,dead:0,kd:0,ko:0,lr:0,lie:0,force:null,ch:0,dm:1,bk:0,J:null}}
function burst(px,py,c,n,sp){sp=sp||700;for(let i=0;i<n;i++)part.push({x:px,y:py,vx:(Math.random()-.5)*sp,vy:(Math.random()-.8)*sp*.8,l:.5,c,s:5+Math.random()*8,g:1200})}
function ring(px,py,c){rings.push({x:px,y:py,r:6,l:.22,c})}
function dirn(f,i){const fw=f.d>0?i.r:i.l,bk=f.d>0?i.l:i.r;return i.d?(bk?1:fw?3:2):i.u?(bk?7:fw?9:8):(bk?4:fw?6:5)}
function seq(f,s,win){let k=s.length-1;for(let j=f.buf.length-1;j>=0&&k>=0;j--){if(GT-f.buf[j].t>win)break;if(f.buf[j].n==s[k])k--}return k<0}
function pick(f,i,pr){const air=f.y<GY-2;
 if(pr.s1)return'sp1';if(pr.s2)return'sp2';if(pr.s3)return'sp3';if(pr.s4)return'sp4';
 const Pn=pr.hp||pr.lp,Kk=pr.hk||pr.lk;
 if(Pn&&(seq(f,[2,3,6],.65)||seq(f,[2,6],.4)))return'sp1';if(Pn&&(seq(f,[6,2,3],.65)||seq(f,[6,2,6],.5)||seq(f,[6,2],.35)))return'sp2';if(Kk&&(seq(f,[2,1,4],.65)||seq(f,[2,4],.4)))return'sp3';if(Kk&&(seq(f,[2,3,6],.65)||seq(f,[2,6],.4)))return'sp4';
 if(air)return Pn?'jp':Kk?'jk':'';
 if(i.d){if(pr.hp)return'cu';if(pr.lp)return'cp';if(pr.lk||pr.hk)return'sw'}
 return pr.lp?'lp':pr.hp?'hp':pr.lk?'lk':pr.hk?'hk':''}
function go(f,mv,o){const m=M[mv];if(!m)return 0;const air=f.y<GY-2;if(!!m.air!==air||f.cd[mv]>0)return 0;
 if(f.atk){const c=M[f.atk.n],a0=(c.a?c.a[0]:.2)+.02;if(!(f.conn&&f.atk.t>=a0&&(mv.startsWith('sp')?c.nl:c.c))||f.ch>=4)return 0;f.ch++;{const gp=Math.abs(o.x-f.x);if(gp>135)f.x+=f.d*Math.min(gp-135,70)}}else f.ch=0;
 if(m.cd)f.cd[mv]=m.cd;f.atk={n:mv,t:0,done:0,sp:0,j:0,from:f.pz.slice()};f.conn=false;f.blk=false;sfx(mv,f.el);if(m.d>.5||mv.startsWith('sp'))voice(f.el,'atk');return 1}
function hitcheck(f,o,m,a){if(a.n=='sp3'&&f.el==2)return;const dx=(o.x-f.x)*f.d;
 if(dx>-30&&dx<m.rg*(/k$/.test(m.pz||'')?CH[f.el].kr:1)+40&&Math.abs(o.y-f.y)<230&&o.inv<=0&&o.down<=0&&!o.dead){if(o.cr&&m.hi){a.done=1;return}if(m.low&&o.y<GY-120)return;a.done=1;hurt(o,f,m)}}
// ===== نظام الضرر والارتداد والحالات =====
function hurt(o,s,m){const e=CH[s.el],dir=o.x>s.x?1:-1;let dm=m.dm*(s.dm||1)*(/^(lp|hp|cp)$/.test(m.pz||'')?CH[s.el].pd:1);if(o.st.freeze>0){o.st.freeze=0;dm+=7;burst(o.x,o.y-180,'#dff7ff',40);tone(2400,1200,.3,'sine',.2,.5)}
 if(o.blk&&!o.atk&&(s.x-o.x)*o.d>0){o.hp=Math.max(0,o.hp-dm*.1);o.vx=dir*m.kb*.6;o.bk=.2;burst(o.x+o.d*50,o.y-210,'#d8e2ff',8);ring(o.x+o.d*50,o.y-210,'#fff');hs=.04;s.conn=false;sfx('block');return}
 dm*=Math.max(.45,1-.1*s.cmb);o.hp=Math.max(0,o.hp-dm);o.stun=m.st;o.hit=.25;o.atk=null;o.vx=dir*m.kb*(m.c?.4:1)*[1,1.1,.8,1,1.2,1][o.el];o.im=Math.min(1,dm/11);o.bounced=0;o.cr=false;
 s.cmb=(s.cmbT>0?s.cmb:0)+1;s.cmbT=1.1;s.conn=true;
 if(m.ln){o.vy=-1000;o.kd=1}else if(m.kd||o.y<GY-2){o.vy=Math.min(o.vy,-520);o.kd=1}
 if(o.hp<=0){o.ko=1;o.kd=1;o.vy=-750}
 burst(o.x,o.y-210,e.a,14);ring(o.x,o.y-210,e.a);burst(o.x,o.y-210,'#fff',6);applyFx(o,s,m.fx||(m.sp?EF[s.el][m.sp]:(m.kd&&m.nl&&s.cmb>=2?EF[s.el].fin:null)),dm);shake=Math.min(20,dm+5);hs=m.kb>400?.09:.05;sfx('hit',m.kb>400||o.hp<=0?1:0);if(o.hp<=0)sfx('ko');if(GT-(o.vt||0)>.25){o.vt=GT;voice(o.el,o.hp<=0?'ko':'pain',m.kb>400?1:0)}}
function pillars(f,o){if(f.el==4)zones.push({x:o.x,t:-.35,f,el:4,h:0});else for(let n=0;n<3;n++)zones.push({x:f.x+f.d*(190+n*150),t:-.12*n,f,el:f.el,h:0})}
function atkUpd(f,o,dt){const a=f.atk,m=M[a.n],e=CH[f.el];a.t+=dt;if(!a.lg&&m.nl&&!m.air&&a.t>=m.a[0]-.05){a.lg=1;f.vx+=f.d*Math.min(240,m.kb*.5)}
 if(m.a&&a.t>=m.a[0]&&a.t<=m.a[1]&&!a.done)hitcheck(f,o,m,a);
 if((a.n=='cu'||a.n=='sp2')&&!a.j&&a.t>=m.a[0]-.05){a.j=1;f.vy=m.vy;f.vx=f.d*(a.n=='sp2'?180:60);burst(f.x,f.y-100,e.a,12);sfx('cast',f.el);if(a.n=='sp2')zones.push({x:f.x+f.d*110,t:0,f,el:f.el,h:1})}
 if(a.n=='sp1'&&!a.sp&&a.t>.24){a.sp=1;proj.push({x:f.x+f.d*100,y:f.y-(f.cr?120:200),vx:f.d*e.spd,e,f,l:2.5,el:f.el});burst(f.x+f.d*100,f.y-200,e.a,14);ring(f.x+f.d*100,f.y-200,e.a);sfx('cast',f.el)}
 if(a.n=='sp4'&&!a.sp&&a.t>.26){a.sp=1;pillars(f,o);shake=8;sfx('cast',f.el)}
 if(a.n=='sp3'){if(f.el>=4){if(!a.sp&&a.t>.12){a.sp=1;burst(f.x,f.y-150,e.a,26);ring(f.x,f.y-150,e.a);f.x=cl(o.x-f.d*140,90,W-90);burst(f.x,f.y-150,e.a,26);ring(f.x,f.y-150,e.a)}f.vx=0}
  else if(f.el==2){if(!a.sp&&a.t>.3){a.sp=1;zones.push({x:f.x+f.d*150,t:0,f,el:2,h:0,tag:'sp3'},{x:f.x+f.d*250,t:-.1,f,el:2,h:0,tag:'sp3'});shake=14}}
  else{f.vx=f.d*(a.t>.12&&a.t<.5?1250:0);if(a.t>.12&&a.t<.5&&(a.tz=(a.tz||0)+dt)>.07){a.tz=0;if(f.el==0)zones.push({x:f.x,t:0,f,el:0,h:0,tag:'sp3'});else if(f.el==1)zones.push({x:f.x,t:0,f,el:1,h:1})}}}
 else if(f.y>=GY-2)f.vx*=Math.pow(.01,dt);
 if(a.t>=m.d)f.atk=null}
function walk(f){const ph=f.t*9*(f.vx*f.d>=0?1:-1),s=Math.sin(ph),c=Math.cos(ph);return[6,0,40+16*s,75,25-16*s,95,22+34*s,-30-22*Math.max(0,c),-24-34*s,30+22*Math.max(0,-c),0]}
function tgt(f){if(f.force)return f.force;if(f.lie)return PS.dn;
 if(f.atk){const m=M[f.atk.n],k=(PKC[f.el]&&PKC[f.el][m.pz])||PK[m.pz];return kf([[0,f.atk.from||k[0][1]]].concat(k.slice(1)),f.atk.t/m.d)}
 if(f.stun>0){const q=f.im||0,h=PS.hit.slice();h[0]-=22*q;h[1]-=26*q;h[10]-=14*q;return h}if(f.y<GY-2)return JM;if(f.blk)return f.cr?PS.cbk:PS.blk;if(f.cr)return CR;
 if(Math.abs(f.vx)>30)return walk(f);const s=Math.sin(f.t*3.2)*3;return[ID[0]+s*.5,0,ID[2],ID[3]+s,ID[4],ID[5]-s,ID[6],ID[7],ID[8],ID[9],0]}
// ===== تحديث الشخصية كل خطوة (حركة، قفز، ضرب) =====
function upd(f,i,o,dt,fight){
 f.t+=dt;f.hit=Math.max(0,f.hit-dt);f.inv=Math.max(0,f.inv-dt);f.cmbT-=dt;if(f.cmbT<=0)f.cmb=0;f.bk=Math.max(0,f.bk-dt);
 for(const k in f.cd)f.cd[k]=Math.max(0,f.cd[k]-dt);
 {const st=f.st;for(const k in st)if(k!='rootEl')st[k]=Math.max(0,st[k]-dt);
  if(st.burn>0&&!f.dead)f.hp=Math.max(1,f.hp-2.4*dt);
  if(st.freeze>0&&f.y>=GY-2)f.vx=0;
  if(f.lev>0){f.lev-=dt;f.vy=0;f.y+=((GY-260)-f.y)*Math.min(1,dt*6);f.stun=Math.max(f.stun,.1);if(Math.random()<dt*20)part.push({x:f.x+(Math.random()-.5)*90,y:f.y-Math.random()*300,vx:0,vy:-200,l:.4,c:'#9fdcff',s:7,g:-100});if(f.lev<=0){f.vy=2000;f.kd=1;f.im=1;f.lr=0;f.hp=Math.max(1,f.hp-5)}}
  if(st.choke>0&&!f.dead){f.hp=Math.max(1,f.hp-4.5*dt);f.vx=0}}
 if(f.st.blind>0)i={bl:i.bl};
 const air=f.y<GY-2,n=dirn(f,i);
 if(!f.buf.length||f.buf[f.buf.length-1].n!=n){f.buf.push({n,t:GT});if(f.buf.length>14)f.buf.shift()}
 const pr={};for(const b of BTN){pr[b]=!!i[b]&&!f.pb[b];f.pb[b]=!!i[b]}
 const ds=(i.r?1:0)-(i.l?1:0);
 if(f.dead){}
 else if(f.down>0){f.down-=dt;f.blk=false;f.cr=false;if(f.down<=0){f.inv=.5;f.ko=0}}
 else if(f.stun>0){f.stun-=dt;f.blk=false;f.cr=false;if(f.kd&&air)f.stun=Math.max(f.stun,.05)}
 else{
  let mv=i.mv||(BTN.some(b=>pr[b])?pick(f,i,pr):'');if(mv&&!i.mv)f.bq={mv,t:GT};if(!mv&&f.bq&&GT-f.bq.t<.2)mv=f.bq.mv;if(mv&&go(f,mv,o))f.bq=null;
  if(f.atk)atkUpd(f,o,dt);
  else{
   if(!air)f.d=o.x>f.x?1:-1;
   f.cr=!!i.d&&!air;f.blk=!!i.bl&&!air;
   if(!air){
    if(seq(f,[6,5,6],.28)&&!(f.rn>0)){f.rn=.38;f.buf=[]}
    if(seq(f,[4,5,4],.28)&&!(f.bd>0)){f.bd=.26;f.inv=.2;f.buf=[];sfx('jump')}
    f.rn=Math.max(0,(f.rn||0)-dt);f.bd=Math.max(0,(f.bd||0)-dt);
    if(f.rn>0&&ds*f.d>=0&&!f.cr)f.vx=f.d*760;
    else if(f.bd>0)f.vx=-f.d*640;
    else if(f.cr||f.blk)f.vx*=Math.pow(.001,dt);
    else{const tv=ds*(ds*f.d>0?420:320)*(f.st.slow>0?.55:1);f.vx+=(tv-f.vx)*(1-Math.exp(-(tv?20:28)*dt))}
    if(i.u&&!f.cr&&!f.blk&&!(f.st.root>0)){f.vy=-1550;f.vx=ds*380;sfx('jump')}if(f.st.root>0)f.vx=0}}}
 if(f.stun>0||f.down>0||f.bk>0)f.vx*=Math.pow(.03,dt);
 f.vy+=4600*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
 if(f.y>=GY){const iv=f.vy;f.y=GY;f.vy=0;if(air){if(f.atk&&M[f.atk.n].air)f.atk=null;
  if(f.kd&&iv>900&&!f.bounced){f.bounced=1;f.vy=-iv*.28;f.vx*=.6;burst(f.x,f.y,'#bbb',14,500);shake=Math.max(shake,14);sfx('thud')}else if(f.kd){f.kd=0;f.down=f.ko?99:.85;f.stun=0;burst(f.x,f.y,'#bbb',14,500);ring(f.x,f.y-10,'#fff');shake=Math.max(shake,12);sfx('thud')}}}
 f.x=cl(f.x,90,W-90);
 {const dx=o.x-f.x;if(Math.abs(dx)<105&&Math.abs(o.y-f.y)<150){const sg=dx>0?1:dx<0?-1:(f.d||1);f.x-=sg*(105-Math.abs(dx))/2;if(f.vx*sg>0)f.vx*=.2}}
 f.lie=f.down>0&&!f.dead?1:0;const lt=f.lie?-1.55:(f.kd&&f.y<GY-2)?-.9-cl(f.vy/1400,-.4,.7):0;if(f.lev>0&&f.levT=='w')f.lr+=dt*10;else f.lr+=(lt-f.lr)*(1-Math.exp(-12*dt));
 const tg=tgt(f),kk=1-Math.exp(-(f.atk?48:16)*dt);for(let q=0;q<11;q++)f.pz[q]+=(tg[q]-f.pz[q])*kk;
 if(fight&&Math.random()<dt*10)part.push({x:f.x+(Math.random()-.5)*90,y:f.y-80-Math.random()*220,vx:(Math.random()-.5)*40,vy:-30-Math.random()*60,l:.7,c:CH[f.el].a,s:3+Math.random()*4,g:-40})}
// ===== ذكاء الكمبيوتر =====
function ai(dt){const D=DF[dif];aiT-=dt;aiQT-=dt;const d=P.x-C.x,ad=Math.abs(d),to=d>0?'r':'l',aw=d>0?'l':'r';
 if(aiT<=0){aiT=D.int*(.6+Math.random()*.8);aiI={};const r=Math.random();
  if(P.atk&&ad<300&&r<D.blk)aiI.bl=1;
  else if(proj.some(p=>p.f===P&&Math.abs(p.x-C.x)<420)&&r<D.blk)aiI.bl=1;
  else if(P.y<GY-60&&ad<280&&r<.6){aiQ=['sp2'];aiQT=.6}
  else if(ad>520){aiI[to]=1;if(r<D.sp){aiQ=[r<D.sp/2?'sp1':'sp4'];aiQT=1}if(Math.random()<.05)aiI.u=1}
  else if(ad>260){aiI[to]=1;if(r<D.sp){aiQ=[Math.random()<.5?'sp3':'sp1'];aiQT=1}else if(r<D.agg){aiQ=['lk','hk'];aiQT=1}}
  else{if(r<D.agg){aiQ=CMBS[C.el][Math.floor(Math.random()*CMBS[C.el].length)].slice();aiQT=1.4}else if(r<D.agg+.12)aiI[aw]=1;else aiI.bl=1}}
 const i=Object.assign({},aiI);
 if(aiQT<=0||C.stun>0||C.down>0)aiQ=[];
 if(aiQ.length){if(C.atk&&C.atk.n==aiQ[0]&&C.atk.t<.08)aiQ.shift();if(aiQ.length)i.mv=aiQ[0]}if(C.st.fear>0){const tl=i.l;i.l=i.r;i.r=tl;i.bl=0}
 return i}
function startMatch(){ci=mi[0];arn=mi[1];dif=mi[2];selC=(ci+1+Math.floor(Math.random()*6))%7;wins=[0,0];rnd=0;initAmb();setDrone(arn);SPV=[];if(SPREADY){buildOne(SPV,ci,SPALL);buildOne(SPV,selC,SPALL)}newRound()}
function newRound(){rnd++;P=mk(ci,540,1);C=mk(selC,1380,-1);C.dm=DF[dif].dm;proj=[];zones=[];part=[];aiQ=[];timer=60;mode='fight';banner='الجولة '+rnd;bannerT=1.4;sfx('round');setTimeout(()=>speak('Fight'),1100)}
function startFin(){const w=wins[0]>=2?P:C,l=w===P?C:P;l.hp=0;l.dead=1;l.stun=1e9;l.vx=0;l.vy=0;l.y=GY;l.down=0;l.lie=0;l.lr=0;l.force=PS.kn;w.atk=null;mode='fin';finL=0;sfx('finish');if(w===P)speak('Finish him');finT=w===P?7:1.6;banner=w===P?'أنهِه!':'';bannerT=w===P?2:0}
function endMatch(){mode='match';banner=wins[0]>=2?'أنت البطل!':'فاز الكمبيوتر';bannerT=1e9}
function mkOC(){const n=Math.round(520*S);OC={vc:document.createElement('canvas'),tc:document.createElement('canvas'),fc:document.createElement('canvas')};for(const k in OC)OC[k].width=OC[k].height=n}
function snap(v){if(!OC)mkOC();const m=x;x=OC.vc.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,OC.vc.width,OC.vc.height);x.setTransform(S,0,0,S,0,0);const c=Object.assign({},v,{x:260,y:480,ns:1,hit:0,lie:0,lr:0,atk:null});ninja(c);v.J=c.J;x=m}
function doFat(){const k=wins[0]>=2?P:C,v=k===P?C:P,d=v.x>k.x?1:-1;k.d=d;k.x=cl(v.x-d*430,120,W-120);v.d=-d;v.pz=PS.kn.slice();v.hit=0;snap(v);
 fat={k,v,t:0,el:k.el,A:v.x,G:v.y,d,dur:5.8,sh:null,b:0,wx:0};mode='fatal';bannerT=0;speak('Fatality');fatbed(k.el,v)}
function shatter(f){const c=OC.fc.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,OC.fc.width,OC.fc.height);c.drawImage(OC.tc,0,0);f.sh=[];f.ts=f.t;
 for(let r=0;r<9;r++)for(let q=0;q<7;q++){const sx=165+q*29,sy=105+r*43;f.sh.push({sx,sy,w:29,h:43,x:f.A-260+sx,y:f.G-480+sy,vx:((sx+14-260)*3+(Math.random()-.5)*300)*(f.el==2?.7:1),vy:-200-Math.random()*700,r:0,vr:(Math.random()-.5)*10})}}
const BOLTS=[.7,1.2,1.7,2.15];
// ===== الفيتاليتي: منطق ومشاهد العناصر =====
function fatStep(dt){const f=fat,k=f.k,A=f.A,G=f.G,e=CH[f.el],el=f.el;
 let ts=1;if(f.sh&&f.t-f.ts<.7)ts=.4;if(el==3&&f.t>2.4&&f.t<3)ts=.4;if(el==2&&f.t>1.8&&f.t<2.4)ts=.4;f.t+=dt*ts;const t=f.t;
 k.force=el==3||el==4||el==6?RAISE:CASTP;if((el==1&&t>1.4&&t<2.2)||(el==2&&t>1.7&&t<2.3))k.force=PUNCHP;
 const sp=(n,c,fx,fy,sx,sy,g)=>{for(let i=0;i<n;i++)part.push({x:fx+(Math.random()-.5)*sx,y:fy+(Math.random()-.5)*sy,vx:(Math.random()-.5)*200,vy:-Math.random()*400,l:.8,c,s:5+Math.random()*9,g:g===undefined?-60:g})};
 if(!f.s0){f.s0=1;sfx('fatstart',el)}
 if(t<1.2){const an=Math.random()*6.28,hx=k.x+k.d*110,hy=k.y-210;part.push({x:hx+Math.cos(an)*170,y:hy+Math.sin(an)*170,vx:-Math.cos(an)*320,vy:-Math.sin(an)*320,l:.5,c:e.a,s:7,g:0})}
 if(el==0){if(t>.5&&t<3.8)sp(5,Math.random()<.5?'#ff6a1a':'#ffd24a',A,G-60,100,300);if(t>1.8&&t<3.6)sp(3,'#ff5a10',A,G-120,90,200,-100);if(t>2.3&&t<3.5)sp(5,'#222',A,G-400+Math.min(1,(t-2.3))*440,100,20,-120);if(t>1.2&&t<3.4&&Math.random()<dt*14)sfx('crackle');if(!f.b&&t>3.5){f.b=1;burst(A,G-30,'#555',30,500);sfx('thud')}}
 else if(el==1){if(t<2.7)sp(1,'#cfefff',A,G-80,150,100,-30);if(!f.s1&&t>1.5){f.s1=1;tone(300,120,.5,'sawtooth',.2,.5);nz(.6,6000,1500,.4,.3);shake=16}if(!f.sh&&t>2.7){shatter(f);sfx('shatter');burst(A,G-200,'#dff7ff',70);burst(A,G-100,'#7fd8ff',50);shake=26;flash=.5}}
 else if(el==2){if(t>.3&&t<1.2)shake=6;if(!f.sh&&t>2.0){shatter(f);sfx('boom');burst(A,G-100,'#a07a4a',70,900);shake=30}if(t>2.0&&t<3.2)sp(3,'#7a6a58',A,G-30,300,40,-80)}
 else if(el==3){if(t>.4&&t<2.6)sp(2,'#aee6ff',A,G-170-Math.min(1,(t-.4)/1.2)*230,200,260,-200);if(!f.s1&&t>2.6){f.s1=1;sfx('splash');burst(A,G-300,'#7fe0ff',70,1100);shake=22;flash=.4}if(t>2.6){f.wx=A+(t-2.6)*1600*f.d;sp(3,'#7fe0ff',f.wx,G-150,60,300,300)}}
 else if(el==4){BOLTS.forEach((b,i)=>{if(t>b&&!f['b'+i]){f['b'+i]=1;sfx('bolt');shake=14}});if(!f.b&&t>2.6){f.b=1;sfx('shatter');burst(A,G-150,'#f4f8ff',60,1200);flash=.8;shake=26}if(t>2.6&&t<3.6)sp(3,'#555',A,G-150,200,100,-100)}
 else if(el==6){if(t>.4&&t<3.2)sp(4,'#cfe9e0',A+(Math.random()-.5)*160,G-Math.random()*500,40,40,-300);if(!f.sh&&t>3.2){shatter(f);sfx('boom');burst(A,G-100,'#dfeee8',70,1000);shake=30}if(t>3.2&&t<4)sp(3,'#9aa',A,G-30,300,40,-80)}else{if(t>.3&&t<3.2){const an=Math.random()*6.28;part.push({x:A+Math.cos(an)*180,y:G+Math.sin(an)*40,vx:-Math.cos(an)*260,vy:-Math.sin(an)*60-80,l:.6,c:Math.random()<.5?'#a14bff':'#3a0a66',s:9,g:-30})}if(!f.s1&&t>1.3){f.s1=1;nz(2.2,300,80,.5,.8,0,.6,'lowpass')}if(!f.s2&&t>3.4){f.s2=1;voice(5,'atk');nz(1.5,1200,300,.2,.9,0,6)}}
 if(f.sh)for(const s of f.sh){s.vy+=2400*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;if(s.y>G-20){s.y=G-20;s.vy*=-.25;s.vx*=.6;s.vr*=.6}}
 if(t>=f.dur)endMatch()}
function flame(px,py,h,w,c1,c2){x.fillStyle=c1;x.beginPath();x.moveTo(px-w,py);x.quadraticCurveTo(px-w*.9,py-h*.5,px,py-h);x.quadraticCurveTo(px+w*.9,py-h*.5,px+w,py);x.closePath();x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(px-w*.5,py);x.quadraticCurveTo(px-w*.4,py-h*.4,px,py-h*.6);x.quadraticCurveTo(px+w*.4,py-h*.4,px+w*.5,py);x.fill()}
function bolt(x0,y0,x1,y1,w,dep){const pts=[[x0,y0]],n=9;for(let i=1;i<=n;i++){const u=i/n;pts.push([x0+(x1-x0)*u+(i<n?(Math.random()-.5)*70:0),y0+(y1-y0)*u])}
 x.lineCap='round';x.strokeStyle='rgba(255,230,80,.4)';x.lineWidth=w*2.6;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.stroke();
 x.strokeStyle='#fff';x.lineWidth=w;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.stroke();
 if(dep>0)for(let i=2;i<n;i++)if(Math.random()<.25)bolt(pts[i][0],pts[i][1],pts[i][0]+(Math.random()-.5)*260,pts[i][1]+150,w*.5,dep-1)}
function fatTint(f){const t=f.t,e=f.el;let col=null,al=0,vis=f.sh?0:1,dis=-1,ox=0,oy=0,rt=0,sx=1,sy=1,bn=0;
 if(e==0){if(t>.8){col=t<1.9?'#ff6a1a':'#0d0604';al=t<1.9?Math.min(.7,(t-.8)*.9):Math.min(1,.7+(t-1.9)*.9)}if(t>.6&&t<2.3)ox=Math.sin(t*45)*5;if(t>2.3)dis=Math.min(1,(t-2.3)/1);if(t>1.8)bn=2}
 else if(e==1){if(t>.4){col='#a8e8ff';al=Math.min(.8,(t-.4)*.6)}if(t>1.5){const q=Math.min(1,(t-1.5)/.4);oy=-q*110;rt=-q*.12}}
 else if(e==2){if(t>.5){col='#85807a';al=Math.min(.92,(t-.5)*1.1)}if(t>1.7)sx=Math.max(.2,1-(t-1.7)/.3*.8)}
 else if(e==3){oy=-Math.min(1,Math.max(0,(t-.4)/1.2))*230;if(t>.4){col='#4fa3ff';al=.45}if(t>.6&&t<2.5)ox=Math.sin(t*30)*6;if(t>1.6){const q=Math.min(1,(t-1.6)/.9);sx=sy=1-.55*q}if(t>2.6)vis=0;if(t>1.8&&t<2.6)bn=1}
 else if(e==4){for(const b of BOLTS)if(t>b&&t<b+.16){bn=1;col='#cfe8ff';al=.75}if(t>.7&&t<2.3)ox=(Math.random()-.5)*20;if(t>2.3&&t<=2.6){col='#0a0a0a';al=.95}if(t>2.6){vis=0;bn=3}}
 else if(e==6){const lift=Math.min(1,Math.max(0,(t-.6)/1.6));oy=-lift*900;rt=t>.6&&t<2.9?t*14:0;if(t>2.9){oy=-900+Math.min(1,(t-2.9)/.3)*900;rt=(3.2-t)*12}if(t>.6){col='#cfe9e0';al=.25}if(f.sh)vis=0}else{oy=Math.max(0,(t-1)*130);if(t>.8){col='#2a0a45';al=Math.min(.8,(t-.8)*.7)}if(t>.8&&t<3)ox=Math.sin(t*25)*5;if(oy>480)vis=0}
 return{col,al,vis,dis,ox,oy,rt,sx,sy,bn}}
function bones(f,col,glow,kk,mode,al){const J=f.v.J;if(!J)return;const A=f.A,G=f.G,pr=[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[1,7],[7,8],[1,9],[9,10]];
 x.save();x.translate(A,G);x.scale(f.v.d*1.06,1.06);x.globalAlpha=al;x.lineCap='round';
 const off=(i,a,b)=>{if(kk<=0)return[0,0];const ox=(i%2?1:-1)*kk*(mode?260+i*40:40+i*14),fall=mode?-kk*500+1100*kk*kk:350*kk*kk;return[ox,Math.min(fall,-Math.max(a[1],b[1])-4)]};
 for(const w of glow?[[glow,12],[col,5]]:[[col,5]]){x.strokeStyle=w[0];x.lineWidth=w[1];pr.forEach((p,i)=>{const a=J[p[0]],b=J[p[1]],o=off(i,a,b);x.beginPath();x.moveTo(a[0]+o[0],a[1]+o[1]);x.lineTo(b[0]+o[0],b[1]+o[1]);x.stroke()})}
 if(kk<=0){x.lineWidth=3;x.strokeStyle=col;for(let i=0;i<4;i++){x.beginPath();x.moveTo(J[1][0]-18,J[1][1]+20+i*18);x.lineTo(J[1][0]+20,J[1][1]+26+i*18);x.stroke()}}
 const o0=off(0,J[0],J[1]);x.fillStyle=col;x.beginPath();x.arc(J[0][0]+o0[0],J[0][1]+o0[1],23,0,7);x.fill();x.fillStyle='#050505';x.beginPath();x.arc(J[0][0]+o0[0]+8,J[0][1]+o0[1]-3,5.5,0,7);x.arc(J[0][0]+o0[0]+20,J[0][1]+o0[1]-3,4.5,0,7);x.fill();x.restore()}
function claw(px,py,sc,rt){x.save();x.translate(px,py);x.rotate(rt);x.scale(sc,sc);x.fillStyle='#050308';x.strokeStyle='rgba(162,75,255,.7)';x.lineWidth=2;x.beginPath();x.ellipse(0,0,16,12,0,0,7);x.fill();x.stroke();for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*7,-6);x.quadraticCurveTo(i*14,-40,i*9+Math.sin(GT*6+i)*4,-62);x.lineWidth=7-Math.abs(i);x.strokeStyle='#050308';x.stroke();x.lineWidth=1.5;x.strokeStyle='rgba(162,75,255,.6)';x.stroke()}x.restore()}
// ===== الفيتاليتي: الرسم =====
function drawFat(){const f=fat,t=f.t,A=f.A,G=f.G,e=f.el,d=f.d,T=fatTint(f);
 const wv=fn=>{x.save();x.translate(A+T.ox,G+T.oy);x.rotate(T.rt);x.scale(T.sx,T.sy);x.translate(-A,-G);fn();x.restore()};
 if(e==5){const r=t<.9?Math.max(0,(t-.3)/.6):t>3.4?Math.max(0,(3.9-t)/.5):1;x.fillStyle='#000';x.strokeStyle='#a14bff';x.lineWidth=8;x.beginPath();x.ellipse(A,G,Math.max(1,170*r),Math.max(1,40*r),0,0,7);x.fill();x.stroke()}
 if(T.vis){const tc=OC.tc.getContext('2d');tc.setTransform(1,0,0,1,0,0);tc.globalCompositeOperation='source-over';tc.globalAlpha=1;tc.clearRect(0,0,OC.tc.width,OC.tc.height);tc.drawImage(OC.vc,0,0);
  if(T.col){tc.globalCompositeOperation='source-atop';tc.globalAlpha=T.al;tc.fillStyle=T.col;tc.fillRect(0,0,OC.tc.width,OC.tc.height);tc.globalAlpha=1;tc.globalCompositeOperation='source-over'}
  x.save();if(T.dis>=0){x.beginPath();x.rect(A-300,G-400+T.dis*440,600,700);x.clip()}if(e==5){x.beginPath();x.rect(A-400,0,800,G);x.clip()}
  wv(()=>x.drawImage(OC.tc,A-260,G-480,520,520));x.restore()}
 if(f.sh){const al=cl(1-(t-f.ts-(e==2?2.4:1.6))/1.4,0,1);for(const s of f.sh){x.save();x.translate(s.x+s.w/2,s.y+s.h/2);x.rotate(s.r);x.globalAlpha=e==2?1:al;x.drawImage(OC.fc,s.sx*S,s.sy*S,s.w*S,s.h*S,-s.w/2,-s.h/2,s.w,s.h);x.restore()}}
 if(T.bn==1)wv(()=>bones(f,'#eaf6ff','rgba(120,180,255,.5)',0,0,1));
 if(T.bn==2)bones(f,'#241a14','rgba(255,110,20,.7)',Math.max(0,t-3.5),0,cl((t-1.8)*1.2,0,1));
 if(T.bn==3)bones(f,'#f4f8ff','rgba(180,220,255,.6)',t-2.6,1,cl(1-(t-2.6)/2.5,0,1));
 x.save();
 if(e==1&&t>1.5&&t<2.8){const q=Math.min(1,(t-1.5)/.3),g=x.createLinearGradient(A-50,0,A+50,0);g.addColorStop(0,'rgba(150,215,245,.9)');g.addColorStop(.5,'rgba(235,252,255,.95)');g.addColorStop(1,'rgba(110,180,225,.9)');x.fillStyle=g;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(A-52,G);x.lineTo(A-14,G-300*q);x.lineTo(A+4,G-560*q);x.lineTo(A+16,G-300*q);x.lineTo(A+52,G);x.closePath();x.fill();x.stroke()}
 if(e==2){const h=Math.min(1,Math.max(0,(t-.3)*2))*(t<2.0?1:Math.max(0,1-(t-2.0)*1.5));x.fillStyle='#6a4a2a';x.strokeStyle='#d8b27a';x.lineWidth=4;[170,250,330,250,170,120].forEach((hh,i)=>{const bx=A+(i-2.5)*52;x.beginPath();x.moveTo(bx-28,G);x.lineTo(bx+(i%2?10:-10),G-hh*h);x.lineTo(bx+28,G);x.closePath();x.fill();x.stroke()});
  if(t>1.0){const p=t<2.0?Math.min(1,(t-1.0)/1.0):t<2.8?1:Math.max(0,1-(t-2.8)/.8),gx=x.createLinearGradient(0,G-520,0,G);gx.addColorStop(0,'#4a4036');gx.addColorStop(1,'#1c1812');x.fillStyle=gx;x.strokeStyle='#8a7a66';x.lineWidth=5;for(const sg of[-1,1]){const ex=A+sg*(340-p*305),w=sg*260;x.beginPath();x.moveTo(ex,G);x.lineTo(ex,G-500+(sg>0?30:0));x.lineTo(ex+w*.3,G-540);x.lineTo(ex+w,G-480);x.lineTo(ex+w,G);x.closePath();x.fill();x.stroke()}}}
 if(e==3&&t>2.6&&t<3.3){x.strokeStyle='rgba(180,240,255,'+(1-(t-2.6)/.7)+')';x.lineWidth=10;x.beginPath();x.arc(A,G-250,(t-2.6)*900,0,7);x.stroke()}
 if(e==3&&f.wx&&f.wx>-700&&f.wx<W+700&&t>2.6){const wx=f.wx;x.globalAlpha=.85;x.fillStyle='#2f7bff';x.beginPath();x.moveTo(wx-d*600,G+30);x.quadraticCurveTo(wx-d*250,G-420,wx,G-380);x.quadraticCurveTo(wx+d*70,G-300,wx+d*10,G-150);x.lineTo(wx+d*10,G+30);x.closePath();x.fill();x.strokeStyle='#cfefff';x.lineWidth=8;x.stroke()}
 if(e==5&&t>.8&&t<3.6){const q=Math.min(1,(t-.8)/.8)*(t>3.2?(3.6-t)/.4:1);for(let j=0;j<6;j++){const bx=A+(j-2.5)*34+Math.sin(t*5+j)*8,hy=G+T.oy-20-(j%3)*85;claw(bx,G-(G-hy)*q+ (1-q)*60,.9,(j-2.5)*.12)}}
 if(e==5&&t>3.3){const a=(.5+.5*Math.sin(t*3))*Math.min(1,(t-3.3)/.3);x.globalCompositeOperation='lighter';x.fillStyle='rgba(190,90,255,'+a+')';x.beginPath();x.ellipse(A-24,G-70,12,6,0,0,7);x.ellipse(A+24,G-70,12,6,0,0,7);x.fill()}
 x.restore();x.save();x.globalCompositeOperation='lighter';
 if(e==0&&t>.4&&t<3.8){const fd=t<.8?(t-.4)/.4:t>3.2?(3.8-t)/.6:1;for(let j=0;j<26;j++){const an=t*5+j*.9,rd=70+(j%5)*16,bx=A+Math.cos(an)*rd,by=G-20-((j*37+t*260)%380);flame(bx,by,(70+Math.sin(t*20+j)*25)*fd,18,'rgba(255,100,20,.55)','rgba(255,220,100,.7)')}
  if(t>1.9&&t<2.8){x.strokeStyle='rgba(255,140,30,.7)';x.lineWidth=3;for(let j=0;j<8;j++){x.beginPath();x.moveTo(A-40+j*11,G-60-j*30);x.lineTo(A-10+j*7,G-90-j*30);x.lineTo(A-30+j*9,G-120-j*30);x.stroke()}}}
 if(e==1&&t>.3&&!f.sh){const q=Math.min(1,(t-.3)*.8);x.fillStyle='rgba(190,235,255,.4)';x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3;for(let j=0;j<11;j++){const bx=A+(j-5)*34,hh=(60+(j*53%140)+q*140*(1-Math.abs(j-5)/7))*q;x.beginPath();x.moveTo(bx-16,G);x.lineTo(bx+(j%2?8:-8),G-hh);x.lineTo(bx+16,G);x.closePath();x.fill();x.stroke()}}
 if(e==3&&t>.4&&t<2.6){const q=1-.55*Math.min(1,Math.max(0,(t-1.6)/.9)),cy=G-170-Math.min(1,(t-.4)/1.2)*230,g=x.createRadialGradient(A-30,cy-50,10,A,cy,230);g.addColorStop(0,'rgba(200,240,255,.5)');g.addColorStop(1,'rgba(40,120,255,.35)');x.fillStyle=g;x.beginPath();x.ellipse(A,cy,150*q,230*q,0,0,7);x.fill();x.strokeStyle='rgba(220,250,255,.8)';x.lineWidth=4;x.stroke()}
 if(e==4){const cd=Math.min(1,t/.5);x.fillStyle='rgba(60,60,90,'+(.8*cd)+')';for(let j=0;j<6;j++){x.beginPath();x.ellipse(A-400+j*160,70+(j%2)*40,150,60,0,0,7);x.fill()}
  for(const b of BOLTS)if(t>b&&t<b+.16){bolt(A+(Math.random()-.5)*40,40,A,G-150,12,2);x.fillStyle='rgba(255,255,230,.4)';x.fillRect(-100,-100,W+200,H+200)}}
 if(e==6&&t>.2&&t<3.2){const fa=t<.6?(t-.2)/.4:t>2.8?(3.2-t)/.4:1;x.strokeStyle='rgba(200,255,235,'+(.45*fa)+')';x.lineWidth=5;for(let j=0;j<16;j++){x.beginPath();x.ellipse(A+Math.sin(t*7+j)*12,G-j*62,28+j*9,9+j*2,0,0,7);x.stroke()}}
 x.restore()}
function mus(a,b,w0,wm,w1,col,rm,hl){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;if(nx>0){nx=-nx;ny=-ny}const m=[a[0]+dx*.4,a[1]+dy*.4];
 const g=x.createLinearGradient(m[0]+nx*wm/2,m[1]+ny*wm/2,m[0]-nx*wm/2,m[1]-ny*wm/2);g.addColorStop(0,dk(col,.95));g.addColorStop(.28,hl||dk(col,1.4));g.addColorStop(.62,col);g.addColorStop(1,dk(col,.4));
 x.fillStyle=g;x.beginPath();x.moveTo(a[0]+nx*w0/2,a[1]+ny*w0/2);x.quadraticCurveTo(m[0]+nx*wm*.62,m[1]+ny*wm*.62,b[0]+nx*w1/2,b[1]+ny*w1/2);x.lineTo(b[0]-nx*w1/2,b[1]-ny*w1/2);x.quadraticCurveTo(m[0]-nx*wm*.62,m[1]-ny*wm*.62,a[0]-nx*w0/2,a[1]-ny*w0/2);x.closePath();x.fill();
 x.fillStyle=dk(col,.7);x.beginPath();x.arc(b[0],b[1],w1/2,0,7);x.fill();
 if(rm){x.strokeStyle=rm;x.lineWidth=2;x.beginPath();x.moveTo(a[0]+nx*w0*.5,a[1]+ny*w0*.5);x.quadraticCurveTo(m[0]+nx*wm*.6,m[1]+ny*wm*.6,b[0]+nx*w1*.5,b[1]+ny*w1*.5);x.stroke()}}
// ===== رسم الشخصية من الصور (sprites) =====
function sprDraw(f,SP){const c=CH[f.el],air=f.m?0:Math.max(0,GY-f.y),ga=(f.hit>0&&Math.floor(f.hit*40)%2?.6:1)*(f.ga||1),N=a=>SP[a]?SP[a].n:1;
 let an='idle',i=0,sy=1,ox=0;
 const mapAtk=(n,hp)=>{const p=f.atk.t/M[f.atk.n].d,K=Math.floor(n*.55);return p<hp?Math.floor(p/hp*K):Math.min(n-1,K+Math.floor((p-hp)/(1-hp)*(n-K)))};
 if(f.m){i=Math.floor(f.t*8)%N('idle')}
 else if(f.force){if(f.force===CASTP){an='throw';i=3}else if(f.force===RAISE){an='jump';i=4}else if(f.force===PUNCHP){an='atk';i=5}else{sy=.68}}
 else if(f.lie){an='dead';i=N('dead')-1}
 else if(f.kd&&f.y<GY-2){an='dead';i=f.vy<0?4:5}
 else if(f.stun>0){an='dead';i=(f.im||0)>.6?4:3}
 else if(f.atk){const n=f.atk.n,m=M[n],a0=m.a?(m.a[0]+m.a[1])/2/m.d:.4;if(n=='sp1'||n=='sp4')an='throw';else if(n=='lp'||n=='hp'||n=='lk'||n=='cp'||n=='cu'){an='atk';if(n=='cp')sy=.78}else{an='jatk';if(n=='sw')sy=.8}i=SP[an]?mapAtk(N(an),a0):0}
 else if(f.y<GY-2){an='jump';i=Math.max(0,Math.min(N('jump')-1,Math.floor((f.vy+1600)/3200*N('jump'))))}
 else if(f.blk){ox=-10;sy=f.cr?.78:1}
 else if(f.cr)sy=.76;
 else if(Math.abs(f.vx)>30){an='run';const n=N('run'),ph=Math.floor(f.t*14)%n;i=f.vx*f.d>=0?ph:n-1-ph}
 else i=Math.floor(f.t*8)%N('idle');
 if(!SP[an]){an='idle';i=0}const A=SP[an];i=Math.min(i,A.n-1);
 x.save();x.translate(f.x,f.y);
 if(!f.ns){x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(0,air,Math.max(20,85-air*.12),Math.max(6,14-air*.02),0,0,7);x.fill()}
 x.globalAlpha=ga;
 if(f.blk&&!f.m){x.save();x.scale(f.d,1);x.strokeStyle=ra(c.a,.75);x.lineWidth=7;x.beginPath();x.arc(30,-170,140,-.9,.9);x.stroke();x.restore()}
 if(f.lev>0&&f.levT=='w'){x.translate(0,-190);x.rotate(f.lr);x.translate(0,190)}
 x.translate(ox*f.d,0);x.scale(f.d*SP.sc,SP.sc*sy);x.drawImage(A.img,i*A.cw,0,A.cw,A.ch,-A.ax,-A.ay,A.cw,A.ch);
 x.restore();f.J=[[0,-330],[0,-270],[0,-170],[25,-90],[30,0],[-25,-90],[-30,0],[40,-230],[60,-180],[-30,-230],[-40,-180]]}
// ===== رسم الشخصية بالكود (احتياطي إذا الصور ما تحملت) =====
function ninja(f){{const SP=SPV[f.el]||SPI[f.el];if(SPREADY&&SP){sprDraw(f,SP);return}}const c=CH[f.el],el=f.el,p=f.pz,air=f.m?0:Math.max(0,GY-f.y),ga=(f.hit>0&&Math.floor(f.hit*40)%2?.6:1)*(f.ga||1),vxx=f.vx||0,rim=ra(c.a,.55),bk=el==2?1.18:(el==1||el==3)?.94:el==6?.92:1;
 x.save();x.translate(f.x,f.y);x.scale(f.d*1.06,1.06);
 if(!f.ns){x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(0,air,Math.max(20,85-air*.12),Math.max(6,14-air*.02),0,0,7);x.fill()}
 x.globalAlpha=ga;if(f.lr){const pv=f.kd&&f.y<GY-2?150:35;x.translate(0,-pv);x.rotate(f.lr);x.translate(0,pv)}
 const lf=fk(0,0,p[6],p[7],85,85),lb=fk(0,0,p[8],p[9],85,85),hy=-Math.max(lf[3],lb[3]),hx=p[10],HIP=[hx,hy],tr=p[0]*R,ux=Math.sin(tr),uy=-Math.cos(tr),rx=-uy,ry=ux;
 const SH=[hx+ux*112,hy+uy*112],hr=(p[0]+p[1])*R,hd=[SH[0]+Math.sin(hr)*50,SH[1]-Math.cos(hr)*50];
 const kl=[hx+lf[0],hy+lf[1]],al=[hx+lf[2],hy+lf[3]],km=[hx+lb[0],hy+lb[1]],am=[hx+lb[2],hy+lb[3]];
 const fa=fk(SH[0]+6,SH[1]+10,p[2],p[3],66,64),ba=fk(SH[0]-6,SH[1]+10,p[4],p[5],66,64);
 const sdc=dk(c.s,.8),bt='#0b0b0f',hlF=dk(c.h,1.3),hlB=dk(c.h,.8),pt=(a,b)=>[SH[0]+rx*a-ux*b,SH[1]+ry*a-uy*b];
 f.J=[hd,SH,HIP,kl,al,km,am,[fa[0],fa[1]],[fa[2],fa[3]],[ba[0],ba[1]],[ba[2],ba[3]]];
 const fist=(hn,e2,fr)=>{const an=Math.atan2(hn[1]-e2[1],hn[0]-e2[0]),big=el==2?1.25:1,ca=Math.cos(an),sa=Math.sin(an);x.fillStyle=el==0?(fr?c.sk:dk(c.sk,.7)):el==2?(fr?'#5a5044':'#3a342c'):(fr?'#17171d':'#0f0f14');x.beginPath();x.ellipse(hn[0],hn[1],13*big,10.5*big,an,0,7);x.fill();x.fillStyle='rgba(255,255,255,.14)';for(let q=-1;q<=1;q++){x.beginPath();x.arc(hn[0]+ca*8*big-sa*q*5,hn[1]+sa*8*big+ca*q*5,2.2,0,7);x.fill()}
  if(el==5){x.strokeStyle='#0a0710';x.lineWidth=3;x.lineCap='round';for(let q=-1;q<=1;q++){x.beginPath();x.moveTo(hn[0]+ca*10-sa*q*5,hn[1]+sa*10+ca*q*5);x.lineTo(hn[0]+ca*23-sa*q*6,hn[1]+sa*23+ca*q*6);x.stroke()}}};
 const arm=(sh,e2,hn,fr)=>{const bare=el==0||el==2||el==3||el==4,cc=bare?(fr?c.sk:dk(c.sk,.72)):(fr?c.s:sdc),hl=bare?(fr?dk(c.sk,1.25):dk(c.sk,.8)):(fr?hlF:hlB);mus(sh,e2,26*bk,31*bk,20*bk,cc,fr?rim:0,hl);mus(e2,hn,20*bk,23*bk,15*bk,cc,fr?rim:0,hl);
  const m0=[e2[0]+(hn[0]-e2[0])*.3,e2[1]+(hn[1]-e2[1])*.3],m1=[hn[0]-(hn[0]-e2[0])*.1,hn[1]-(hn[1]-e2[1])*.1];mus(m0,m1,23*bk,24*bk,19*bk,fr?c.pl:dk(c.pl,.7),fr?rim:0,0);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;const dx=hn[0]-e2[0],dy=hn[1]-e2[1],l=Math.hypot(dx,dy)||1;for(let q=1;q<4;q++){const u=.3+q*.17,px=e2[0]+dx*u,py=e2[1]+dy*u;x.beginPath();x.moveTo(px-dy/l*10,py+dx/l*10);x.lineTo(px+dy/l*10,py-dx/l*10);x.stroke()}
  if(bare){x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=1.8;x.beginPath();x.moveTo(sh[0]+(e2[0]-sh[0])*.35,sh[1]+(e2[1]-sh[1])*.35);x.lineTo(sh[0]+(e2[0]-sh[0])*.8,sh[1]+(e2[1]-sh[1])*.75);x.stroke();x.beginPath();x.moveTo(e2[0]+(hn[0]-e2[0])*.1,e2[1]+(hn[1]-e2[1])*.1);x.lineTo(e2[0]+(hn[0]-e2[0])*.32,e2[1]+(hn[1]-e2[1])*.3);x.stroke();
   const bm=[sh[0]+(e2[0]-sh[0])*.9,sh[1]+(e2[1]-sh[1])*.9];x.fillStyle=fr?dk(c.pl,1.2):dk(c.pl,.8);x.beginPath();x.ellipse(bm[0],bm[1],16*bk,7,Math.atan2(e2[1]-sh[1],e2[0]-sh[0])+Math.PI/2,0,7);x.fill()}
  x.fillStyle='rgba(225,225,235,.75)';for(let q=0;q<3;q++){x.beginPath();x.arc(e2[0]+(hn[0]-e2[0])*(.45+q*.14)+3,e2[1]+(hn[1]-e2[1])*(.45+q*.14)-3,1.9,0,7);x.fill()}
  fist(hn,e2,fr)};
 const boot=(k2,a,fr)=>{const bc=fr?bt:dk(bt,.8);mus([k2[0]+(a[0]-k2[0])*.4,k2[1]+(a[1]-k2[1])*.4],[a[0],a[1]-8],28,29,22,bc,fr?rim:0,fr?'#2a2a32':0);mus([a[0]-3,a[1]-10],[a[0]+28,a[1]-3],20,19,13,bc,0,0);x.strokeStyle=ra(c.a,.45);x.lineWidth=2;x.beginPath();x.moveTo(a[0]-12,a[1]-42);x.lineTo(a[0]+10,a[1]-38);x.moveTo(a[0]-12,a[1]-30);x.lineTo(a[0]+10,a[1]-26);x.stroke()};
 const leg=(h,k2,a,fr)=>{const cc=fr?c.s:sdc,hl=fr?hlF:hlB;mus(h,k2,40*bk,47*bk,30*bk,cc,fr?rim:0,hl);mus(k2,a,30*bk,33*bk,21*bk,cc,fr?rim:0,hl);x.fillStyle=fr?c.pl:dk(c.pl,.7);x.beginPath();x.ellipse(k2[0]+4,k2[1],11,14,0,0,7);x.fill();const l1=[k2[0]+(a[0]-k2[0])*.2,k2[1]+(a[1]-k2[1])*.2],l2=[k2[0]+(a[0]-k2[0])*.85,k2[1]+(a[1]-k2[1])*.85];mus(l1,l2,26,27,22,fr?c.pl:dk(c.pl,.7),fr?rim:0,fr?dk(c.pl,1.6):0);x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=2;for(let q=1;q<4;q++){const u=.2+q*.16,px=k2[0]+(a[0]-k2[0])*u,py=k2[1]+(a[1]-k2[1])*u;x.beginPath();x.moveTo(px-12,py);x.lineTo(px+12,py);x.stroke()}x.fillStyle='rgba(225,225,235,.75)';for(let q=0;q<3;q++){x.beginPath();x.arc(k2[0]+(a[0]-k2[0])*(.28+q*.2)+8,k2[1]+(a[1]-k2[1])*(.28+q*.2),1.8,0,7);x.fill()}boot(k2,a,fr)};
 const bArm=()=>arm([SH[0]-6,SH[1]+10],[ba[0],ba[1]],[ba[2],ba[3]],0);
 if(p[4]<55)bArm();
 for(let q=0;q<2;q++){x.fillStyle=dk(c.s,.6-q*.1);x.beginPath();x.moveTo(HIP[0]-rx*16,HIP[1]-ry*16);x.quadraticCurveTo(HIP[0]-40-q*10,HIP[1]+30,HIP[0]-50-q*14-Math.abs(vxx)*.04,HIP[1]+80+q*14+Math.sin(f.t*7+q)*8);x.lineTo(HIP[0]-24-q*8,HIP[1]+78+q*10);x.quadraticCurveTo(HIP[0]-14,HIP[1]+30,HIP[0]-rx*6,HIP[1]+4);x.fill()}
 leg(HIP,km,am,0);
 const sw=27*bk,ww=17*bk,g=x.createLinearGradient(HIP[0]-rx*20,HIP[1]-ry*20,HIP[0]+rx*24,HIP[1]+ry*24);g.addColorStop(0,dk(c.s,.5));g.addColorStop(.5,c.s);g.addColorStop(1,dk(c.h,1));
 x.fillStyle=g;x.beginPath();x.moveTo(SH[0]+rx*sw,SH[1]+ry*sw);x.lineTo(SH[0]-rx*(sw-1),SH[1]-ry*(sw-1));x.lineTo(HIP[0]-rx*ww,HIP[1]-ry*ww);x.lineTo(HIP[0]+rx*(ww+3),HIP[1]+ry*(ww+3));x.closePath();x.fill();
 x.strokeStyle=rim;x.lineWidth=3;x.beginPath();x.moveTo(SH[0]-rx*(sw-1),SH[1]-ry*(sw-1));x.lineTo(HIP[0]-rx*ww,HIP[1]-ry*ww);x.stroke();
 const pc=pt(10,34);x.fillStyle=ra(c.h,.3);x.beginPath();x.ellipse(pc[0],pc[1],14*bk,9,tr,0,7);x.fill();
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=2;for(let q=0;q<3;q++){const a1=pt(-2,70+q*16),a2=pt(20*bk,68+q*16);x.beginPath();x.moveTo(a1[0],a1[1]);x.lineTo(a2[0],a2[1]);x.stroke()}
 if(el!=5){const Q=[pt(25*bk,8),pt(-23*bk,8),pt(-19*bk,62),pt(19*bk,62)];x.fillStyle=c.pl;x.strokeStyle=dk(c.pl,1.8);x.lineWidth=2;x.beginPath();Q.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();x.fill();x.stroke()}
 if(el==0||el==1||el==3||el==4||el==6){x.save();x.beginPath();[pt(25*bk,8),pt(-23*bk,8),pt(-19*bk,62),pt(19*bk,62)].forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();x.clip();x.strokeStyle='rgba(0,0,0,.32)';x.lineWidth=1.3;for(let q=-6;q<8;q++){const a1=pt(-40+q*11,0),a2=pt(40+q*11,80),b1=pt(40+q*11,0),b2=pt(-40+q*11,80);x.beginPath();x.moveTo(a1[0],a1[1]);x.lineTo(a2[0],a2[1]);x.moveTo(b1[0],b1[1]);x.lineTo(b2[0],b2[1]);x.stroke()}x.restore()}
 x.save();x.lineCap='round';
 if(el==0){x.globalCompositeOperation='lighter';x.strokeStyle=ra(c.a,.9);x.lineWidth=2.4;x.beginPath();[[0,10],[8,26],[-6,40],[10,54]].forEach((q,i)=>{const w=pt(q[0],q[1]);x[i?'lineTo':'moveTo'](w[0],w[1])});x.stroke()}
 else if(el==1){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.6;x.beginPath();[[-18,10,0,34,18,10],[-14,60,0,34,16,60]].forEach(q=>{let w=pt(q[0],q[1]);x.moveTo(w[0],w[1]);w=pt(q[2],q[3]);x.lineTo(w[0],w[1]);w=pt(q[4],q[5]);x.lineTo(w[0],w[1])});x.stroke()}
 else if(el==2){x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=2;x.beginPath();[[-20,30,22,30],[0,8,0,62],[-20,46,22,46]].forEach(q=>{let w=pt(q[0],q[1]);x.moveTo(w[0],w[1]);w=pt(q[2],q[3]);x.lineTo(w[0],w[1])});x.stroke()}
 else if(el==3){x.strokeStyle='rgba(120,200,230,.4)';x.lineWidth=1.5;for(let r=0;r<5;r++)for(let q=0;q<4;q++){const w=pt(-14+q*10+(r%2)*5,14+r*10);x.beginPath();x.arc(w[0],w[1],5,0,Math.PI);x.stroke()}}
 else if(el==4){x.globalCompositeOperation='lighter';x.strokeStyle=ra(c.a,.95);x.lineWidth=2.6;x.beginPath();[[-14,8],[0,24],[-8,26],[8,46],[0,48],[14,60]].forEach((q,i)=>{const w=pt(q[0],q[1]);x[i?'lineTo':'moveTo'](w[0],w[1])});x.stroke()}
 else if(el==6){x.strokeStyle='rgba(200,255,235,.55)';x.lineWidth=2;for(let q=0;q<3;q++){const w=pt(-14,14+q*16),w2=pt(18,18+q*16);x.beginPath();x.moveTo(w[0],w[1]);x.quadraticCurveTo(w[0]+14,w[1]-8,w2[0],w2[1]);x.stroke()}}else{x.fillStyle='#07050b';for(let q=0;q<3;q++){const a=-20+q*18,fl=Math.sin(f.t*5+q)*6;const w=[pt(a-7,6),pt(a+7,6),pt(a+5,100+q*10),pt(a-5,96+q*10)];x.beginPath();x.moveTo(w[0][0],w[0][1]);x.lineTo(w[1][0],w[1][1]);x.lineTo(w[2][0]+fl,w[2][1]);x.lineTo(w[3][0]+fl,w[3][1]);x.closePath();x.fill()}}
 x.restore();
 x.strokeStyle='#14120f';x.lineWidth=8;x.beginPath();x.moveTo(SH[0]-rx*22,SH[1]-ry*22);x.lineTo(HIP[0]+rx*18,HIP[1]+ry*18);x.stroke();
 x.strokeStyle=ra(c.a,.8);x.lineWidth=1.8;x.beginPath();x.moveTo(SH[0]-rx*22,SH[1]-ry*22);x.lineTo(HIP[0]+rx*18,HIP[1]+ry*18);x.stroke();
 {const tw=11*bk,sway=Math.sin(f.t*3+1)*3-vxx*.03,tx=HIP[0]+rx*2,ty=HIP[1]+ry*2;x.save();x.fillStyle=el==5?'#07050b':dk(c.pl,1.15);x.strokeStyle=dk(c.pl,2);x.lineWidth=2;x.beginPath();x.moveTo(tx-tw,ty);x.lineTo(tx+tw,ty);x.lineTo(tx+tw*.7+sway,ty+78);x.lineTo(tx-tw*.7+sway,ty+84);x.closePath();x.fill();x.stroke();x.clip();
  if(el!=5){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1.4;for(let q=-8;q<10;q++){x.beginPath();x.moveTo(tx-30+q*10,ty);x.lineTo(tx+10+q*10,ty+90);x.moveTo(tx+30+q*10,ty);x.lineTo(tx-10+q*10,ty+90);x.stroke()}}x.restore()}
 leg(HIP,kl,al,1);
 mus([HIP[0]-rx*18,HIP[1]-ry*18],[HIP[0]+rx*20,HIP[1]+ry*20],15,15,15,'#1a1510',rim,0);x.fillStyle='#4a4d55';x.fillRect(HIP[0]+rx*10-6,HIP[1]+ry*10-6,12,12);
 cap(SH,[SH[0]+(hd[0]-SH[0])*.75,SH[1]+(hd[1]-SH[1])*.75],20,18,el==2?dk(c.sk,.6):'#111116');
 if(p[4]>=55)bArm();
 const hdk=dk(c.s,.55),eye=(cx,cy,w,h,ir)=>{x.fillStyle='#d9d3c6';x.beginPath();x.moveTo(cx-w,cy);x.quadraticCurveTo(cx,cy-h*1.5,cx+w,cy);x.quadraticCurveTo(cx,cy+h*.9,cx-w,cy);x.fill();const ig=x.createRadialGradient(cx+1,cy,.5,cx+1,cy,ir);ig.addColorStop(0,'#000');ig.addColorStop(.35,c.a);ig.addColorStop(1,dk(c.a,.4));x.fillStyle=ig;x.beginPath();x.arc(cx+1.5,cy,ir,0,7);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(cx+.5,cy-1,.9,0,7);x.fill();x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.moveTo(cx-w,cy);x.quadraticCurveTo(cx,cy-h*1.7,cx+w,cy);x.quadraticCurveTo(cx,cy-h*.6,cx-w,cy);x.fill()};
 x.save();x.translate(hd[0],hd[1]);x.rotate(hr);
 for(let q=0;q<2;q++){x.fillStyle=q?dk(c.s,.5):dk(c.s,.7);x.beginPath();x.moveTo(-18,-16+q*6);x.quadraticCurveTo(-44,-18+q*8,-70-Math.abs(vxx)*.05,-2+q*20+Math.sin(f.t*8+q*2)*10);x.quadraticCurveTo(-44,6+q*8,-16,2+q*6);x.fill()}
 if(el==3){x.strokeStyle=c.hc;x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(-18,-22);x.bezierCurveTo(-46,-32,-62-vxx*.04,-6,-70-vxx*.05,36+Math.sin(f.t*5)*10);x.stroke()}
 if(el==5){x.fillStyle='#07050b';x.beginPath();x.moveTo(-26,-10);x.quadraticCurveTo(-60,-30,-78-Math.abs(vxx)*.03,8+Math.sin(f.t*6)*8);x.quadraticCurveTo(-36,10,-16,20);x.fill()}
 const g2=x.createRadialGradient(10,-10,4,0,0,34);g2.addColorStop(0,el==2?dk(c.sk,1.2):dk(c.s,1.3));g2.addColorStop(1,el==2?dk(c.sk,.6):hdk);x.fillStyle=g2;x.beginPath();x.ellipse(0,0,27,31,0,0,7);x.fill();
 x.save();x.beginPath();x.ellipse(0,0,26.5,30.5,0,0,7);x.clip();
 const sg=x.createLinearGradient(0,-18,0,2);sg.addColorStop(0,dk(c.sk,.55));sg.addColorStop(1,c.sk);x.fillStyle=el==5?dk(c.sk,.4):sg;x.fillRect(2,-18,34,18);
 x.fillStyle='rgba(0,0,0,.28)';x.fillRect(2,-18,34,4);x.fillStyle='rgba(0,0,0,.14)';x.beginPath();x.ellipse(18,-1,14,5,0,0,7);x.fill();
 const mk2=el==0?'#1a1210':el==1?'#9ab6c8':el==2?'#5a5044':el==3?'#0e2230':el==4?'#101014':el==6?'#cfe9e0':'#06040a';x.fillStyle=mk2;x.fillRect(-30,2,60,40);if(el!=2)x.fillRect(-30,-32,20,70);
 if(el==0){x.strokeStyle=ra(c.a,.85);x.lineWidth=2;x.beginPath();for(let q=0;q<5;q++){x.lineTo(2+q*6,10+(q%2)*5)}x.stroke()}
 else if(el==1){x.strokeStyle='rgba(30,60,80,.5)';x.lineWidth=2;for(let q=0;q<3;q++){x.beginPath();x.moveTo(8,8+q*5);x.lineTo(24,8+q*5);x.stroke()}}
 else if(el==2){x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=2;x.beginPath();x.moveTo(6,4);x.lineTo(14,16);x.lineTo(10,26);x.stroke()}
 else if(el==3){x.strokeStyle='rgba(90,200,255,.6)';x.lineWidth=2;for(let q=0;q<3;q++){x.beginPath();x.moveTo(8+q*5,6);x.lineTo(12+q*5,16);x.stroke()}}
 else if(el==4){x.fillStyle=c.a;x.fillRect(2,6,32,3)}else if(el==6){x.strokeStyle='rgba(120,160,150,.6)';x.lineWidth=1.5;for(let q=0;q<4;q++){x.beginPath();x.moveTo(6+q*7,4);x.lineTo(8+q*7,18);x.stroke()}}
 x.restore();
 x.strokeStyle=dk(c.hc,.8);x.lineWidth=4.5;x.lineCap='round';x.beginPath();x.moveTo(5,-18);x.lineTo(20,-13.5);x.stroke();x.beginPath();x.moveTo(22,-15);x.lineTo(31,-11.5);x.stroke();
 x.strokeStyle='rgba(0,0,0,.16)';x.lineWidth=1.5;x.beginPath();x.moveTo(8,-24);x.quadraticCurveTo(18,-27,28,-23);x.stroke();
 eye(14,-8.5,7,3.4,3.2);eye(28,-8.5,5,2.6,2.4);
 x.strokeStyle=dk(c.sk,.55);x.lineWidth=2;x.beginPath();x.moveTo(24,-5);x.lineTo(27,3);x.stroke();
 x.globalCompositeOperation='lighter';x.fillStyle=ra(c.a,.42);x.beginPath();x.arc(14,-8.5,8,0,7);x.arc(28,-8.5,6,0,7);x.fill();x.globalCompositeOperation='source-over';
 if(el==0){x.fillStyle=hdk;x.beginPath();x.moveTo(-26,-12);x.lineTo(-22,-34);x.lineTo(-12,-26);x.lineTo(-6,-38);x.lineTo(2,-28);x.lineTo(10,-34);x.lineTo(16,-22);x.lineTo(24,-14);x.closePath();x.fill();x.fillStyle='#3a2018';x.beginPath();x.moveTo(-14,-30);x.lineTo(-22,-52);x.lineTo(-6,-34);x.moveTo(4,-32);x.lineTo(2,-54);x.lineTo(14,-28);x.fill();x.strokeStyle='#7a2a1a';x.lineWidth=2.4;x.beginPath();x.moveTo(8,-24);x.lineTo(15,-4);x.stroke()}
 else if(el==1){x.strokeStyle=c.hc;x.lineWidth=2.5;for(let q=0;q<6;q++){x.beginPath();x.moveTo(-14,-24+q*3);x.quadraticCurveTo(-40,-26+q*6,-62-vxx*.04,-10+q*8+Math.sin(f.t*6+q)*8);x.stroke()}x.fillStyle='rgba(235,248,255,.5)';x.beginPath();x.moveTo(-6,-26);x.lineTo(-4,-46);x.lineTo(2,-27);x.moveTo(6,-27);x.lineTo(10,-42);x.lineTo(14,-24);x.fill();if(Math.sin(f.t*2)>-.3){x.fillStyle='rgba(235,248,255,.22)';x.beginPath();x.ellipse(36+((f.t*14)%24),8-((f.t*14)%24)*.3,6,3,0,0,7);x.fill()}}
 else if(el==2){x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=5;x.beginPath();x.moveTo(4,-18);x.lineTo(32,-14);x.stroke();x.strokeStyle=ra(c.a,.8);x.lineWidth=2.5;x.beginPath();x.moveTo(-8,-26);x.lineTo(2,-34);x.moveTo(6,-30);x.lineTo(16,-22);x.stroke()}
 else if(el==4){x.fillStyle=c.hc;x.beginPath();x.moveTo(-24,-18);x.lineTo(-34,-44);x.lineTo(-14,-28);x.lineTo(-10,-56);x.lineTo(4,-30);x.lineTo(14,-54);x.lineTo(20,-24);x.lineTo(32,-38);x.lineTo(26,-12);x.closePath();x.fill()}
 else if(el==6){x.strokeStyle=c.hc;x.lineWidth=3;x.lineCap='round';for(let q=0;q<9;q++){x.beginPath();x.moveTo(-10+q*2,-26+q);x.bezierCurveTo(-40,-30+q*4,-70-vxx*.06,-10+q*8+Math.sin(f.t*7+q)*10,-100-vxx*.08-q*3,10+q*10+Math.sin(f.t*5+q)*12);x.stroke()}x.fillStyle=ra(c.a,.8);x.fillRect(-27,-20,54,5)}else if(el==5){x.fillStyle='#07050b';x.beginPath();x.moveTo(-30,-4);x.quadraticCurveTo(-34,-44,0,-50);x.quadraticCurveTo(34,-44,30,-22);x.lineTo(34,-16);x.quadraticCurveTo(10,-24,-4,-14);x.lineTo(-30,10);x.closePath();x.fill();x.strokeStyle=ra(c.a,.4);x.lineWidth=2;x.beginPath();x.moveTo(30,-22);x.quadraticCurveTo(10,-24,-4,-14);x.stroke();x.globalCompositeOperation='lighter';x.fillStyle=ra(c.a,.9);x.beginPath();x.ellipse(15,-9,6,2.5,0,0,7);x.ellipse(28,-9,4.5,2,0,0,7);x.fill();x.globalCompositeOperation='source-over'}
 x.restore();
 arm([SH[0]+6,SH[1]+10],[fa[0],fa[1]],[fa[2],fa[3]],1);
 const px=SH[0]+5,py=SH[1]+3,pg=x.createLinearGradient(px-20,py-18,px+20,py+18);pg.addColorStop(0,dk(c.pl,1.8));pg.addColorStop(1,dk(c.s,.5));x.fillStyle=pg;x.strokeStyle=rim;x.lineWidth=2;
 x.beginPath();x.ellipse(px,py,(el==2?27:21),(el==2?21:17),tr,0,7);x.fill();x.stroke();
 if(el==0){x.fillStyle=dk(c.pl,1.6);for(let q=-1;q<=1;q++){x.beginPath();x.moveTo(px+q*10-5,py-12);x.lineTo(px+q*12,py-34-Math.abs(q)*-6);x.lineTo(px+q*10+5,py-12);x.fill()}}
 else if(el==1){x.fillStyle='rgba(220,245,255,.8)';for(let q=-1;q<=1;q++){x.beginPath();x.moveTo(px+q*9-4,py-12);x.lineTo(px+q*11,py-32-(q==0?10:0));x.lineTo(px+q*9+4,py-12);x.fill()}}
 else if(el==4){x.strokeStyle='#bbb';x.lineWidth=3;x.beginPath();x.moveTo(px,py-14);x.lineTo(px+2,py-42);x.stroke();x.fillStyle=ra(c.a,.9);x.beginPath();x.arc(px+2,py-44,3.5,0,7);x.fill()}
 else if(el==5){x.fillStyle='#07050b';for(let q=0;q<2;q++){x.beginPath();x.moveTo(px-8+q*14,py+8);x.lineTo(px-10+q*14+Math.sin(f.t*6+q)*4,py+44);x.lineTo(px+2+q*14,py+10);x.fill()}}
 else if(el==3){x.fillStyle=ra(c.a,.5);x.beginPath();x.moveTo(px-6,py-10);x.quadraticCurveTo(px+4,py-36,px+16,py-12);x.fill()}
 if(f.atk){const m=M[f.atk.n];if(m.a&&f.atk.t>m.a[0]-.03&&f.atk.t<m.a[1]+.06){const kick=/k$|^sw$|dash/.test(f.atk.n),tip=kick?al:[fa[2],fa[3]],org=kick?HIP:SH;x.globalCompositeOperation='lighter';x.strokeStyle=c.a;x.globalAlpha=.3;x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(org[0],org[1]);x.quadraticCurveTo((org[0]+tip[0])/2-20,(org[1]+tip[1])/2-40,tip[0],tip[1]);x.stroke()}}
 x.restore()}
function fk(ox,oy,a,b,l1,l2){const A=a*R,B=(a+b)*R,x1=ox+Math.sin(A)*l1,y1=oy+Math.cos(A)*l1;return[x1,y1,x1+Math.sin(B)*l2,y1+Math.cos(B)*l2]}
function cap(a,b,w0,w1,c){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;x.fillStyle=c;x.beginPath();x.moveTo(a[0]+nx*w0/2,a[1]+ny*w0/2);x.lineTo(b[0]+nx*w1/2,b[1]+ny*w1/2);x.lineTo(b[0]-nx*w1/2,b[1]-ny*w1/2);x.lineTo(a[0]-nx*w0/2,a[1]-ny*w0/2);x.fill();x.beginPath();x.arc(b[0],b[1],w1/2,0,7);x.fill()}
function limb(a,b,w0,w1,c,hl,rm){cap(a,b,w0,w1,c);const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;if(nx>0){nx=-nx;ny=-ny}
 x.lineCap='round';if(hl){x.strokeStyle=hl;x.lineWidth=Math.max(2,w0*.28);x.beginPath();x.moveTo(a[0]+nx*w0*.22,a[1]+ny*w0*.22);x.lineTo(b[0]+nx*w1*.22,b[1]+ny*w1*.22);x.stroke()}
 if(rm){x.strokeStyle=rm;x.lineWidth=Math.max(1.5,w0*.1);x.beginPath();x.moveTo(a[0]+nx*w0*.46,a[1]+ny*w0*.46);x.lineTo(b[0]+nx*w1*.46,b[1]+ny*w1*.46);x.stroke()}}
const DEC={};function dec(id){if(DEC[id])return DEC[id];sd=id*977+13;const d={a:[],b:[]},k=AR[id].k;
 if(k=='bamboo'){for(let i=0;i<26;i++)d.a.push({x:rn()*W,w:14+rn()*16,h:600+rn()*500});for(let i=0;i<14;i++)d.b.push({x:rn()*W,w:26+rn()*20})}
 else if(k=='city'){let px=-40;while(px<W){const w=90+rn()*140,h=200+rn()*420;d.a.push({x:px,w,h,l:Array.from({length:14},()=>rn()<.35)});px+=w+rn()*20}}
 else if(k=='ice'){for(let i=0;i<22;i++)d.a.push({x:rn()*W,w:40+rn()*90,h:80+rn()*260});for(let i=0;i<10;i++)d.b.push({x:rn()*W,w:60+rn()*80,h:150+rn()*260})}
 else if(k=='void'){for(let i=0;i<14;i++)d.a.push({x:rn()*W,y:100+rn()*500,r:20+rn()*70})}
 else if(k=='temple'){for(let i=0;i<6;i++)d.a.push({x:rn()*W,y:60+rn()*200,w:140+rn()*160});for(let i=0;i<5;i++)d.b.push({x:100+i*400+rn()*200,h:260+rn()*120})}
 else if(k=='desert'){for(let i=0;i<5;i++)d.a.push({x:rn()*W,y:60+rn()*160,w:120+rn()*140})}
 else if(k=='beach'){for(let i=0;i<4;i++)d.a.push({x:80+i*520+rn()*120,h:300+rn()*120});for(let i=0;i<5;i++)d.b.push({x:rn()*W,y:60+rn()*180,w:120+rn()*150})}
 else if(k=='snow'){for(let i=0;i<18;i++)d.a.push({x:rn()*W,h:140+rn()*220,w:40+rn()*40});for(let i=0;i<5;i++)d.b.push({x:rn()*W,y:60+rn()*160,w:120+rn()*140})}
 return DEC[id]=d}
function initAmb(){amb=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,v:.3+Math.random()*.7,ph:Math.random()*6.28}))}
function ambStep(dt){const k=AR[arn].k;for(const a of amb){if(k=='bamboo'||k=='temple'){a.y+=a.v*60*dt;a.x+=Math.sin(GT*2+a.ph)*50*dt+30*dt}else if(k=='desert'){a.x+=a.v*200*dt;a.y+=Math.sin(GT*3+a.ph)*10*dt}else if(k=='snow'||k=='beach'){a.y+=a.v*(k=='snow'?80:30)*dt;a.x+=Math.sin(GT+a.ph)*20*dt}else if(k=='volcano'){a.y-=a.v*120*dt;a.x+=Math.sin(GT*3+a.ph)*40*dt}else if(k=='ice'){a.y+=a.v*70*dt;a.x+=Math.sin(GT+a.ph)*20*dt}else if(k=='city'){a.y+=900*dt;a.x-=200*dt}else{a.y-=a.v*40*dt;a.x+=Math.sin(GT+a.ph)*30*dt}
 if(a.y>H+20){a.y=-20;a.x=Math.random()*W}if(a.y<-20)a.y=H+20;if(a.x>W+20)a.x=-20;if(a.x<-20)a.x=W+20}
 if(AR[arn].k=='city'&&Math.random()<dt*.15)flash=1}
// ===== رسم الحلبات =====
function arena(id,pv){const a=AR[id],d=dec(id),k=a.k;
 let g=x.createLinearGradient(0,0,0,GY);g.addColorStop(0,a.sk[0]);g.addColorStop(.6,a.sk[1]);g.addColorStop(1,a.sk[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle=a.o;x.globalAlpha=.85;x.beginPath();x.arc(1400,250,k=='volcano'?150:85,0,7);x.fill();x.globalAlpha=1;
 if(k=='bamboo'){x.fillStyle='rgba(15,50,40,.45)';for(const b of d.b)x.fillRect(b.x,0,b.w,GY);
  for(const b of d.a){const gg=x.createLinearGradient(b.x,0,b.x+b.w,0);gg.addColorStop(0,'#0a1a12');gg.addColorStop(.5,'#2a4e34');gg.addColorStop(1,'#07120c');x.fillStyle=gg;x.fillRect(b.x,GY-b.h,b.w,b.h);x.fillStyle='rgba(0,0,0,.35)';for(let y=GY-b.h+60;y<GY;y+=150)x.fillRect(b.x-2,y,b.w+4,6)}}
 else if(k=='volcano'){x.fillStyle='#1c0905';x.beginPath();x.moveTo(0,GY);x.lineTo(300,620);x.lineTo(700,700);x.lineTo(1150,330);x.lineTo(1250,350);x.lineTo(1700,650);x.lineTo(W,600);x.lineTo(W,GY);x.fill();
  g=x.createRadialGradient(1200,340,10,1200,340,260);g.addColorStop(0,'rgba(255,140,40,.9)');g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.fillRect(900,60,600,500);
  x.fillStyle='#0d0402';for(let i=0;i<3;i++){const w=300-i*70,y=GY-80-i*110;x.fillRect(420-w/2+40,y,w-80,110);x.beginPath();x.moveTo(420-w/2-20,y);x.lineTo(420,y-60);x.lineTo(420+w/2+20,y);x.closePath();x.fill()}
  x.fillStyle='rgba(255,90,20,'+(.5+.2*Math.sin(GT*4))+')';x.fillRect(0,GY-8,W,8)}
 else if(k=='ice'){x.fillStyle='rgba(190,230,250,.5)';for(const b of d.b){x.beginPath();x.moveTo(b.x-b.w/2,GY);x.lineTo(b.x,GY-b.h);x.lineTo(b.x+b.w/2,GY);x.fill()}
  x.fillStyle='rgba(220,245,255,.65)';for(const b of d.a){x.beginPath();x.moveTo(b.x-b.w/2,0);x.lineTo(b.x,b.h);x.lineTo(b.x+b.w/2,0);x.fill()}}
 else if(k=='city'){for(const b of d.a){x.fillStyle='#0d101a';x.fillRect(b.x,GY-b.h,b.w,b.h);x.fillStyle='rgba(255,210,120,.7)';b.l.forEach((o,i)=>{if(o)x.fillRect(b.x+10+(i%4)*(b.w-20)/4,GY-b.h+20+Math.floor(i/4)*40,12,18)})}}
 else if(k=='temple'){x.fillStyle='rgba(255,255,255,.85)';for(const c of d.a){x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.22,0,0,7);x.ellipse(c.x+c.w*.4,c.y-14,c.w*.6,c.w*.2,0,0,7);x.fill()}
  x.fillStyle='#7a9fc0';x.beginPath();x.moveTo(0,GY);x.lineTo(260,560);x.lineTo(560,660);x.lineTo(900,480);x.lineTo(1300,640);x.lineTo(1650,520);x.lineTo(W,620);x.lineTo(W,GY);x.fill();
  for(let i=0;i<3;i++){const w=250-i*60,y=GY-70-i*105;x.fillStyle='#8c2a22';x.fillRect(960-w/2+30,y,w-60,105);x.fillStyle='#2a1a14';x.beginPath();x.moveTo(960-w/2-26,y);x.lineTo(960,y-48);x.lineTo(960+w/2+26,y);x.closePath();x.fill()}
  for(const tr of d.b){x.fillStyle='#4a3022';x.fillRect(tr.x-14,GY-tr.h,28,tr.h);x.fillStyle='rgba(255,170,195,.9)';for(let j=0;j<9;j++){x.beginPath();x.arc(tr.x+Math.sin(j*2.1)*70,GY-tr.h-10+Math.cos(j*1.7)*50,52,0,7);x.fill()}}}
 else if(k=='desert'){x.fillStyle='rgba(255,255,255,.7)';for(const c of d.a){x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.14,0,0,7);x.fill()}
  for(let L=0;L<3;L++){x.fillStyle=['#d9b878','#cfa866','#bf9858'][L];x.beginPath();x.moveTo(0,GY);for(let q=0;q<=20;q++)x.lineTo(q*W/20,GY-120-L*70+Math.sin(q*.7+L*2)*(50+L*20));x.lineTo(W,GY);x.fill()}
  x.fillStyle='#b89560';x.beginPath();x.moveTo(1450,GY-190);x.lineTo(1650,GY-440);x.lineTo(1850,GY-190);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.moveTo(1650,GY-440);x.lineTo(1850,GY-190);x.lineTo(1650,GY-190);x.fill()}
 else if(k=='beach'){x.fillStyle='rgba(255,255,255,.85)';for(const c of d.b){x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.2,0,0,7);x.fill()}
  g=x.createLinearGradient(0,GY-260,0,GY-150);g.addColorStop(0,'#2a8ad0');g.addColorStop(1,'#46b8e8');x.fillStyle=g;x.fillRect(0,GY-260,W,130);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;for(let i=0;i<14;i++){const yy=GY-250+i*8,xx=(i*337+GT*30)%W;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+60,yy);x.stroke()}
  x.fillStyle='rgba(255,255,255,.7)';x.fillRect(0,GY-150,W,6);
  for(const p of d.a){x.strokeStyle='#4a3a28';x.lineWidth=18;x.beginPath();x.moveTo(p.x,GY);x.quadraticCurveTo(p.x+30,GY-p.h*.6,p.x+10,GY-p.h);x.stroke();x.fillStyle='#2f8a3a';for(let j=0;j<6;j++){x.beginPath();x.ellipse(p.x+10+Math.cos(j*1.05)*60,GY-p.h+Math.sin(j*1.05)*18,70,12,j*1.05,0,7);x.fill()}}}
 else if(k=='snow'){x.fillStyle='rgba(255,255,255,.8)';for(const c of d.b){x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.18,0,0,7);x.fill()}
  x.fillStyle='#c9dcee';x.beginPath();x.moveTo(0,GY);x.lineTo(200,520);x.lineTo(420,640);x.lineTo(760,330);x.lineTo(1060,610);x.lineTo(1380,420);x.lineTo(1700,600);x.lineTo(W,500);x.lineTo(W,GY);x.fill();
  x.fillStyle='#f6fbff';x.beginPath();x.moveTo(640,430);x.lineTo(760,330);x.lineTo(880,470);x.lineTo(780,440);x.fill();x.beginPath();x.moveTo(1290,480);x.lineTo(1380,420);x.lineTo(1480,520);x.lineTo(1390,500);x.fill();
  for(const tr of d.a){x.fillStyle='#173a2a';x.beginPath();x.moveTo(tr.x-tr.w,GY);x.lineTo(tr.x,GY-tr.h);x.lineTo(tr.x+tr.w,GY);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.moveTo(tr.x-tr.w*.6,GY-tr.h*.45);x.lineTo(tr.x,GY-tr.h);x.lineTo(tr.x+tr.w*.6,GY-tr.h*.45);x.fill()}}
 else{x.strokeStyle='rgba(180,90,255,.5)';x.lineWidth=10;x.beginPath();x.arc(1000,380,260,0,7);x.stroke();for(const o of d.a){x.fillStyle='rgba(120,60,200,.35)';x.beginPath();x.ellipse(o.x,o.y+Math.sin(GT+o.x)*10,o.r*1.6,o.r*.6,0,0,7);x.fill()}}
 g=x.createLinearGradient(0,GY-320,0,GY+10);g.addColorStop(0,'rgba(120,140,150,0)');g.addColorStop(1,a.day?'rgba(255,255,255,.2)':'rgba(120,140,150,.2)');x.fillStyle=g;x.fillRect(0,GY-320,W,330);
 if(!pv){x.fillStyle=k=='ice'?'#fff':k=='volcano'?'#ff8a30':k=='void'?'#c68bff':k=='city'?'#9ab':k=='temple'?'#ffb7c8':k=='desert'?'#f0dca8':k=='beach'||k=='snow'?'#fff':'#c8f0a0';x.globalAlpha=.7;for(const o of amb){if(k=='city'){x.strokeStyle='rgba(180,200,255,.4)';x.lineWidth=2;x.beginPath();x.moveTo(o.x,o.y);x.lineTo(o.x+8,o.y-28);x.stroke()}else x.fillRect(o.x,o.y,3+o.v*4,3+o.v*4)}x.globalAlpha=1}
 g=x.createLinearGradient(0,GY,0,H);g.addColorStop(0,a.fl[0]);g.addColorStop(1,a.fl[1]);x.fillStyle=g;x.fillRect(0,GY,W,H-GY);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,GY,W,3);
 if(!pv&&flash>.02){x.fillStyle='rgba(220,230,255,'+flash*.6+')';x.fillRect(0,0,W,H)}}
function zoneDraw(z){const e=z.el,q=cl(z.t/.4,0,1),h=q*(z.t>.4?Math.max(0,1-(z.t-.4)*2.5):1)*260,c=CH[e],A=z.x,G=GY;if(z.t<0||h<=0)return;x.save();
 if(e==0){x.globalCompositeOperation='lighter';flame(A,G,h*1.3,46,'rgba(255,100,20,.8)','rgba(255,230,120,.9)')}
 else if(e==1||e==2){x.fillStyle=e==1?'rgba(190,235,255,.85)':'#6a4a2a';x.strokeStyle=e==1?'#fff':'#d8b27a';x.lineWidth=4;x.beginPath();x.moveTo(A-34,G);x.lineTo(A,G-h*1.2);x.lineTo(A+34,G);x.closePath();x.fill();x.stroke()}
 else if(e==3){x.fillStyle='rgba(80,160,255,.65)';x.fillRect(A-30,G-h*1.2,60,h*1.2);x.fillStyle='rgba(220,250,255,.8)';x.beginPath();x.ellipse(A,G-h*1.2,38,14,0,0,7);x.fill()}
 else if(e==4){bolt(A,0,A,G,12,2)}
 else if(e==6){x.strokeStyle='rgba(200,255,235,.7)';x.lineWidth=5;for(let j=0;j<7;j++){x.beginPath();x.ellipse(A+Math.sin(GT*8+j)*8,G-j*h*.18,22+j*7,8,0,0,7);x.stroke()}}
 else{x.fillStyle='#1a0a2a';x.strokeStyle='#a14bff';x.lineWidth=4;x.beginPath();x.moveTo(A-30,G);x.quadraticCurveTo(A-10,G-h,A+Math.sin(GT*10)*20,G-h*1.2);x.quadraticCurveTo(A+10,G-h*.5,A+30,G);x.closePath();x.fill();x.stroke()}
 x.restore()}
function applyFx(o,s,fx,dm){if(!fx)return;const st=o.st,e=CH[s.el];
 if(fx=='burn'){st.burn=3;nz(.5,2500,900,.2,.2)}
 else if(fx=='freeze'){st.freeze=1.3;o.stun=Math.max(o.stun,1.3);o.vx=0;o.kd=0;tone(2600,1800,.5,'sine',.18,.7)}
 else if(fx=='shock'){st.shock=.9;o.stun=Math.max(o.stun,.9);nz(.3,6000,800,.4,.2)}
 else if(fx=='root'){st.root=2;st.rootEl=s.el;tone(60,40,.5,'sine',.5,.3)}
 else if(fx=='slow'){st.slow=3}
 else if(fx=='quake'){o.stun=Math.max(o.stun,.8);shake=Math.max(shake,16)}
 else if(fx=='lift'){o.lev=1.5;o.levT='w';o.vy=0;o.stun=Math.max(o.stun,1.7);o.kd=0;nz(1,300,2000,.35,.5)}
 else if(fx=='bubble'){o.lev=1.3;o.levT='b';o.vy=0;o.stun=Math.max(o.stun,1.5);o.kd=0;nz(.9,300,1800,.25,.5)}
 else if(fx=='blind'){st.blind=2.5;st.root=Math.max(st.root,2);st.rootEl=5;tone(60,160,1,'sawtooth',.2,.8)}
 else if(fx=='choke'){st.choke=2.2;o.stun=Math.max(o.stun,2.2);o.vx=0;o.kd=0;nz(1.2,300,100,.3,.4,0,.8,'lowpass')}
 else if(fx=='drain'){s.hp=Math.min(100,s.hp+dm*.5);for(let i=0;i<10;i++)part.push({x:o.x,y:o.y-180,vx:(s.x-o.x)*1.6+(Math.random()-.5)*100,vy:-80+Math.random()*60,l:.5,c:e.a,s:7,g:0});voice(5,'atk')}
 else if(fx=='fear'){st.fear=2.5;tone(70,200,.8,'sawtooth',.18,.7)}}
function statusFx(f){const st=f.st;if(!st)return;const A=f.x,G=f.y;x.save();
 if(st.freeze>0){x.globalAlpha=Math.min(.55,st.freeze);x.fillStyle='#bfefff';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();[[-75,0],[-90,-150],[-55,-300],[10,-350],[75,-300],[92,-140],[70,0]].forEach((p,i)=>x[i?'lineTo':'moveTo'](A+p[0],G+p[1]));x.closePath();x.fill();x.stroke();x.globalAlpha=1}
 x.globalCompositeOperation='lighter';
 if(st.burn>0){for(let j=0;j<5;j++)flame(A+(j-2)*22+Math.sin(GT*18+j)*6,G-30-(j%3)*60,70+Math.sin(GT*22+j*2)*25,16,'rgba(255,100,20,.45)','rgba(255,220,100,.55)');if(Math.random()<.5)part.push({x:A+(Math.random()-.5)*60,y:G-60-Math.random()*240,vx:(Math.random()-.5)*60,vy:-120,l:.5,c:Math.random()<.5?'#ff6a1a':'#ffd24a',s:6,g:-200})}
 if(st.shock>0){x.strokeStyle='#fff8c0';x.lineWidth=3;for(let j=0;j<4;j++){x.beginPath();let px=A+(Math.random()-.5)*60,py=G-340+Math.random()*340;x.moveTo(px,py);for(let q=0;q<5;q++){px+=(Math.random()-.5)*50;py+=30+Math.random()*30;x.lineTo(px,py)}x.stroke()}}
 if(st.fear>0){x.fillStyle='rgba(150,60,255,.22)';x.beginPath();x.ellipse(A,G-170,90+Math.sin(GT*8)*8,200,0,0,7);x.fill()}
 if(f.lev>0&&f.levT=='b'){const g=x.createRadialGradient(A-30,G-230,10,A,G-170,230);g.addColorStop(0,'rgba(200,240,255,.45)');g.addColorStop(1,'rgba(40,120,255,.3)');x.fillStyle=g;x.beginPath();x.ellipse(A,G-170,130,225,0,0,7);x.fill();x.strokeStyle='rgba(220,250,255,.8)';x.lineWidth=4;x.stroke()}
 else if(f.lev>0){x.strokeStyle='rgba(200,255,235,.6)';x.lineWidth=6;for(let j=0;j<5;j++){x.beginPath();x.ellipse(A+Math.sin(GT*9+j)*8,G-40-j*70,60+j*10+Math.sin(GT*10+j)*6,16,0,0,7);x.stroke()}}
 if(st.choke>0){x.fillStyle='rgba(190,160,110,.35)';for(let j=0;j<3;j++){x.beginPath();x.ellipse(A+8,G-280+j*5,40+j*8+Math.sin(GT*12+j)*5,10,0,0,7);x.fill()}}
 if(st.slow>0&&Math.random()<.4)part.push({x:A+(Math.random()-.5)*60,y:G-250,vx:0,vy:100,l:.5,c:'#59c8ff',s:5,g:600});
 x.restore();
 if(st.root>0||st.choke>0){x.save();const sh=st.rootEl==5;if(st.choke>0&&!(st.root>0)){x.fillStyle='#4a4036';x.strokeStyle='#8a7a66';x.lineWidth=3;for(let q=-1;q<=1;q++){x.beginPath();x.moveTo(A-30,G-250+q*10);x.lineTo(A+20+q*6,G-300+q*14);x.lineTo(A+34,G-286+q*14);x.lineTo(A-10,G-228+q*10);x.closePath();x.fill();x.stroke()}}if(st.root>0)for(const sg of[-1,1]){if(sh)claw(A+sg*42,G-4,.9,sg*.35);else{x.fillStyle='#4a4036';x.strokeStyle='#8a7a66';x.lineWidth=3;x.beginPath();x.moveTo(A+sg*20,G);x.lineTo(A+sg*30,G-50);x.lineTo(A+sg*52,G-34);x.lineTo(A+sg*62,G);x.closePath();x.fill();x.stroke()}}x.restore()}}
function fearFx(){if(P&&P.st.blind>0&&mode!='sel'){const a=Math.min(1,P.st.blind),g=x.createRadialGradient(P.x,P.y-170,60,P.x,P.y-170,320);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(.97*a)+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(!P||P.st.fear<=0||mode=='sel')return;const a=Math.min(.6,P.st.fear*.4)*(.7+.3*Math.sin(GT*9));const g=x.createRadialGradient(960,540,200,960,540,1000);g.addColorStop(0,'rgba(30,0,50,0)');g.addColorStop(1,'rgba(40,0,70,'+a+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
function projDraw(p){const e=p.e,c=CH[p.el],d=p.vx>0?1:-1;x.save();x.translate(p.x,p.y);x.scale(d,1);x.globalCompositeOperation='lighter';
 const g=x.createRadialGradient(0,0,2,0,0,e.r*2);g.addColorStop(0,'#fff');g.addColorStop(.35,c.a);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,e.r*2,0,7);x.fill();
 if(p.el==0){x.save();x.rotate(-Math.PI/2);flame(0,e.r*.6,150,e.r*1.1,'rgba(255,90,20,.7)','rgba(255,220,120,.9)');x.restore()}
 else if(p.el==1){x.fillStyle='#eafcff';for(let i=0;i<3;i++){x.save();x.rotate(GT*8+i*2.1);x.beginPath();x.moveTo(0,-e.r*1.2);x.lineTo(e.r*.4,0);x.lineTo(0,e.r*1.2);x.lineTo(-e.r*.4,0);x.fill();x.restore()}}
 else if(p.el==2){x.globalCompositeOperation='source-over';x.rotate(GT*5);x.fillStyle='#5a4a3a';x.strokeStyle='#a89070';x.lineWidth=4;x.beginPath();for(let i=0;i<8;i++){const an=i*.785,rr=e.r*(i%2?.8:1.1);x.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}x.closePath();x.fill();x.stroke()}
 else if(p.el==3){x.strokeStyle='rgba(140,220,255,.9)';x.lineWidth=e.r*.7;x.lineCap='round';x.beginPath();x.arc(-e.r*.6,0,e.r*1.5,-1.2,1.2);x.stroke();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4;x.beginPath();x.arc(-e.r*.6,0,e.r*1.5,-1.1,1.1);x.stroke()}
 else if(p.el==4){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(-60,0);for(let i=1;i<=8;i++)x.lineTo(-60+i*14,(Math.random()-.5)*40);x.stroke()}
 else if(p.el==6){x.strokeStyle='rgba(200,255,235,.9)';x.lineWidth=6;x.lineCap='round';x.rotate(GT*10);x.beginPath();x.arc(0,0,e.r*1.3,0,2.2);x.stroke();x.beginPath();x.arc(0,0,e.r*1.3,Math.PI,Math.PI+2.2);x.stroke()}
 else{x.globalCompositeOperation='source-over';x.fillStyle='#0a0510';x.beginPath();x.arc(0,0,e.r,0,7);x.fill();x.globalCompositeOperation='lighter';x.fillStyle='rgba(190,90,255,.9)';x.beginPath();x.arc(8,-6,5,0,7);x.arc(20,-6,4,0,7);x.fill();x.fillStyle='rgba(120,40,200,.4)';x.beginPath();x.moveTo(-e.r,0);x.quadraticCurveTo(-e.r*2,-20,-e.r*3.2,8+Math.sin(GT*12)*8);x.quadraticCurveTo(-e.r*2,20,-e.r,e.r*.5);x.fill()}
 x.restore()}
function txt(t,px,py,sz,c,al){x.font='bold '+sz+'px '+FONT;x.textAlign=al||'center';x.fillStyle=c;x.fillText(t,px,py)}
function bar(px,w,f,right,name,wn){x.fillStyle='#0009';x.fillRect(px-5,54,w+10,58);const hw=f.hp/100*w,c=CH[f.el];
 let g=x.createLinearGradient(0,60,0,106);g.addColorStop(0,c.a);g.addColorStop(1,c.h);x.fillStyle=g;right?x.fillRect(px+w-hw,60,hw,46):x.fillRect(px,60,hw,46);
 for(let i=0;i<4;i++){const cdv=f.cd['sp'+(i+1)],bw=w/4-6;x.fillStyle='#fff3';x.fillRect(px+i*(w/4),118,bw,7);x.fillStyle=cdv>0?c.s:c.a;const u=cdv>0?1-cdv/(M['sp'+(i+1)].cd):1;x.fillRect(px+i*(w/4),118,bw*u,7)}
 txt(name+' — '+c.n,right?px+w:px,162,34,'#fff',right?'right':'left');
 for(let i=0;i<2;i++){x.fillStyle=i<wn?'#ffd24a':'#fff3';x.beginPath();x.arc(right?px+30+i*40:px+w-30-i*40,200,12,0,7);x.fill()}
 if(f.cmb>1&&f.cmbT>0)txt(f.cmb+' ضربات متتالية!',right?px+w-100:px+100,290,46,'#ffd24a')}
function hud(){bar(80,740,P,0,'أنت',wins[0]);bar(1100,740,C,1,'الكمبيوتر',wins[1]);txt(Math.max(0,Math.ceil(timer)),960,110,78,'#fff')}
const LAY=[{n:7,c:i=>({x:54+i*262,y:300,w:240,h:470})},{n:9,c:i=>({x:62+(i%5)*368+(i>=5?184:0),y:i<5?280:555,w:340,h:265})},{n:4,c:i=>({x:155+i*430,y:360,w:400,h:300})}];
const MP=CH.map((c,i)=>({el:i,x:0,y:0,d:1,m:1,pz:ID.slice(),hit:0,t:i,vx:0,lr:0}));
// ===== القوائم =====
function drawMenu(){arena(mi[1],0);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);
 txt('ساحة النينجا',960,150,100,'#fff');txt(['اختر مقاتلك','اختر الحلبة','اختر الصعوبة'][stage],960,230,48,'#cbb8ff');
 const L=LAY[stage];for(let i=0;i<L.n;i++){const c=L.c(i),on=i==mi[stage];x.fillStyle=on?'#ffffff26':'#ffffff10';x.strokeStyle=on?'#ffd24a':'#fff3';x.lineWidth=on?6:2;x.fillRect(c.x,c.y,c.w,c.h);x.strokeRect(c.x,c.y,c.w,c.h);
  if(stage==0){const f=MP[i];f.t=GT+i;f.pz=ID.map((v,q)=>q==0?v+Math.sin(GT*3+i)*1.5:v);x.save();x.translate(c.x+c.w/2,c.y+400);x.scale(.88,.88);ninja(f);x.restore();txt(CH[i].n,c.x+c.w/2,c.y+60,52,CH[i].a)}
  else if(stage==1){x.save();x.beginPath();x.rect(c.x,c.y,c.w,c.w*9/16);x.clip();x.translate(c.x,c.y);x.scale(c.w/W,c.w/W);arena(i,1);x.restore();txt(AR[i].n,c.x+c.w/2,c.y+c.h-22,40,'#fff')}
  else{txt(DF[i].n,c.x+c.w/2,c.y+110,64,['#8f8','#ff8','#f94','#f44'][i]);txt(DF[i].t,c.x+c.w/2,c.y+190,30,'#ddd')}}
 if(stage>0){x.fillStyle='#ffffff18';x.fillRect(60,40,200,70);txt('رجوع',160,90,40,'#fff')}
 txt(muted?'الصوت: مكتوم (M)':'الصوت: يعمل (M)',1740,80,28,'#fff');if(!AC)txt('انقر أو المس الشاشة لتفعيل الصوت',960,1062,28,'#ffd24a');if(!SPREADY)txt('جاري تحميل الشخصيات…',960,1030,28,'#ffd24a');
 if(stage==0){txt('سوبر نينتندو: الأسهم حركة · A لكمة خفيفة (Y) · S لكمة قوية (X) · Z ركلة خفيفة (B) · X ركلة قوية (A) · Q صد (L) · E كرة (R)',960,860,28,'#fff');txt('كومبو: ↓ → + لكمة = كرة · → ↓ → + لكمة = صاعد · ↓ ← + ركلة = اندفاع · ↓ → + ركلة = أعمدة · يدعم يد SNES · Space فيتاليتي',960,910,26,'#bbb');
  x.fillStyle='#ffffff18';x.fillRect(760,970,400,70);txt('الدقة: '+(RES==2160?'4K':RES+'p')+' (للتبديل اضغط)',960,1015,30,'#fff')}}
function draw(){x.setTransform(S,0,0,S,0,0);
 if(mode=='sel'){drawMenu();return}
 let sx=0,sy=0;if(shake>0){sx=(Math.random()-.5)*shake;sy=(Math.random()-.5)*shake;shake*=.9;if(shake<.5)shake=0}
 x.save();
 if(mode=='fatal'){const z=1+Math.min(.3,fat.t*.15),cx=cl((fat.k.x+fat.A)/2,960/z,W-960/z),cy=cl(700,540/z,H-540/z);x.translate(960,540);x.scale(z,z);x.translate(-cx,-cy)}
 x.translate(sx,sy);arena(arn,0);
 x.globalCompositeOperation='lighter';for(const f of[P,C]){x.save();x.translate(f.x,GY+6);x.scale(1,.18);const r=x.createRadialGradient(0,0,10,0,0,320);r.addColorStop(0,CH[f.el].a+(AR[arn].day?'22':'55'));r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(-320,-320,640,640);x.restore()}x.globalCompositeOperation='source-over';
 if(mode=='fatal'){x.fillStyle='rgba(0,0,0,'+Math.min(.45,fat.t)+')';x.fillRect(-200,-200,W+400,H+400);ninja(fat.k);drawFat()}else{for(const f of[C,P])if(f.gh&&!SPREADY)for(const g of f.gh)ninja({el:g.el,x:g.x,y:g.y,d:g.d,pz:g.pz,t:g.t,hit:0,ns:1,ga:g.l*1.2,vx:0,lr:0});ninja(C);ninja(P);statusFx(C);statusFx(P)}
 for(const z of zones)zoneDraw(z);for(const p of proj)projDraw(p);
 x.globalCompositeOperation='lighter';for(const p of part){x.globalAlpha=Math.max(0,Math.min(1,p.l*2));x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s)}
 for(const r of rings){x.globalAlpha=Math.max(0,r.l*3);x.strokeStyle=r.c;x.lineWidth=6;x.beginPath();x.arc(r.x,r.y,r.r,0,7);x.stroke()}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';x.restore();post();fearFx();hud();
 if(mode=='fatal'){const b=90*Math.min(1,fat.t*2);x.fillStyle='#000';x.fillRect(0,0,W,b);x.fillRect(0,H-b,W,b)}
 if(bannerT>0){x.globalAlpha=Math.min(1,bannerT*2);txt(banner,960,520,130,'#fff');x.globalAlpha=1;if(mode=='match')txt('اضغط Enter أو المس الشاشة للعودة',960,620,44,'#cbb8ff')}
 if(mode=='fin'&&wins[0]>=2)txt(Math.abs(P.x-C.x)<520?'اضغط Space (أو زر فيتاليتي)':'اقترب من الخصم ثم اضغط Space',960,700,44,'#ffd24a');
 if(mode=='fatal'&&fat.t<2.6){x.globalAlpha=Math.min(1,(2.6-fat.t)*2);x.shadowColor='#f00';x.shadowBlur=30;txt('فيتاليتي!',960,330,150,'#ff3a3a');x.shadowBlur=0;txt(FN[fat.el],960,410,58,'#fff');x.globalAlpha=1}}
// ===== حلقة اللعبة الرئيسية =====
function step(dt){GT+=dt;if(bannerT>0)bannerT-=dt;flash*=.93;ambStep(dt);
 for(let n=part.length-1;n>=0;n--){const p=part[n];p.l-=dt;p.vy+=(p.g===undefined?1200:p.g)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0)part.splice(n,1)}
 for(let n=rings.length-1;n>=0;n--){const r=rings[n];r.l-=dt;r.r+=380*dt;if(r.l<=0)rings.splice(n,1)}
 if(mode=='sel')return;
 if(hs>0){hs-=dt;return}
 const fight=mode=='fight';
 const gp=padRead(),kd=(...c)=>c.some(q=>K[q]),kq=(...c)=>c.some(q=>Kp[q]);
 const pi={l:kd('ArrowLeft')||TB.l||gp.l,r:kd('ArrowRight')||TB.r||gp.r,u:kd('ArrowUp')||kq('ArrowUp')||TB.u||TL.u||gp.u,d:kd('ArrowDown')||TB.d||gp.d,
  lp:kd('KeyA','KeyU')||kq('KeyA','KeyU')||TB.lp||TL.lp||gp.lp,hp:kd('KeyS','KeyI')||kq('KeyS','KeyI')||TB.hp||TL.hp||gp.hp,lk:kd('KeyZ','KeyJ')||kq('KeyZ','KeyJ')||TB.lk||TL.lk||gp.lk,hk:kd('KeyX','KeyK')||kq('KeyX','KeyK')||TB.hk||TL.hk||gp.hk,
  bl:kd('KeyQ','KeyL','ShiftLeft','ShiftRight')||TB.bl||gp.bl,s1:kd('KeyE')||kq('KeyE')||TB.s1||TL.s1||gp.s1,s2:kd('KeyR')||kq('KeyR')||TB.s2||TL.s2||gp.s2,s3:kd('KeyC')||kq('KeyC')||TB.s3||TL.s3||gp.s3,s4:kd('KeyV')||kq('KeyV')||TB.s4||TL.s4||gp.s4};
 for(const k in Kp)delete Kp[k];for(const k in TL)delete TL[k];if(P.st.fear>0){const tl=pi.l;pi.l=pi.r;pi.r=tl}
 if(mode!='fatal'){upd(P,fight?pi:mode=='fin'&&P.hp>0?{l:pi.l,r:pi.r}:{},C,dt,fight);upd(C,fight?ai(dt):{},P,dt,fight)}
 for(const f of[P,C]){if(f.atk&&/^(hk|hp|sp2|sp3)$/.test(f.atk.n)){f.gt=(f.gt||0)+dt;if(f.gt>.03){f.gt=0;(f.gh=f.gh||[]).push({x:f.x,y:f.y,d:f.d,pz:f.pz.slice(),el:f.el,t:f.t,l:.2});if(f.gh.length>4)f.gh.shift()}}if(f.gh)for(let n=f.gh.length-1;n>=0;n--){f.gh[n].l-=dt;if(f.gh[n].l<=0)f.gh.splice(n,1)}}
 for(let n=proj.length-1;n>=0;n--){const p=proj[n];p.x+=p.vx*dt;p.l-=dt;if(Math.random()<.7)part.push({x:p.x,y:p.y+(Math.random()-.5)*30,vx:-p.vx*.1,vy:(Math.random()-.5)*200,l:.3,c:CH[p.el].a,s:8,g:0});
  const t=p.f===P?C:P;
  if(fight&&Math.abs(p.x-t.x)<p.e.r+40&&Math.abs(p.y-(t.y-170))<190&&t.inv<=0&&t.down<=0){hurt(t,p.f,{dm:p.e.dm,kb:p.e.kb,st:.4+(p.e.fz||0),kd:p.e.kb>=500,fx:EF[p.el].sp1});burst(p.x,p.y,CH[p.el].a,20);proj.splice(n,1)}
  else if(p.l<=0||p.x<-100||p.x>W+100)proj.splice(n,1)}
 for(let n=zones.length-1;n>=0;n--){const z=zones[n];z.t+=dt;const o=z.f===P?C:P;
  if(fight&&z.t>.12&&z.t<.4&&!z.h&&Math.abs(o.x-z.x)<60&&o.y>=GY-5&&o.inv<=0&&o.down<=0){z.h=1;hurt(o,z.f,{dm:z.tag=='sp3'&&z.el==0?5:9,kb:220,st:.7,ln:(z.el==2||z.el==5||(z.tag=='sp3'&&z.el==0))?0:1,fx:EF[z.el][z.tag||'sp4']})}
  if(z.t>.8)zones.splice(n,1)}
 if(fight){timer-=dt;
  if(P.hp<=0||C.hp<=0||timer<=0){const w=P.hp==C.hp?-1:P.hp>C.hp?0:1;if(w>=0)wins[w]++;banner=w<0?'تعادل':w==0?'فزت بالجولة':'خسرت الجولة';bannerT=2.4;et=2.5;mode='end'}}
 else if(mode=='end'){et-=dt;if(et<=0){if(wins[0]>=2||wins[1]>=2)startFin();else newRound()}}
 else if(mode=='fin'){finT-=dt;const w=wins[0]>=2?P:C;if(w===C?finT<=0:((finL||K.Space||TB.f)&&Math.abs(P.x-C.x)<520))doFat();else if(finT<=0)endMatch()}
 else if(mode=='fatal')fatStep(dt)}
let last=performance.now(),acc=0,fc=0,ft=last,fps=0;
function frame(now){requestAnimationFrame(frame);try{acc+=Math.min(.1,(now-last)/1000);last=now;while(acc>=DT){step(DT);acc-=DT}
 draw();touchUI();fc++;if(now-ft>=1000){fps=fc;fc=0;ft=now;if(AUTO&&mode!='sel'&&fps<48&&RES>1080){RES=RES==2160?1440:1080;rs()}}
 x.setTransform(S,0,0,S,0,0);txt(fps+' FPS · '+cv.height+'p',20,36,26,'#7f7','left')}catch(err){x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,cv.width,120);x.fillStyle='#f66';x.font='28px sans-serif';x.fillText(String(err),20,60)}}
requestAnimationFrame(frame);loadSprites();
function menuGo(){if(!SPREADY)return;sfx('click');if(stage<2){stage++}else startMatch()}
addEventListener('keydown',e=>{ensureAudio();K[e.code]=1;if(!e.repeat){Kp[e.code]=1;if(e.code=='Space')finL=1}if(/Arrow|Space/.test(e.code))e.preventDefault();
 if(mode=='sel'){const n=LAY[stage].n;if(e.code=='ArrowLeft')mi[stage]=(mi[stage]+n-1)%n;if(e.code=='ArrowRight')mi[stage]=(mi[stage]+1)%n;if(e.code=='Enter')menuGo();if(e.code=='Escape'||e.code=='Backspace')stage=Math.max(0,stage-1)}
 else if(mode=='match'&&e.code=='Enter'){mode='sel';stage=0}
 if(e.code=='KeyQ')cycRes();if(e.code=='KeyM')toggleMute();
 if(e.code=='KeyF')cv.requestFullscreen&&cv.requestFullscreen()});
addEventListener('keyup',e=>K[e.code]=0);
function pos(e){const r=cv.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),lx=rot?dy:dx,ly=rot?-dx:dy;return[(lx/cssW+.5)*W,(ly/cssH+.5)*H]}
function hit(p){const L=LAY[stage];for(let i=0;i<L.n;i++){const c=L.c(i);if(p[0]>c.x&&p[0]<c.x+c.w&&p[1]>c.y&&p[1]<c.y+c.h)return i}return -1}
cv.addEventListener('mousemove',e=>{if(mode=='sel'){const i=hit(pos(e));if(i>=0)mi[stage]=i}});
const BT=[['l',130,950,72,'◀'],['r',330,950,72,'▶'],['u',230,830,64,'▲'],['d',230,1040,52,'▼'],['lp',1560,905,62,'Y','rgba(70,200,90,.4)'],['hp',1700,830,62,'X','rgba(70,140,255,.4)'],['hk',1840,905,62,'A','rgba(255,70,70,.4)'],['lk',1700,985,62,'B','rgba(255,210,60,.4)'],['bl',1560,1025,55,'L'],['s1',1430,820,52,'R'],['s2',870,1025,46,'صاعد'],['s3',980,1025,46,'اندفاع'],['s4',1090,1025,46,'أعمدة'],['f',960,820,100,'فيتاليتي']];
function tb(){TB={};for(const id in ptr){const q=ptr[id];for(const b of BT)if(Math.hypot(q[0]-b[1],q[1]-b[2])<b[3]+22)TB[b[0]]=1}}
function touchUI(){if(!TOUCH||mode=='sel'||mode=='match')return;x.setTransform(S,0,0,S,0,0);x.globalAlpha=.55;for(const b of BT){if(b[0]=='f'&&mode!='fin')continue;x.fillStyle=TB[b[0]]?'#fff8':(b[5]||'#ffffff22');x.strokeStyle='#fff9';x.lineWidth=4;x.beginPath();x.arc(b[1],b[2],b[3],0,7);x.fill();x.stroke();txt(b[4],b[1],b[2]+(b[4].length>1?9:14),b[4].length>1?24:44,'#fff')}x.globalAlpha=1}
cv.addEventListener('pointerdown',e=>{e.preventDefault();ensureAudio();const p=pos(e);
 if(mode=='sel'){if(p[0]>1560&&p[1]<110){toggleMute();return}if(stage>0&&p[0]>60&&p[0]<260&&p[1]>40&&p[1]<110){stage--;return}
  if(stage==0&&p[0]>760&&p[0]<1160&&p[1]>970&&p[1]<1040){cycRes();return}
  const i=hit(p);if(i>=0){mi[stage]=i;menuGo()}}
 else if(mode=='match'){mode='sel';stage=0}
 else{try{cv.setPointerCapture(e.pointerId)}catch(_){}ptr[e.pointerId]=p;tb();for(const b in TB){TL[b]=1;if(b=='f')finL=1}}});
cv.addEventListener('pointermove',e=>{if(ptr[e.pointerId]){ptr[e.pointerId]=pos(e);tb()}});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{delete ptr[e.pointerId];tb()});
