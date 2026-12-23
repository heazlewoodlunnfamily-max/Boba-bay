
/* ARTWORK 34 — the supplied animal and pastry illustrations, automatically bundled. */
(function(){
'use strict';
if(window.__bbArt34)return;window.__bbArt34=true;
const B=window.BobaBay,R=B.room24,source=window.__bbBundledArt34,app=$('app'),canvas=$('world');
if(!source||source.items.length!==334||B.art33.count!==90)return;
const items=source.items,byKey=new Map(items.map(d=>[d.key,d])),animals=items.filter(d=>d.category==='pet'),ready=items.filter(d=>d.category==='finished'),bases=items.filter(d=>d.category==='base'),icings=items.filter(d=>d.category==='icing');
for(let d of items){ASSET_MANIFEST[d.key]={file:d.key+'.webp',size:d.size.slice()};BAY_EMBED[d.key]=d.url;E.images.delete(d.key)}
function alias(k,id){let d=byKey.get(id);if(!d)return false;ASSET_MANIFEST[k]={file:d.key+'.webp',size:d.size.slice(),approved34:id};BAY_EMBED[k]=d.url;E.images.delete(k);return true}
const petArt={
 capy:['pet34_1_01_02','pet34_2_02_06','pet34_2_03_01','pet34_2_03_03'],
 capy_baby:['pet34_3_04_05','pet34_3_02_06','pet34_3_04_09','pet34_3_03_06'],
 capy_cream:['pet34_1_02_02','pet34_2_02_06','pet34_2_03_01','pet34_2_03_03'],
 axo_pink:['pet34_1_04_01','pet34_1_05_06','pet34_1_05_01','pet34_1_05_07'],
 axo_lilac:['pet34_1_04_02','pet34_2_04_05','pet34_1_05_02','pet34_1_05_07'],
 axo_blue:['pet34_1_04_03','pet34_3_06_04','pet34_1_05_03','pet34_1_05_07']
};
saveData.petArt34=saveData.petArt34||{};
function applyLook(k,id=null,record=true){
 let p=petArt[k];if(!p||id&&!byKey.has(id))return false;alias(k,id||p[0]);alias('pet_'+k+'_rest',p[1]);
 for(let i=0;i<4;i++){alias('pet_'+k+'_walk_'+i,id||p[0]);alias('pet_'+k+'_swim_'+i,p[2]);alias('pet_'+k+'_slide_'+i,p[3])}
 if(record){if(id)saveData.petArt34[k]=id;else delete saveData.petArt34[k];save()}return true
}
for(let k of Object.keys(petArt))applyLook(k,byKey.has(saveData.petArt34[k])?saveData.petArt34[k]:null,false);
if(!defs.has('axo_blue'))addDef('axo_blue','Blue axolotl','Pets',210);
alias('capy_family','pet34_1_03_01');alias('classic_capy',petArt.capy[0]);alias('classic_axo_pink',petArt.axo_pink[0]);alias('classic_axo_lilac',petArt.axo_lilac[0]);
for(let [k,v] of [['capy','capy'],['axo','axo_pink'],['plum','axo_lilac']])for(let i=0;i<4;i++)alias('swim_'+k+'_'+i,petArt[v][2]);
// Activity illustrations with beds, baths, groups or other embedded props stay distinct from live pet skins.
const composite=d=>/family|friends|pair|trio|adult and baby|cuddle|nap|sleep|blanket|bed|bath|pool|slide|tent|aquarium|float|surfboard|lily pad|umbrella|shell|cloud chair|lounger|swimming|swim|dive|snorkel/i.test(d.name);
function group(d){if(d.sheet===3)return d.row===1?'Capybaras':d.row<=4?'Babies':'Axolotls';if(d.sheet===2&&d.row===6)return 'Together';return d.row>=4?'Axolotls':'Capybaras'}
function species(d){return group(d)==='Babies'?'capy_baby':group(d)==='Axolotls'?/blue/i.test(d.name)?'axo_blue':/lilac|purple/i.test(d.name)?'axo_lilac':'axo_pink':'capy'}
for(let d of animals)addDef(d.key,d.name,'Pet collection',d.size[0]/d.size[1]>1.6?240:170);
let albumGroup='Capybaras',albumPick=animals[1],albumPage=0,returnScene='cloud';
function openAlbum(from=E.scene?.id||'cloud'){returnScene=from==='petlooks34'?'cloud':from;go('petlooks34')}
function back(){go(['house','nursery','lagoon','cloud'].includes(returnScene)?returnScene:'cloud')}
function chooseLook(d){albumPick=d;album.refresh()}
const album={enter(){this.refresh()},exit(){},refresh(){
 let list=animals.filter(d=>albumGroup==='All'||group(d)===albumGroup);
 let dock=[button('Back',back,{icon:'⌂'}),...['Capybaras','Babies','Axolotls','Together','All'].map(k=>button(k,()=>{albumGroup=k;albumPage=0;albumPick=animals.find(d=>k==='All'||group(d)===k);this.refresh()},{active:albumGroup===k}))];
 if(!composite(albumPick))dock.push(button('Wear this look',()=>{applyLook(species(albumPick),albumPick.key);back()},{icon:'♡'}));
 dock.push(button('Put in room',()=>{openRoom('playroom');B.world30.setPlay(true);R.makeObject(albumPick.key,{x:830,y:860})},{icon:'✿'}),button('Original look',()=>{applyLook(species(albumPick));this.refresh()},{icon:'↶'}));
 controls('Pet collection',dock,list.map(d=>tile(d.name,d.key,()=>chooseLook(d))))
},draw(c){
 E.cover('room6_bedroom');rounded(c,95,105,1480,730,40,'#fff7eeeF','#d2b1d2',4);
 E.contain(albumPick.key,140,150,650,580);txt(c,albumPick.name,465,770,32);
 let list=animals.filter(d=>albumGroup==='All'||group(d)===albumGroup),pages=Math.max(1,Math.ceil(list.length/8));albumPage=clamp(albumPage,0,pages-1);
 for(let [i,d] of list.slice(albumPage*8,albumPage*8+8).entries()){let x=840+i%4*168,y=165+Math.floor(i/4)*238;rounded(c,x,y,156,205,22,d.key===albumPick.key?'#ecd0ef':'#fff9ef','#d9b9d1',3);E.contain(d.key,x+8,y+8,140,153);txt(c,d.name.length>19?d.name.slice(0,18)+'…':d.name,x+78,y+179,16);E.hit('art34-look-'+i,x,y,156,205,()=>chooseLook(d))}
 rounded(c,859,710,160,50,18,'#f3e0eb','#d2adcd',2);txt(c,'‹',939,735,35);E.hit('art34-prev',859,710,160,50,()=>{albumPage=(albumPage+pages-1)%pages});
 rounded(c,1329,710,160,50,18,'#f3e0eb','#d2adcd',2);txt(c,'›',1409,735,35);E.hit('art34-next',1329,710,160,50,()=>{albumPage=(albumPage+1)%pages})
}};
E.register('petlooks34',album);
for(let sc of [cloud,B.nursery,lagoon,house]){let old=sc.refresh.bind(sc);sc.refresh=function(...args){old(...args);if(sc===cloud&&!['Islands','Pet spa'].includes(sc.mode)||sc===house&&sc.category!=='Pets')return;$('dock').append(button('Pet looks',()=>openAlbum(E.scene.id),{icon:'♡',aria:'Pet looks'}));if(sc===cloud&&sc.mode==='Islands')$('tray').append(tile('Pet looks','capy',()=>openAlbum('cloud')))}}
// Bakery: supplied ready-made pastries, undecorated bases and real separate icing layers.
const baseDefault={Cupcake:'bake34_6_01_01',Cookie:'bake34_6_03_01',Donut:'bake34_6_06_03',Cake:'bake34_6_06_06'};
const finishedDefault={Cupcake:'bake34_4_01_07',Cookie:'bake34_5_01_02',Donut:'bake34_4_06_05',Cake:'bake34_5_05_01'};
const icingChoices=[['Vanilla','#ffe4ad'],['Strawberry','#f2a6c9'],['Taro','#bda0e2'],['Blueberry','#a8c9ed'],['Lemon','#f7d889'],['Matcha','#b7dca9'],['Chocolate','#ad765d'],['Cookie cream','#eee0ce'],['Rose','#f39abd'],['Rainbow','#c7a5e9']];
const icingByColor=new Map(icingChoices.map((v,i)=>[v[1],icings[i].key]));
const foodKind=d=>/cupcake/i.test(d.name)?'Cupcake':/cookie|macaron/i.test(d.name)?'Cookie':/donut|doughnut/i.test(d.name)?'Donut':'Cake';
const category=d=>/cupcake/i.test(d.name)?'Cupcakes':/cookie/i.test(d.name)?'Cookies':/macaron/i.test(d.name)?'Macarons':/cake|slice|cheesecake/i.test(d.name)?'Cakes':'Pastries';
function keep(){saveData.play??={};saveData.play.cafe={mode:cafe.mode,tab:cafe.tab,guest:cafe.guest,drink:cafe.drink,snack:cafe.snack,served:cafe.served};save()}
function chooseBase(d){if(cafe.busy||!d)return false;cafe.newSnack();Object.assign(cafe.snack,{kind:foodKind(d),base34:d.key,baked:true,iced:false,toppings:[]});cafe.tab='Pastries';keep();cafe.refresh();return true}
function chooseReady(d){if(cafe.busy||!d)return false;cafe.newSnack();Object.assign(cafe.snack,{kind:foodKind(d),ready34:d.key,baked:true,iced:false,toppings:[]});cafe.tab='Finished';keep();cafe.refresh();return true}
function applyIcing(d){let i=icings.indexOf(d);if(i<0||cafe.busy||cafe.served||!cafe.snack)return false;if(cafe.snack.ready34){let k=cafe.snack.kind;cafe.newSnack();Object.assign(cafe.snack,{kind:k,base34:baseDefault[k],baked:true})}Object.assign(cafe.snack,{icing:icingChoices[i][1],iced:true,icing34:d.key});keep();cafe.refresh();return true}
let chosenTopping='#f7cc69';
function addTopping(col,p=null){
 if(cafe.busy||cafe.served||!cafe.snack||cafe.snack.ready34)return false;
 chosenTopping=col;let d=cafe.snack;d.toppings??=[];d.decor37??=[];
 if(d.decor37.length>=30)return false;
 let area=decorationArea(d),view=workView37(),u,v;
 if(p){u=(p.x-view.x)/view.scale;v=(p.y-view.y)/view.scale;if(!inDecor(area,u,v))return false}
 else{
  let found=false;
  for(let i=d.decor37.length;i<d.decor37.length+80;i++){
   let a=i*2.39996,r=area.ring?.64+(i%3)*.075:i===0?0:.26+((i*7)%9)*.064;
   let x=area.cx+Math.cos(a)*area.rx*r,y=area.cy+Math.sin(a)*area.ry*r;
   if(inDecor(area,x,y)&&!d.decor37.some(q=>Math.hypot(q.x-x,q.y-y)<8)){u=x;v=y;found=true;break}
  }if(!found)return false
 }
 if(d.decor37.some(q=>Math.hypot(q.x-u,q.y-v)<8))return false;
 d.toppings.push(col);d.decor37.push({x:u,y:v,color:col,kind:col==='#f7cc69'?'star':col==='#ef9ac3'?'heart':/^(#b3d9b7|#9bb5e7)$/.test(col)?'pearl':col==='#99654f'?'chip':'sprinkle'});
 keep();cafe.refresh();return true
}
function picture(c,k,x,y,w,h){if(!k)return false;let im=E.load(k);if(!im.complete||!im.naturalWidth)return false;let ar=im.naturalWidth/im.naturalHeight,iw=Math.min(w,h*ar),ih=iw/ar;c.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih);return true}

let pastry0=pastry,cache=new Map(),zoom37=1;
function workView37(){return zoom37>1.12?{x:950,y:750,scale:cafe.mode==='drink'?Math.min(1.85,.86*zoom37):Math.min(2.55,1.20*zoom37)}:{x:cafe.mode==='drink'?1045:965,y:540,scale:cafe.mode==='drink'?.45:.78}}
function dims(d){
 let k=d.ready34||d.base34||baseDefault[d.kind],z=ASSET_MANIFEST[k]?.size||[160,120],w=Math.min(160,120*z[0]/z[1]),h=w*z[1]/z[0];
 return{k,w,h,top:-h-7}
}
function frosting(d,w,h,top){
 const f=E.load(d.icing34||icingByColor.get(d.icing)||icings[1].key);
 let fw=w*1.02,fh=fw*(f.naturalHeight||ASSET_MANIFEST[d.icing34||icings[1].key]?.size?.[1]||100)/(f.naturalWidth||ASSET_MANIFEST[d.icing34||icings[1].key]?.size?.[0]||120);
 return{image:f,w:fw,h:fh,x:-fw/2,y:top+h*.53-fh}
}
function decorationArea(d){let {k,w,h,top}=dims(d);
 if(d.kind==='Cupcake'){let f=frosting(d,w,h,top);return d.iced?{cx:0,cy:f.y+f.h*.64,rx:f.w*.34,ry:f.h*.27}:{cx:0,cy:top+h*.24,rx:w*.33,ry:h*.15}}
 if(d.kind==='Cake')return{cx:w*.015,cy:top+h*.24,rx:w*.31,ry:h*.105};
 if(d.kind==='Donut')return{cx:0,cy:top+h*.43,rx:w*.37,ry:h*.29,ring:true,k,w,h,top,kind:d.kind};
 return{cx:0,cy:top+h*.43,rx:w*.34,ry:h*.29,k,w,h,top,kind:d.kind}
}
function inDecor(a,x,y){let r=((x-a.cx)/a.rx)**2+((y-a.cy)/a.ry)**2;return r<=1.02&&(!a.ring||r>.20)&&(!a.k||inside41(a.k,(x+a.w/2)/a.w,(y-a.top)/a.h,a.kind,.035))}
/* BAKERY 41 — continuous, shape-accurate icing on the original whole pastry. */
const masks41=new Map();
function mask41(k){
 if(masks41.has(k))return masks41.get(k);
 let im=E.load(k);if(!im.complete||!im.naturalWidth)return null;
 let cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
 let c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0);let w=cv.width,h=cv.height,data=c.getImageData(0,0,w,h).data,dist=new Float32Array(w*h);
 for(let i=0;i<dist.length;i++)dist[i]=data[i*4+3]>210&&i%w>0&&i%w<w-1&&i>=w&&i<(h-1)*w?1e4:0;
 for(let yy=1;yy<h-1;yy++)for(let x=1;x<w-1;x++){let i=yy*w+x;dist[i]=Math.min(dist[i],dist[i-1]+1,dist[i-w]+1,dist[i-w-1]+1.414,dist[i-w+1]+1.414)}
 for(let yy=h-2;yy>0;yy--)for(let x=w-2;x>0;x--){let i=yy*w+x;dist[i]=Math.min(dist[i],dist[i+1]+1,dist[i+w]+1,dist[i+w-1]+1.414,dist[i+w+1]+1.414)}
 const m={w,h,dist};masks41.set(k,m);return m
}
function inside41(k,u,v,kind,extra=0){
 let m=mask41(k);if(!m)return false;let x=Math.floor(u*m.w),y=Math.floor(v*m.h);
 if(x<0||x>=m.w||y<0||y>=m.h)return false;
 if(m.dist[y*m.w+x]<Math.min(m.w,m.h)*(.060+extra)||v>.91)return false;
 if(kind==='Donut'&&((u-.5)/.19)**2+((v-.43)/.16)**2<1)return false;
 if(/macaron/i.test(byKey.get(k)?.name||'')&&v>.42)return false;
 return true
}
function glaze(k,col,kind){
 let id=[k,col,kind].join('|');if(cache.has(id))return cache.get(id);let m=mask41(k);if(!m)return null;
 let cv=document.createElement('canvas');cv.width=m.w;cv.height=m.h;let c=cv.getContext('2d'),d=c.createImageData(m.w,m.h);
 const margin=Math.min(m.w,m.h)*.06,mac=/macaron/i.test(byKey.get(k)?.name||'');
 for(let yy=0;yy<m.h;yy++)for(let x=0;x<m.w;x++){let u=x/m.w,v=yy/m.h,i=yy*m.w+x;if(v>.91||(mac&&v>.42)||(kind==='Donut'&&((u-.5)/.19)**2+((v-.43)/.16)**2<1))continue;d.data[i*4+3]=Math.round(255*clamp((m.dist[i]-margin)/1.5,0,1))}
 c.putImageData(d,0,0);c.globalCompositeOperation='source-in';
 let g=c.createLinearGradient(0,0,m.w*.3,m.h);g.addColorStop(0,'#fff4e9');g.addColorStop(.26,col);g.addColorStop(.84,col);g.addColorStop(1,col);
 c.fillStyle=g;c.fillRect(0,0,m.w,m.h);
 c.globalCompositeOperation='source-atop';c.fillStyle='#ffffff22';c.beginPath();c.ellipse(m.w*.32,m.h*.23,m.w*.19,m.h*.065,-.22,0,Math.PI*2);c.fill();
 cache.set(id,cv);if(cache.size>64)cache.delete(cache.keys().next().value);return cv
}
function drawDecor(c,m){let co=m.color;c.save();c.translate(m.x,m.y);
 if(m.kind==='star'){let q=new Path2D('M0 -6L2 -2L6 -1L3 2L4 6L0 3L-4 6L-3 2L-6 -1L-2 -2Z');c.fillStyle=co;c.fill(q);c.strokeStyle='#b58b7060';c.lineWidth=.7;c.stroke(q)}
 else if(m.kind==='heart'){let q=new Path2D('M0 5C-12 -2 -4 -10 0 -5C4 -10 12 -2 0 5Z');c.fillStyle=co;c.fill(q);c.strokeStyle='#b16f9266';c.lineWidth=.7;c.stroke(q)}
 else if(m.kind==='pearl'||m.kind==='chip'){oval(c,0,0,4,3.9,co,'#a16e8e55',.8);oval(c,-1,-1,1.3,1,'#fff8')}
 else{c.rotate((m.x+m.y)*.12);rounded(c,-1.9,-4.5,3.8,9,1.8,co,'#b58a9d55',.6)}
 c.restore()
}
function renderPastry(c,x,y,d,scale=1){
 let {k,w,h,top}=dims(d),im=k&&E.load(k);
 if(!im?.complete||!im.naturalWidth)return pastry0(c,x,y,{...d,toppings:[]},scale);
 c.save();c.translate(x,y);c.scale(scale,scale);
 oval(c,0,4,91,13,'#76536c19');oval(c,0,0,96,23,grad(c,0,-22,0,45,['#fffdf4','#f2dfdc']),'#c7a6b7',1.8);oval(c,0,-2,80,15,null,'#e7cfd6',1.6);
 c.drawImage(im,-w/2,top,w,h);
 if(d.iced&&!d.ready34){
  if(d.kind==='Cupcake'){let f=frosting(d,w,h,top);if(f.image.complete&&f.image.naturalWidth)c.drawImage(f.image,f.x,f.y,f.w,f.h)}
  else if(d.kind==='Cookie'||d.kind==='Donut'){let cv=glaze(k,d.icing||'#f2a6c9',d.kind);if(cv)c.drawImage(cv,-w/2,top,w,h)}
  else{
   let col=d.icing||'#f2a6c9';let q=new Path2D('M'+(-w*.47)+' '+(top+h*.34)+'L'+(w*.15)+' '+(top+h*.025)+'Q'+(w*.24)+' '+(top-h*.01)+' '+(w*.46)+' '+(top+h*.22)+'L'+(w*.40)+' '+(top+h*.33)+'L'+(-w*.47)+' '+(top+h*.50)+'Z');
   c.fillStyle=grad(c,-w*.4,top,w*.8,h*.44,['#fff4e8',col,col]);c.fill(q);c.strokeStyle='#b98ba362';c.lineWidth=1.5;c.stroke(q);
   c.save();c.clip(q);c.strokeStyle='#fff8ed9a';c.lineWidth=2.2;c.beginPath();c.moveTo(-w*.31,top+h*.35);c.lineTo(w*.12,top+h*.13);c.stroke();c.restore()
  }
 }
 if(!d.ready34){
  let a=decorationArea(d),ts=d.toppings||[],marks=Array.isArray(d.decor37)?d.decor37:ts.slice(0,10).map((co,i)=>{let ang=i*2.39996,r=a.ring?.70:(i===0?0:Math.min(.78,.3+Math.sqrt(i)*.12));return{x:a.cx+Math.cos(ang)*a.rx*r,y:a.cy+Math.sin(ang)*a.ry*r,color:co,kind:co==='#f7cc69'?'star':co==='#ef9ac3'?'heart':'sprinkle'}});
  for(let m of marks.slice(0,30))if(inDecor(a,m.x,m.y))drawDecor(c,m)
 }
 c.restore()
}
pastry=renderPastry;
let filter='All',page=0,drag=null;
const toppings=[['Stars','#f7cc69'],['Hearts','#ef9ac3'],['Rainbow','#a5d9e9'],['Sugar','#fff7e7'],['Lavender sprinkles','#c5a1e7'],['Mint pearls','#b3d9b7'],['Chocolate chips','#99654f'],['Strawberry bits','#f08ba4'],['Gold sparkle','#f2d092'],['Blueberry pearls','#9bb5e7']];
function tab(k){cafe.tab=k;filter='All';page=0;cafe.refresh()}
function listFood(){return (cafe.tab==='Finished'?ready:bases).filter(d=>filter==='All'||category(d)===filter)}
const work=p=>p&&p.x>=620&&p.x<=1250&&p.y>=(zoom37>1.12?145:320)&&p.y<=840;
function wire(b,k,drop){let start=null,mode='',skip=false,ghost=null;b.style.touchAction='none';const clear=()=>{start=null;mode='';ghost?.remove();ghost=null};
 b.addEventListener('pointerdown',e=>{if(e.button!=null&&e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>9){mode=Math.abs(dx)>Math.abs(dy)*1.7&&Math.abs(dy)<26?'scroll':'drag';skip=true;if(mode==='drag'){ghost=document.createElement('img');ghost.src=BAY_EMBED[k];ghost.className='bakery34-ghost';document.body.append(ghost)}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(ghost){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let moved=mode==='drag',r=canvas.getBoundingClientRect(),p=E.coords(e);clear();if(moved&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){drop(p);e.preventDefault()}});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b}
const css=document.createElement('style');css.textContent='#app.bb-bakery34 #tray .tile{width:108px;height:86px;min-width:108px;min-height:86px;background:#fff7ef;border:1px solid #e6c8d8;border-radius:18px}#app.bb-bakery34 #tray .tile img{width:94px;height:63px;object-fit:contain}.bakery34-ghost{position:fixed;width:100px;height:110px;object-fit:contain;transform:translate(-50%,-60%);pointer-events:none;z-index:25000;filter:drop-shadow(0 5px 6px #80526c55)}@media(max-width:750px){#app.bb-bakery34 #tray .tile{min-width:79px;width:79px;height:73px;min-height:73px}#app.bb-bakery34 #tray .tile img{width:68px;height:50px}}';document.head.append(css);
const refresh0=cafe.refresh.bind(cafe),draw0=cafe.draw.bind(cafe),exit0=cafe.exit.bind(cafe);
cafe.refresh=function(){
 if(this.mode!=='snack'){app.classList.remove('bb-bakery34');return refresh0()}
 app.classList.add('bb-bakery34');if(!this.snack)this.newSnack();
 let d=[button('Boba',()=>this.switchMode('drink'),{icon:'🧋'}),button('Bakery',()=>tab('Pastries'),{icon:'♡',active:true}),button('Orders',()=>{this.freePlay=!this.freePlay;saveData.cafeFreePlay=this.freePlay;save();this.refresh()},{icon:'▤',active:!this.freePlay,aria:'Customer orders'}),
 ...[['Pastries','Bases'],['Finished','Ready to serve'],['Frosting','Icing'],['Sprinkles','Sprinkles']].map(([k,n])=>button(n,()=>tab(k),{active:this.tab===k,aria:k})),button('Bake',()=>this.bake(),{icon:'♨'}),button(this.served?'Next visitor':'Serve',()=>this.served?this.next():this.serve(),{icon:'➜'}),button('New pastry',()=>{if(!this.busy){this.newSnack();tab('Pastries');keep()}},{icon:'+'})];
 let t=[];
 if(this.tab==='Frosting')t=icings.map((a,i)=>wire(tile(icingChoices[i][0],a.key,()=>applyIcing(a)),a.key,p=>{if(work(p))applyIcing(a)}));
 else if(this.tab==='Sprinkles')t=toppings.map(([n,col])=>{let b=button(n,()=>addTopping(col),{type:'tile',aria:n});b.style.background=col;return wire(b,'magic_ingredient_stars',p=>{if(work(p))addTopping(col,p)})});
 else{let finished=this.tab==='Finished';if(!finished)this.tab='Pastries';t.push(...['All','Cupcakes','Cookies','Macarons','Cakes','Pastries'].map(k=>button(k,()=>{filter=k;page=0;this.refresh()},{active:filter===k,aria:'Bakery '+k})));for(let a of listFood()){let use=()=>finished?chooseReady(a):chooseBase(a),b=tile(a.name,a.key,use);b.dataset.bakery34=a.key;t.push(wire(b,a.key,p=>{if(work(p))use()}))}}
 controls('Boba Café · Bakery',d,t)
};
cafe.exit=function(){drag=null;app.classList.remove('bb-bakery34');exit0()};
function dragHit(id,x,y,w,h,k,apply,drop){E.hit(id,x,y,w,h,apply,{start:p=>{drag={key:k,p}},move:(p,a)=>{if(a.moved)drag={key:k,p}},end:(p,a)=>{drag=null;if(a.moved)drop(p)},cancel:()=>{drag=null}})}
function drawShelf(c){
 // Smaller glass display cabinet at the left-hand end of the counter. Keep the room artwork visible.
 const left=288,top=282,cw=414,ch=251;
 rounded(c,left,top,cw,ch,24,grad(c,left,top,cw,ch,['#fff6e9e8','#efcfdae8']),'#b58eaa',3.5);
 rounded(c,left+10,top+40,cw-20,ch-55,15,'#fff8f2d8','#d5b4cb',2);
 let icing=cafe.tab==='Frosting',sprinkle=cafe.tab==='Sprinkles',finished=cafe.tab==='Finished',list=icing?icings:sprinkle?toppings.map(([name,color])=>({name,color,key:'magic_ingredient_stars'})):listFood(),pages=Math.max(1,Math.ceil(list.length/6));page=clamp(page,0,pages-1);
 txt(c,icing?'Icing':sprinkle?'Toppings':finished?'Fresh pastries':'Bakery',left+cw/2,top+21,23,'#87577a');
 for(let j=0;j<2;j++){let y=top+43+j*91;rounded(c,left+15,y+78,cw-30,9,4,'#e5b9a7','#bf98a6',1.4)}
 for(let [i,d] of list.slice(page*6,page*6+6).entries()){let x=left+18+i%3*126,y=top+43+Math.floor(i/3)*91,apply=()=>icing?applyIcing(d):sprinkle?addTopping(d.color):finished?chooseReady(d):chooseBase(d);
 if(sprinkle){rounded(c,x+39,y+3,48,54,12,d.color,'#bd9ab7',1.8);rounded(c,x+36,y,54,12,5,'#f5dce9','#bd9ab7',1.5)}
 else picture(c,d.key,x+8,y+2,110,65);
 txt(c,d.name.length>18?d.name.slice(0,17)+'…':d.name,x+63,y+72,12,'#87577a');
 dragHit('bakery34-item-'+i,x,y,122,81,d.key,apply,p=>{if(work(p)){if(sprinkle)addTopping(d.color,p);else apply()}})
 }
 c.save();c.globalAlpha=.4;c.strokeStyle='#fff9f5';c.lineWidth=4;c.beginPath();c.moveTo(left+18,top+51);c.lineTo(left+cw-19,top+51);c.stroke();c.restore();
 if(pages>1){rounded(c,left+9,top+6,32,30,11,'#fff7eb','#d0aacc',1.6);txt(c,'‹',left+25,top+21,24);E.hit('bakery34-prev',left+2,top,45,41,()=>{page=(page+pages-1)%pages});rounded(c,left+cw-41,top+6,32,30,11,'#fff7eb','#d0aacc',1.6);txt(c,'›',left+cw-25,top+21,24);E.hit('bakery34-next',left+cw-46,top,45,41,()=>{page=(page+1)%pages})}
}
cafe.draw=function(c){if(this.mode!=='snack')return draw0(c);
 let d=this.snack||{kind:'Cupcake',toppings:[]},a=this.anim,g=this.customer;
 E.cover('cafe_master');drawRig(E,'ruby',832,505,410,{...rigLook('ruby'),style:'apron'},{pose:a?.type==='bake'?'reach':'idle'});BobaCafeFront37(c);drawShelf(c);
 let x=965,y=540,sc=.78;if(a?.type==='serve'){x+=(1367-x)*ease(a.p);y+=(670-y)*ease(a.p);sc-=.32*ease(a.p)}if(this.served){x=1367;y=670;sc=.46}
 renderPastry(c,x,y,d,sc);
 if(!this.served){let tap=p=>{if(this.tab==='Sprinkles'&&p)addTopping(chosenTopping,p);else if(!d.baked&&!d.ready34)this.bake();else if(!d.ready34)tab('Frosting')};E.hit('bb23-decorate',860,340,210,211,tap,{start:p=>{},move:(p,a)=>{},end:p=>{if(p.x>1260&&p.y>410)this.serve()},cancel:()=>{}})}

 rounded(c,1118,389,160,147,20,grad(c,1118,389,160,147,['#f3d8e6','#d0acd9']),'#b48eb2',3);rounded(c,1130,426,136,91,13,a?.type==='bake'?'#ffc985':'#9d79ad','#bd9fc1',2);rounded(c,1142,438,112,66,9,'#fff8f118','#f8e7ef',1.8);for(let i=0;i<3;i++)oval(c,1144+i*47,410,7,7,'#fff1d9','#bb939d',1.5);E.hit('bb23-oven',1118,389,160,147,()=>this.bake());
 rounded(c,1183,82,446,223,29,'#fff8eeec','#d0add1',3);
 if(this.freePlay)txt(c,g[1]+' ♡',1405,119,29);else{let want=ready.filter(q=>foodKind(q)===g[3]),q=want[(this.guest*7+2)%want.length]||byKey.get(finishedDefault[g[3]])||ready[0];txt(c,g[1]+' would love…',1405,114,25);picture(c,q.key,1194,132,162,141);txt(c,q.name.length>22?q.name.slice(0,21)+'…':q.name,1479,185,23)}
 let gh=isPerson({key:g[0]})?330:265,shift=(this.guestDeparture?.()||0)+(a?.type==='arrive'?(1-ease(a.p))*140:0);oval(c,1470+shift,785,90,14,'#8b60772b');if(hasRig(g[0]))drawRig(E,g[0],1470+shift,785,gh,rigLook(g[0]),{flip:true,pose:shift?'walk':this.served?'wave':'idle'});else E.sprite(g[0],1470+shift,785,gh,{flip:true});E.hit('bb23-serve',1390,435,275,365,()=>this.serve());
 if(drag&&E.pointer?.moved)picture(c,drag.key,drag.p.x-68,drag.p.y-72,136,144)
};

/* CAFE 37 — a touch-controlled close-up that never changes the served object's size. */
const workBaseDraw=cafe.draw.bind(cafe),workRefresh=cafe.refresh.bind(cafe),workExit=cafe.exit.bind(cafe),workSwitch=cafe.switchMode.bind(cafe);
const canvas37=$('world'),fingers37=new Map(),suppressed37=new Set();let pinch37=null;
function setZoom(z){zoom37=clamp(Number(z)||1,1,2.15);return zoom37}
function resetZoom(){setZoom(1);if(E.scene===cafe)cafe.refresh()}
function zoomPoint(p){if(!p)return false;if(zoom37>1.12)return p.x>620&&p.x<1290&&p.y>140&&p.y<818;
 let v=workView37();return Math.abs(p.x-v.x)<145&&p.y>v.y-220&&p.y<v.y+40}
const work37=(p)=>{let v=workView37();return p&&Math.abs(p.x-v.x)<(zoom37>1.12?300:145)&&p.y>v.y-(zoom37>1.12?570:230)&&p.y<v.y+55};
const originalWork=work; // retained legacy drop zone for old controls; the close-up uses the same world coordinates.
function closePanel(c){
 const v=workView37(),d=cafe.mode==='drink'?cafe.drink:cafe.snack;
 rounded(c,620,140,660,675,35,grad(c,620,140,0,675,['#fffaf2','#f7e8e9','#ead5ed']),'#d0adc5',4);
 rounded(c,641,163,618,632,26,null,'#fffaf5',3);
 oval(c,950,746,233,33,'#d4bacb65');
 if(cafe.mode==='drink'){
  let a=cafe.anim;drawCup(c,v.x,v.y,d,v.scale,{pour:a?.type==='pour'?a.p:0,color:a?.col});
 }else renderPastry(c,v.x,v.y,d,v.scale);
 // Remove the old workbench targets behind the close-up, retaining shelves, orders and customers.
 E.hits=E.hits.filter(h=>!['big-cup','bb23-decorate','seal','bb23-oven'].includes(h.id)&&!(h.x>=620&&h.x+h.w<=1280&&h.y>=140&&h.y+h.h<=815));
 E.hit('cafe37-work',630,155,625,640,p=>{
  if(cafe.mode==='snack'&&cafe.tab==='Sprinkles')addTopping(chosenTopping,p);
  else if(cafe.mode==='drink'&&cafe.drink.layers.length&&!cafe.drink.sealed)cafe.mix()
 },{start:()=>{},move:()=>{},end:(p,a)=>{if(a.moved&&p.x>1320&&p.y>370)cafe.serve()},cancel:()=>{}});
 rounded(c,1185,156,72,55,19,'#fff8ed','#d2b3c8',2);txt(c,'×',1221,182,32,'#8f6384');E.hit('cafe37-close',1178,150,85,66,resetZoom);
 if(cafe.mode==='snack'&&!cafe.snack.ready34&&cafe.tab==='Sprinkles'){
  // A small eraser-free undo button removes just the last individual decoration.
  rounded(c,644,156,70,55,18,'#fff8ed','#d2b3c8',2);txt(c,'↶',679,184,28,'#8f6384');E.hit('cafe37-undo',639,150,80,66,()=>{let d=cafe.snack;d.decor37?.pop();d.toppings?.pop();keep()})
 }
}
cafe.draw=function(c){
 workBaseDraw(c);if(this.served||this.anim?.type==='serve')return;
 if(zoom37>1.12){closePanel(c);return}
 let v=workView37(),xx=v.x+95,yy=565;rounded(c,xx-24,yy-20,48,42,17,'#fffaf1e8','#dab9cf',2);
 oval(c,xx-3,yy-4,10,10,null,'#986d9b',2.7);c.strokeStyle='#986d9b';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(xx+5,yy+4);c.lineTo(xx+12,yy+11);c.stroke();
 E.hit('cafe37-zoom',xx-27,yy-24,54,48,()=>{setZoom(1.65);this.refresh()})
};
cafe.refresh=function(){workRefresh();let d=$('dock'),b=button(zoom37>1.12?'Counter':'Close-up',()=>{setZoom(zoom37>1.12?1:1.65);this.refresh()},{icon:zoom37>1.12?'−':'⊕',aria:'Close-up workbench',active:zoom37>1.12});d.insertBefore(b,d.children[3]||null)};
cafe.exit=function(){setZoom(1);fingers37.clear();pinch37=null;workExit()};
cafe.switchMode=function(k){setZoom(1);return workSwitch(k)};
const prev37={down:E.down.bind(E),move:E.move.bind(E),up:E.up.bind(E),cancel:E.cancel.bind(E)};
function release37(id){try{if(canvas37.hasPointerCapture(id))canvas37.releasePointerCapture(id)}catch{}}
E.down=function(e){
 if(E.scene!==cafe||e.pointerType==='mouse')return prev37.down(e);
 suppressed37.delete(e.pointerId);
 let p=this.coords(e);fingers37.set(e.pointerId,p);
 if(pinch37){e.preventDefault();suppressed37.add(e.pointerId);return}
 if(fingers37.size===2){let arr=[...fingers37.entries()],a=arr[0][1],b=arr[1][1],mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  if(zoomPoint(mid)&&!cafe.served&&!cafe.busy){
   const ids=arr.map(q=>q[0]);prev37.cancel();cafe.drag=null;drag=null;
   pinch37={ids,d:Math.max(18,Math.hypot(a.x-b.x,a.y-b.y)),z:zoom37};
   for(let id of ids){suppressed37.add(id);try{canvas37.setPointerCapture(id)}catch{}}
   e.preventDefault();return
  }
 }
 return prev37.down(e)
};
E.move=function(e){
 if(E.scene===cafe&&fingers37.has(e.pointerId)){fingers37.set(e.pointerId,this.coords(e));if(pinch37){let [a,b]=pinch37.ids.map(id=>fingers37.get(id));if(a&&b)setZoom(pinch37.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch37.d);e.preventDefault();return}if(suppressed37.has(e.pointerId)){e.preventDefault();return}}
 return prev37.move(e)
};
E.up=function(e){
 if(E.scene===cafe){fingers37.delete(e.pointerId);if(suppressed37.has(e.pointerId)){e.preventDefault();if(pinch37){pinch37=null;cafe.refresh()}release37(e.pointerId);return}}
 return prev37.up(e)
};
E.cancel=function(){fingers37.clear();pinch37=null;prev37.cancel()};
canvas37.addEventListener('lostpointercapture',e=>{if(suppressed37.has(e.pointerId)){e.stopImmediatePropagation();suppressed37.delete(e.pointerId)}},true);
B.cafe37={setZoom,get zoom(){return zoom37},get view(){return workView37()},get pinching(){return !!pinch37},addTopping,decorationArea,version:'Cafe 37'};
B.bakery41={mask:mask41,glaze,inside:inside41,version:'Bakery 41'};
B.art34={items,animals,ready,bases,icings,applyLook,openAlbum,chooseBase,chooseReady,applyIcing,addTopping,renderPastry,petArt,installed:true,version:'Artwork 34'};
E.preload([...Object.values(baseDefault),...icings.map(d=>d.key),...Object.values(petArt).flat()]).catch(()=>{});
if(E.scene===cafe)cafe.refresh();else if(E.scene===house)house.refresh();else if(E.scene===cloud)cloud.refresh();
})();

/* CAFE 37 — actual tapered milk-tea cup with thick straw, lid, ice and visible pearls. */
(function(){
'use strict';
if(window.__bbCup37)return;window.__bbCup37=true;
const B=window.BobaBay;
function shade37(col,t){let n=parseInt((/^#[0-9a-f]{6}$/i.test(col||'')?col:'#d5aa85').slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(q=>Math.round(t<0?q*(1+t):q+(255-q)*t).toString(16).padStart(2,'0')).join('')}
function path37(c,d,col,stroke,w=2){let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke(p)}return p}
function cup37(c,x,y,d,scale=1,opt={}){
 d=d||{};c.save();c.translate(x,y);c.scale(scale,scale);
 const ink='#8a6470',layers=d.layers||[],pearls=d.pearls||[],fruit=d.fruit||[],remaining=clamp(Number.isFinite(opt.remaining)?opt.remaining:1,0,1);
 const body=new Path2D('M-87 -221L-65 -17Q-63 0 -47 2H47Q63 0 65 -17L87 -221Z');
 oval(c,0,5,71,10,'#6d4a5c25');
 c.fillStyle=grad(c,-87,0,174,0,['#f7e5e5c0','#fff9edb5','#dfd7eab5']);c.fill(body);
 c.save();c.clip(body);
 const count=layers.length+Math.max(0,opt.pour||0),fill=Math.min(199,count*66)*remaining;
 if(fill>0){
  const cols=d.mixed&&layers.length?[mixHex(layers.map(a=>a[1]))]:layers.map(a=>a[1]);if(opt.pour>0)cols.push(opt.color||'#efb1ce');if(!cols.length)cols.push('#e9c2a1');
  let yy=-5;
  for(let i=0;i<cols.length;i++){let h=fill/cols.length,col=cols[i],top=yy-h;
   c.fillStyle=grad(c,-84,top,168,0,[shade37(col,-.12),shade37(col,.17),col,shade37(col,-.10)]);
   c.fillRect(-90,top,180,h+2);yy=top
  }
  oval(c,0,-5-fill,80,11,shade37(cols.at(-1),.29),'#fff8e98c',1.7)
 }
 // Pearls are placed in a tidy, recognisable cluster at the bottom, not all over the milk tea.
 let n=Math.min(24,pearls.length*6);
 for(let i=0;i<n;i++){let row=Math.floor(i/6),j=i%6,xx=-47+j*19+(row%2?5:0),yy=-15-row*17-(j%2)*3,co=pearls[i%pearls.length]||'#60404d';
  oval(c,xx,yy,9.1,8.8,grad(c,xx-9,yy-9,18,18,[shade37(co,.35),co,shade37(co,-.2)]),shade37(co,-.3),1.2);oval(c,xx-2.7,yy-3,2.4,1.5,'#ffffff55')
 }
 if(fill>20){for(let i=0;i<Math.min(12,fruit.length*3);i++){let xx=-49+(i*31%100),yy=-58-(i*23%Math.max(18,fill-30)),col=fruit[i%fruit.length];c.save();c.translate(xx,yy);c.rotate(i*.6);rounded(c,-9,-8,18,17,5,col,shade37(col,-.12),1.1);oval(c,-3,-3,3,2,'#fff9');c.restore()}
 for(let i=0;i<Math.min(12,(d.ice||0)*3);i++){let xx=-53+i*37%106,yy=-fill+13+(i*19%32);c.save();c.translate(xx,yy);c.rotate(i*.51);rounded(c,-12,-11,24,22,5,'#eefbff78','#fffaffbc',1.8);rounded(c,-8,-7,16,14,3,null,'#cce4ef88',1);c.restore()}}
 c.fillStyle=grad(c,-85,0,170,0,['#ffffff13','#ffffff48','#ffffff00','#ffffff00','#ffffff42','#ffffff0a']);c.fillRect(-90,-231,180,240);
 rounded(c,-69,-193,8,137,4,'#ffffff78',null);rounded(c,60,-186,5,75,2,'#ffffff55',null);
 c.restore();c.strokeStyle=ink;c.lineWidth=3.2;c.stroke(body);
 oval(c,0,-221,87,13,'#fff8efcf',ink,2.5);
 if(fill>185&&remaining>.9)oval(c,0,-221,78,8,shade37(layers.at(-1)?.[1]||opt.color||'#e4bdad',.12));
 const straw=d.straw||(d.sealed||opt.finished?'#dba2c6':null);
 if(straw){c.save();c.translate(30,-216);c.rotate(.20);rounded(c,-8,-75,16,101,6,grad(c,-8,0,16,0,[shade37(straw,-.14),shade37(straw,.32),straw]),shade37(straw,-.25),2);rounded(c,-5,-70,3,89,1,'#ffffff70',null);oval(c,0,-73,6,3,shade37(straw,-.1),'#ffefe8',1.3);c.restore()}
 if(d.cream){for(let i=0;i<4;i++)oval(c,0,-224-i*9,62-i*14,11,grad(c,0,-238-i*9,0,22,['#fffdf3','#f0deca']),'#c6a6a4',1.6)}
 if(d.sealed||opt.finished){rounded(c,-91,-230,182,13,6,grad(c,0,-230,0,13,['#fffaf4','#e0c9d9']),'#b69aa8',2);oval(c,0,-230,88,9,'#fff6f1c5','#be9ea9',1.8);if(straw){c.save();c.translate(30,-229);c.rotate(.20);rounded(c,-8,-62,16,68,5,grad(c,-8,0,16,0,[shade37(straw,-.1),shade37(straw,.35),straw]),shade37(straw,-.23),1.8);oval(c,0,-61,5.8,2.8,shade37(straw,-.15),'#fff4ed',1);c.restore()}}
 if(d.sticker){let label=d.sticker;oval(c,0,-116,28,28,'#fff8e7df','#d6b7be',1.8);if(label==='axo'){oval(c,0,-116,13,10,'#f2acc9','#b97b9e',1.5);for(let i of [-1,1])for(let j=0;j<3;j++)oval(c,i*15,-123+j*6,5,3,'#e997b6','#b97b9e',1);oval(c,-5,-116,1.8,2,'#70495e');oval(c,5,-116,1.8,2,'#70495e')}else txt(c,label,0,-115,26,'#b784b3')}
 c.restore()
}
drawCup=cup37;
B.cup37={draw:cup37,normalScale:.45,servedScale:.29};
})();
