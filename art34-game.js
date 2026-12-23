
/* ARTWORK 34 — the supplied animal and pastry illustrations, automatically bundled. */
(function(){
'use strict';
if(window.__bbArt34)return;window.__bbArt34=true;
const B=window.BobaBay,R=B.room24,source=window.__bbBundledArt34,app=$('app'),canvas=$('world');
if(!source||source.items.length!==334||B.art33.count!==90)return;
const items=source.items,byKey=new Map(items.map(d=>[d.key,d])),animals=items.filter(d=>d.category==='pet'),ready=items.filter(d=>d.category==='finished'),bases=items.filter(d=>d.category==='base'),icings=items.filter(d=>d.category==='icing');
for(let d of items){ASSET_MANIFEST[d.key]={file:d.key+'.webp',size:d.size.slice(),...(d.clean52?{clean52:true,native52:d.native52,source52:d.source52}: {})};BAY_EMBED[d.key]=d.url;E.images.delete(d.key)}
function alias(k,id){let d=byKey.get(id);if(!d)return false;ASSET_MANIFEST[k]={file:d.key+'.webp',size:d.size.slice(),approved34:id,clean52:!!d.clean52,native52:d.native52,source52:d.source52};BAY_EMBED[k]=d.url;E.images.delete(k);return true}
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
/* PET 52 — use cleaned raster illustrations for the small pets too. */
for(let [pet,id] of [['cat','approved33_t_01_03'],['bunny','approved33_t_01_04']]){
 const src=window.__bbBundledArt33?.items?.find(d=>d.key===id);if(!src?.clean52)continue;
 let keys=[pet,'classic_'+pet,'pet_'+pet+'_rest'];for(let i=0;i<4;i++)keys.push('pet_'+pet+'_walk_'+i,'pet_'+pet+'_swim_'+i,'pet_'+pet+'_slide_'+i);
 for(let key of keys){ASSET_MANIFEST[key]={file:id+'.webp',size:src.size.slice(),approved34:id,clean52:true,native52:src.native52,source52:id};BAY_EMBED[key]=src.url;E.images.delete(key)}
}
const corePets52=['capy','capy_baby','capy_cream','axo_pink','axo_lilac','axo_blue','cat','bunny'];
B.pet52={keys:corePets52,source:key=>ASSET_MANIFEST[key]?.source52,native:key=>ASSET_MANIFEST[key]?.native52,version:'Pet artwork 52'};
E.preload([...corePets52,...corePets52.map(k=>'pet_'+k+'_rest')]).catch(()=>{});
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
E.preload([...new Set([...Object.values(baseDefault),...bases.map(d=>d.key),...icings.map(d=>d.key),...Object.values(petArt).flat()])]).catch(()=>{});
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


/* SPA 43 — approved illustrated raster art, not vector pet or clothing overlays. */
(function(){
'use strict';
if(window.__bbSpa43)return;window.__bbSpa43=true;
const B=window.BobaBay,S=cloud,cv=$('world'),app=$('app');
const old={draw:S.draw.bind(S),refresh:S.refresh.bind(S),enter:S.enter.bind(S),exit:S.exit.bind(S),switch:S.switch.bind(S),tap:S.tap.bind(S),start:S.pointerStart?.bind(S),move:S.pointerMove?.bind(S),end:S.pointerEnd?.bind(S),cancel:S.pointerCancel?.bind(S)};
const saved=saveData.spa43&&typeof saveData.spa43==='object'?saveData.spa43:{};
saveData.spa43=saved;saved.looks=saved.looks||{};
const raster=k=>/^data:image\/(?:webp|png|jpeg);base64,/.test(BAY_EMBED[k]||'');
const adult=[['Orange capybara','pet34_1_01_02'],['Pink spa robe','pet34_1_01_06'],['Spa towel','pet34_2_03_08'],['Flower crown','pet34_1_02_02'],['Sun hat','pet34_2_03_04'],['Heart glasses','pet34_1_01_03'],['Boba hoodie','pet34_1_02_01'],['Headphones','pet34_1_01_08'],['Island flowers','pet34_1_02_05']];
const baby=[['Little capybara','pet34_3_04_05'],['Flower clip','pet34_3_02_05'],['Lavender scarf','pet34_3_02_02'],['Cosy beanie','pet34_3_02_03'],['Heart glasses','pet34_3_02_04'],['Frog costume','pet34_3_02_07'],['Dinosaur costume','pet34_3_02_08'],['Bunny costume','pet34_3_02_09'],['Strawberry hat','pet34_3_02_10'],['Wizard hat','pet34_3_03_10']];
const pink=[['Pink axolotl','pet34_1_04_01'],['Flower clip','pet34_1_04_05'],['Flower crown','pet34_2_05_08'],['Headphones','pet34_1_04_07'],['Heart glasses','pet34_1_04_04'],['Bunny spa robe','pet34_1_06_07'],['Wizard costume','pet34_1_06_04'],['Fairy wings','pet34_2_05_07']];
const pets={
 capy:{name:'Mochi',base:adult[0][1],bath:'pet34_1_01_05',dry:'pet34_1_01_06',rest:'pet34_1_01_07',looks:adult},
 capy_cream:{name:'Honey',base:'pet34_2_01_01',bath:'pet34_2_01_04',dry:'pet34_2_03_08',rest:'pet34_2_01_03',looks:[['Honey','pet34_2_01_01'],...adult.slice(1)]},
 capy_baby:{name:'Pip',base:baby[0][1],bath:'pet34_3_03_07',dry:'pet34_3_02_03',rest:'pet34_3_04_02',looks:baby},
 axo_pink:{name:'Bubbles',base:pink[0][1],bath:'pet34_1_06_01',dry:'pet34_1_06_07',rest:'pet34_1_05_06',looks:pink},
 axo_lilac:{name:'Plum',base:'pet34_1_04_02',bath:'spa43_lilac_bath',dry:'spa43_lilac_robe',rest:'spa43_lilac_rest',looks:[['Lilac axolotl','pet34_1_04_02'],['Boba look','pet34_1_04_06'],['Bunny spa robe','spa43_lilac_robe'],['Flower crown','spa43_lilac_flower'],['Wizard costume','spa43_lilac_wizard']]},
 axo_blue:{name:'Bluebell',base:'pet34_1_04_03',bath:'spa43_blue_bath',dry:'spa43_blue_robe',rest:'spa43_blue_rest',looks:[['Blue axolotl','pet34_1_04_03'],['Reading glasses','pet34_1_04_08'],['Bunny spa robe','spa43_blue_robe'],['Flower crown','spa43_blue_flower'],['Wizard costume','spa43_blue_wizard']]},
 cat:{name:'Miso',base:'approved33_t_01_03',looks:[['Calico kitten','approved33_t_01_03']]},
 bunny:{name:'Bunny',base:'approved33_t_01_04',looks:[['Bunny','approved33_t_01_04']]}
};
const furniture=[['approved33_f_04_05',85,420,370,340],['approved33_f_05_05',115,744,145,142],['approved33_f_02_02',111,247,310,164],['approved33_f_03_02',1260,369,325,423],['approved33_f_05_06',1400,735,187,170],['approved33_f_05_03',475,720,735,198],['art_pool_towels',360,647,124,95]];
const effects=[],derived=new Map();
let tab='Care',tool='brush',activity='normal',wet=false,last={x:0,y:0,t:0},lastDraw=[],magicColor='#cda8eb';
const here=()=>E.scene===S&&S.mode==='Pet spa';
const spec=()=>pets[S.pet]||pets.capy;
function remember(){saved.pet=S.pet;saveData.spa43=saved;save()}
function tintKey(k,src,color){
 const promise=E.preload([src]).then(()=>{
  let im=E.load(src);if(!im.naturalWidth||!raster(src))return false;
  const q=document.createElement('canvas');q.width=im.naturalWidth;q.height=im.naturalHeight;const c=q.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0);
  let d=c.getImageData(0,0,q.width,q.height);
  for(let yy=0;yy<q.height;yy++)for(let xx=0;xx<q.width;xx++){
   let i=(yy*q.width+xx)*4,r=d.data[i],g=d.data[i+1],b=d.data[i+2],alpha=d.data[i+3];
   if(alpha<20||r<95||r-b<5||b-g<6)continue;
   if(k.includes('_bath')&&yy>q.height*.66)continue;
   if(k.includes('_robe')&&yy>q.height*.82)continue;
   let strength=clamp((r-b)/42,.25,1)*clamp((b-g)/20,.30,1),delta=color==='blue'?[-63,18,25]:[-24,-2,18];
   for(let j=0;j<3;j++)d.data[i+j]=clamp(d.data[i+j]+delta[j]*strength,0,255)
  }
  c.putImageData(d,0,0);BAY_EMBED[k]=q.toDataURL('image/png');ASSET_MANIFEST[k]={file:k+'.png',size:[q.width,q.height],derivedFrom:src};E.images.delete(k);
  if(here()&&tab==='Looks')S.refresh();return true
 }).catch(()=>false);
 derived.set(k,promise);return promise
}
for(let color of ['lilac','blue'])for(let [kind,src] of [['bath','pet34_1_06_01'],['robe','pet34_1_06_07'],['rest','pet34_1_05_06'],['flower','pet34_2_05_08'],['wizard','pet34_1_06_04']])tintKey('spa43_'+color+'_'+kind,src,color);
function baseArt(){let p=spec(),k=saved.looks[S.pet];return raster(k)?k:p.base}
function currentArt(){let p=spec(),k=activity==='bath'?p.bath:activity==='dry'?p.dry:activity==='rest'?p.rest:null;return raster(k)?k:baseArt()}
function selectPet(k){if(!pets[k])return false;S.pet=k;activity='normal';tool='brush';wet=false;effects.length=0;S.bath=[];remember();S.refresh();return true}
function chooseLook(k){
 if(!spec().looks.some(q=>q[1]===k)||!raster(k))return false;
 activity='normal';wet=false;saved.looks[S.pet]=k;
 if(saveData.petLooks)saveData.petLooks[S.pet]='None';
 if(saveData.petSpaWear)saveData.petSpaWear[S.pet]='No outfit';
 if(k.startsWith('pet34_')&&B.art34.petArt[S.pet])B.art34.applyLook(S.pet,k);
 remember();S.refresh();return true
}
const within=p=>p&&p.x>530&&p.x<1160&&p.y>245&&p.y<850;
function effect(kind,p){if(effects.length>=36)effects.shift();effects.push({kind,x:p.x,y:p.y,t:E.time})}
function action(kind,p){
 if(kind==='wash'){tool='wash';activity='bath';wet=true}
 else if(kind==='rinse'){tool='rinse';activity='bath';wet=false;effects.length=0}
 else if(kind==='dry'){tool='dry';activity='dry';wet=false;effects.length=0}
 else if(kind==='brush'){tool='brush';activity='normal';wet=false}
 else if(kind==='relax'){tool='relax';activity='rest';wet=false}
 else if(kind==='magic'){tool='magic';activity='bath';wet=true;const q=B.magic.selectedPotion();magicColor=q?.color||'#cda8eb'}
 else return false;
 if(p&&within(p))effect(kind,p);else for(let i=0;i<5;i++)effect(kind,{x:746+(i*61%230),y:436+(i*77%260)});
 remember();return true
}
function stroke(p){
 if(!within(p))return;
 if(Math.hypot(p.x-last.x,p.y-last.y)<24&&E.time-last.t<100)return;
 last={x:p.x,y:p.y,t:E.time};
 if(tool==='wash'||tool==='magic'){activity='bath';wet=true}
 else if(tool==='rinse'){activity='bath';wet=false}
 else if(tool==='dry'){activity='dry';wet=false}
 else if(tool==='brush')activity='normal';
 effect(tool,p)
}
const tools=()=>[['Bubble bath',spec().bath||'pet34_1_01_05','wash'],['Brush','approved33_f_03_02','brush'],['Rinse','approved33_f_04_05','rinse'],['Dry','art_pool_towels','dry'],['Relax',spec().rest||'approved33_f_01_04','relax'],['Magic bubbles','approved33_t_04_02','magic']];
function tileFor(n,k,fn,drop){
 const b=tile(n,k,fn);if(!drop)return b;let a=null,mode='',skip=false,g=null;b.style.touchAction='none';
 const clean=()=>{a=null;mode='';g?.remove();g=null};
 b.addEventListener('pointerdown',e=>{if(e.button!=null&&e.button!==0)return;a={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!a||a.id!==e.pointerId)return;let dx=e.clientX-a.x,dy=e.clientY-a.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.7&&Math.abs(dy)<27?'scroll':'drag';skip=true;if(mode==='drag'){g=document.createElement('img');g.src=BAY_EMBED[k];g.className='spa43-ghost';document.body.append(g)}}if(mode==='scroll')$('tray').scrollLeft=a.scroll-dx;else if(g){e.preventDefault();g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!a||a.id!==e.pointerId)return;const d=mode==='drag',p=E.coords(e);clean();if(d&&here()&&within(p)){drop(p);e.preventDefault()}});
 b.addEventListener('pointercancel',clean);b.addEventListener('lostpointercapture',clean);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b
}
const css=document.createElement('style');css.textContent='#app.bb-spa43 #tray .tile{min-width:100px;width:100px;background:#fff8f0;border:1px solid #e3c0d4;border-radius:18px}#app.bb-spa43 #tray .tile img{height:57px;width:87px;object-fit:contain}#app.bb-spa43 #tray .tile span{font-size:12px;color:#78516b}#app.bb-spa43 #tray .tile[aria-pressed=true]{outline:2px solid #a47cbf;outline-offset:-3px}#app.bb-spa43 #dock .pill{background:#fff7ef;border:1px solid #ddc0d7;color:#865b78}.spa43-ghost{position:fixed;z-index:21000;pointer-events:none;transform:translate(-50%,-58%);width:100px;height:112px;object-fit:contain;filter:drop-shadow(0 5px 6px #79526d40)}';document.head.append(css);
function openTab(k){tab=k;S.refresh()}
S.refresh=function(){
 if(this.mode!=='Pet spa'){app.classList.remove('bb-spa43');return old.refresh()}
 app.classList.add('bb-spa43');app.classList.remove('bb-potion-shop');
 if(!pets[this.pet])this.pet='capy';
 const dock=[button('Cloud Cove',()=>this.switch('Islands'),{aria:'Cloud Cove'}),...['Care','Pets','Looks'].map(k=>button(k==='Looks'?'Dress up':k,()=>openTab(k),{active:tab===k,aria:k==='Looks'?'Dress up':k})),button('Nursery',()=>go('nursery'),{aria:'Nursery'}),button('Pet collection',()=>B.art34.openAlbum('cloud'),{aria:'Pet looks'})];
 let list=[];
 if(tab==='Pets')list=Object.entries(pets).map(([k,p])=>{let b=tileFor(p.name,p.base,()=>selectPet(k));b.setAttribute('aria-pressed',String(k===this.pet));return b});
 else if(tab==='Looks'){list=spec().looks.filter(q=>raster(q[1])).map(([n,k])=>{let b=tileFor(n,k,()=>chooseLook(k),()=>chooseLook(k));b.setAttribute('aria-pressed',String(baseArt()===k));return b});list.unshift(tileFor('Original look',spec().base,()=>chooseLook(spec().base)))}
 else list=tools().map(([n,k,a])=>{let key=raster(k)?k:spec().base,b=tileFor(n,key,()=>{action(a);S.refresh()},p=>{action(a,p);S.refresh()});b.setAttribute('aria-pressed',String(tool===a));return b});
 controls('Cloud Cove · Pet Spa',dock,list)
};
function resetActivity(){activity='normal';tool='brush';wet=false;effects.length=0;tab='Care';last={x:0,y:0,t:0}}
S.switch=function(k){if(k==='Pet spa'&&this.mode!=='Pet spa')resetActivity();if(k!=='Pet spa')app.classList.remove('bb-spa43');return old.switch(k)};
S.enter=function(){if(this.mode==='Pet spa'){resetActivity();if(!pets[this.pet])this.pet=pets[saved.pet]?saved.pet:'capy'}return old.enter()};
S.exit=function(){if(this.mode==='Pet spa'){remember();resetActivity();app.classList.remove('bb-spa43')}return old.exit()};
S.tap=function(p){if(this.mode!=='Pet spa')return old.tap(p);stroke(p)};
S.pointerStart=function(p,h){if(this.mode!=='Pet spa')return old.start?.(p,h);if(within(p))stroke(p)};
S.pointerMove=function(p,a){if(this.mode!=='Pet spa')return old.move?.(p,a);if(a.moved)stroke(p)};
S.pointerEnd=function(p,a){if(this.mode!=='Pet spa')return old.end?.(p,a)};
S.pointerCancel=function(){if(this.mode!=='Pet spa')return old.cancel?.()};
function photo(k,x,y,w,h){if(!raster(k))return false;lastDraw.push(k);E.contain(k,x,y,w,h);return true}
function softShadow(c,x,y,w){c.save();c.translate(x,y);c.scale(1,.18);let g=c.createRadialGradient(0,0,0,0,0,w/2);g.addColorStop(0,'#68475e35');g.addColorStop(1,'#68475e00');oval(c,0,0,w/2,w/2,g);c.restore()}
function bubbles(c){
 for(let i=effects.length-1;i>=0;i--){let e=effects[i],t=(E.time-e.t)/1800;if(t>1){effects.splice(i,1);continue}if(t<0)continue;
  let yy=e.y-(E.quiet?0:t*39),r=7+(i%3)*4;c.save();c.globalAlpha=(1-t)*.82;
  if(e.kind==='wash'||e.kind==='magic'||e.kind==='rinse'){
   let g=c.createRadialGradient(e.x-r*.35,yy-r*.45,1,e.x,yy,r);g.addColorStop(0,'#ffffffd9');g.addColorStop(.45,e.kind==='magic'?magicColor+'50':'#d6f3fa50');g.addColorStop(1,e.kind==='magic'?'#c3a6dc88':'#a7d1df88');oval(c,e.x,yy,r,r,g,'#fffaf7',1.2);oval(c,e.x-r*.3,yy-r*.4,2,1.7,'#ffffff')
  }else sparkle(c,e.x,yy,8+i%3*2,e.kind==='brush'?'#fff3b8':'#fffaf0');
  c.restore()
 }
}
S.draw=function(c){
 if(this.mode!=='Pet spa')return old.draw(c);
 lastDraw=[];if(raster('room6_bathroom')){lastDraw.push('room6_bathroom');E.cover('room6_bathroom')}
 for(let [k,x,y,w,h] of furniture)photo(k,x,y,w,h);
 const p=spec(),art=currentArt();softShadow(c,836,801,activity==='bath'?430:320);
 const isRest=activity==='rest',isBath=activity==='bath'&&art!==baseArt(),bw=isBath?468:isRest?470:340,bh=isBath?448:isRest?330:S.pet==='capy_baby'?340:398;
 photo(art,836-bw/2,798-bh,bw,bh);
 if(wet&&activity==='bath'&&!isBath)for(let i=0;i<7;i++){let x=730+i*31,y=741+(i%2)*15;oval(c,x,y,13+i%3*5,13+i%3*5,'#effbffd0','#ffffffb0',1.5)}
 bubbles(c);rounded(c,674,114,324,61,24,'#fff8f0ec','#dfbfd2',2);txt(c,p.name,836,144,31,'#835778');
 photo('art_pool_towels',1124,672,117,96);
 E.hit('spa43-towels',1110,650,148,142,()=>{action('dry');S.refresh()});
 E.hit('spa43-wash-station',95,415,365,320,()=>{action('wash');S.refresh()});
 E.hit('spa43-vanity',1260,370,325,430,()=>openTab('Looks'));
 E.hit('spa43-pet',587,319,498,474,p=>stroke(p),{start:p=>{last={x:0,y:0,t:0}},move:(p,a)=>{if(a.moved)stroke(p)},end:(p,a)=>{if(!a.moved)stroke(p)},cancel:()=>{}});
};
B.spa43={pets,selectPet,chooseLook,action,openTab,get activity(){return activity},get currentArt(){return currentArt()},get renderedKeys(){return lastDraw.slice()},get tool(){return tool},raster,version:'Spa 43',ready:()=>Promise.all([...derived.values()])};
E.preload([...new Set([...furniture.map(q=>q[0]),...Object.values(pets).flatMap(q=>[q.base,q.bath,q.dry,q.rest,...q.looks.map(v=>v[1])]).filter(raster)])]).catch(()=>{});
if(here())S.refresh();
})();


/* POLISH 45 — one visual system, reliable direct-touch selection and stable catalogue navigation.
   Existing save keys, activity implementations and artwork packs are retained. */
(function(){
'use strict';
if(window.__bbQuality45)return;window.__bbQuality45=true;
const B=window.BobaBay,R=B.room24,app=$('app'),dock=$('dock'),tray=$('tray'),sub=$('bb-sub');
const css=document.createElement('style');css.id='bb-quality45-theme';css.textContent=
':root{--bb45-ink:#69465f;--bb45-muted:#916e82;--bb45-paper:#fffaf3;--bb45-line:#e2cbd7;--bb45-active:#e6d2ee;--bb45-purple:#78528f}'+
'#app.bb-quality45{background:linear-gradient(160deg,#fff6eb 0%,#f5e7ec 62%,#ede0f0 100%)!important;color:var(--bb45-ink);font-family:ui-rounded,"Avenir Next","Trebuchet MS",system-ui,sans-serif}'+
'#app.bb-quality45 .top{background:transparent!important;box-shadow:none!important;gap:6px!important}'+
'#app.bb-quality45 .topbtn{border:1px solid var(--bb45-line)!important;background:#fffaf3!important;border-radius:15px!important;box-shadow:0 1px 3px #80546d15!important;color:#845e7e!important}'+
'#app.bb-quality45 #location{color:#754d71!important;font-weight:850;letter-spacing:-.02em}'+
'#app.bb-quality45 #stage{border:1px solid #e0c9d8!important;background:#eedde8!important;box-shadow:0 2px 8px #8f687b12!important;border-radius:17px!important}'+
'#app.bb-quality45 #dock,#app.bb-quality45 #bb-sub{gap:5px!important;scrollbar-width:thin;scrollbar-color:#c9accb transparent;scroll-padding:6px;overscroll-behavior-x:contain}'+
'#app.bb-quality45 #tray{gap:7px!important;scrollbar-width:thin;scrollbar-color:#c9accb transparent;overscroll-behavior-x:contain;background:#fff9f1bf!important;border:1px solid #e6d0dc!important;border-radius:16px!important}'+
'#app.bb-quality45 #bb-premium-carousel #tray{border:0!important;background:transparent!important}'+
'#app.bb-quality45 #dock::-webkit-scrollbar,#app.bb-quality45 #bb-sub::-webkit-scrollbar,#app.bb-quality45 #tray::-webkit-scrollbar{height:3px}'+
'#app.bb-quality45 #dock::-webkit-scrollbar-thumb,#app.bb-quality45 #bb-sub::-webkit-scrollbar-thumb,#app.bb-quality45 #tray::-webkit-scrollbar-thumb{background:#c9accb;border-radius:4px}'+
'#app.bb-quality45 #dock button,#app.bb-quality45 #bb-sub button{box-shadow:none!important;min-width:44px;min-height:44px!important;border:1px solid var(--bb45-line)!important;border-radius:15px!important;background:var(--bb45-paper)!important;color:var(--bb45-ink)!important;font-size:13px!important;font-weight:750!important;line-height:1.08!important;white-space:nowrap}'+
'#app.bb-quality45 #bb-sub button{min-height:40px!important;font-size:12px!important}'+
'#app.bb-quality45 #dock .ico,#app.bb-quality45 #bb-sub .ico{font-size:19px!important;color:#8e6897}'+
'#app.bb-quality45 #dock img,#app.bb-quality45 #bb-sub img{object-fit:contain;max-width:29px;max-height:29px}'+
'#app.bb-quality45 #tray .tile,#app.bb-quality45 .world30-list .tile{background:#fffaf4!important;border:1px solid #e5d1da!important;border-radius:15px!important;box-shadow:0 1px 3px #9369830d!important;gap:2px!important;justify-content:center!important;min-width:84px}'+
'#app.bb-quality45 #tray .tile img,#app.bb-quality45 .world30-list .tile img{object-fit:contain!important;image-rendering:auto;filter:none!important}'+
'#app.bb-quality45 #tray .tile span,#app.bb-quality45 .world30-list .tile span{font-size:11px!important;line-height:1.08!important;color:#6d4c65!important;font-weight:750;text-align:center;white-space:normal!important}'+
'#app.bb-quality45 #dock button[aria-pressed=true],#app.bb-quality45 #bb-sub button[aria-pressed=true],#app.bb-quality45 #tray button[aria-pressed=true]{background:var(--bb45-active)!important;border:1.5px solid #b38ac2!important;color:#604070!important;outline:none!important}'+
'#app.bb-quality45 #dock button.bb45-primary{background:#d9c1e9!important;border-color:#b38ec6!important;color:#654077!important}'+
'#app.bb-quality45 #dock button.bb45-back{background:#fff4e5!important;border-color:#e3c8b7!important;color:#825b69!important}'+
'#app.bb-quality45 #bb-home41-actions button{box-shadow:0 2px 5px #875f7520!important;border:1px solid #dfc5d4!important;border-radius:15px!important;min-height:44px;color:#734c68!important;background:#fff8ef!important}'+
'#app.bb-quality45 #bb-world30-quick button{background:#fff9ef!important;border:1px solid #e4cad7!important;box-shadow:none!important;color:#76516d!important}'+
'#app.bb-quality45 #bb-world30-drawer,#app.bb-quality45 #bb-world30-storage{background:#fff9f3f5!important;border:1px solid #e1c9d8!important;box-shadow:0 5px 15px #70516d26!important;border-radius:17px!important}'+
'#app.bb-quality45 .story-card,#app.bb-quality45 .bay-card{background:#fffaf4f7!important;border:1px solid #dfc5d7!important;color:#69465f!important;box-shadow:0 5px 18px #79516d29!important}'+
'#app.bb-quality45 .story-card .choice{background:#f4e7f1!important;border:1px solid #dfc6db!important;color:#69465f!important;min-height:44px}'+
'#app.bb-quality45 #notice{background:#fffaf4f3!important;border:1px solid #dec4d7!important;color:#78506d!important;font-weight:700!important;box-shadow:0 3px 9px #805d7418!important}'+
'#app.bb-quality45.bb-landscape39 #tray .tile{width:98px!important;min-width:98px!important;max-width:98px!important;height:70px!important;min-height:70px!important;max-height:70px!important}'+
'#app.bb-quality45.bb-landscape39 #tray .tile img{width:88px!important;height:48px!important;max-height:48px!important}'+
'#app.bb-quality45.bb-landscape39 #dock button{height:44px!important;min-height:44px!important;padding:5px 10px!important}'+
'@media(min-width:1200px){#app.bb-quality45.bb-landscape39 #tray .tile{width:107px!important;min-width:107px!important;max-width:107px!important}#app.bb-quality45.bb-landscape39 #tray .tile img{width:97px!important}}';
document.head.append(css);app.classList.add('bb-quality45');
const primary=/^(Serve(?: order| drink| customer)?|Give potion|Bottle it|Bake|Next visitor|Next friend|Play|Mix|Seal|Make boba)$/i;
const back=/^(Cloud Cove|Home|Back|Rooms|Map|Back to shop|Back to café)$/i;
const strips=[dock,sub,tray].filter(Boolean);
const positions=new Map(),stripKey=new Map();let queued=0,restoring=false;
function label(b){return b.getAttribute('aria-label')||b.textContent.trim()}
function scope(el){
 const id=E.scene?.id||'map',mode=id==='house'?house.room+'|'+house.category:id==='cloud'?cloud.mode+'|'+(cloud.mode==='Potions'?B.potion28.shop.tab:el===tray?label(el.firstElementChild||el):''):id==='cafe'?cafe.mode+'|'+cafe.tab:id==='lagoon'?lagoon.category:'';
 const labels=[...el.children].map(label);
 return [id,mode,el.id,labels.length,labels.slice(0,3).join(','),labels.slice(-2).join(',')].join('|')
}
function updateStrip(el){
 for(let b of el.querySelectorAll('button')){
  const n=label(b);
  b.classList.toggle('bb45-primary',el===dock&&(primary.test(n)||[...b.querySelectorAll('span')].some(v=>primary.test(v.textContent.trim()))));
  b.classList.toggle('bb45-back',el===dock&&back.test(n));
  if(!b.title)b.title=n;
  for(let im of b.querySelectorAll('img')){im.draggable=false;if(!im.hasAttribute('alt'))im.alt=''}
 }
 const key=scope(el),prior=stripKey.get(el);
 if(prior!==key){stripKey.set(el,key);el.scrollLeft=positions.get(key)||0}
 else if(positions.has(key)){const pos=positions.get(key);if(Math.abs(pos-el.scrollLeft)>2)el.scrollLeft=pos}
}
function sync(){
 if(queued){cancelAnimationFrame(queued);queued=0}
 restoring=true;for(let el of strips)updateStrip(el);if(E.scene===cafe){for(let b of document.querySelectorAll('#overlay .bb-tools button')){const n=label(b);b.classList.toggle('bb45-primary',primary.test(n));if(primary.test(n))b.style.setProperty('background','#d9c1e9','important')}}restoring=false;
 if(E.scene?.id==='map')$('location').textContent='Lola’s Boba Bay';
 B.landscape39?.fit()
}
function schedule(){if(!queued)queued=requestAnimationFrame(()=>{queued=0;sync()})}
for(let el of strips){
 new MutationObserver(schedule).observe(el,{childList:true});
 el.addEventListener('scroll',()=>{if(restoring)return;let key=stripKey.get(el);if(key){positions.set(key,el.scrollLeft);if(positions.size>160)positions.delete(positions.keys().next().value)}},{passive:true})
}
const go0=E.go.bind(E);E.go=function(id){let result=go0(id);schedule();return result};
function raster(k){return /^data:image\/(?:webp|png|jpeg);base64,/.test(BAY_EMBED[k]||'')}
// Prefer a visible sprite pixel to a transparent bounding box when objects overlap.
// The existing forgiving touch target is retained if no visible alternative exists.
const masks=new Map();
function maskFor(k){
 if(!raster(k))return null;const source=BAY_EMBED[k],cached=masks.get(k);if(cached?.source===source)return cached;
 const im=E.load(k);if(!im.complete||!im.naturalWidth)return null;
 try{let cv=document.createElement('canvas'),r=im.naturalWidth/im.naturalHeight;cv.width=Math.max(12,Math.round(Math.min(96,96*r)));cv.height=Math.max(12,Math.round(Math.min(96,96/r)));let c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,cv.width,cv.height);let pix=c.getImageData(0,0,cv.width,cv.height).data,alpha=new Uint8Array(cv.width*cv.height);for(let i=0;i<alpha.length;i++)alpha[i]=pix[i*4+3];let m={source,w:cv.width,h:cv.height,alpha};masks.set(k,m);if(masks.size>180)masks.delete(masks.keys().next().value);return m}catch{return null}
}
function visiblePixel(o,p){
 if(!o||isPerson(o)||isPet(o)||!raster(o.key))return true;
 const m=maskFor(o.key);if(!m)return true;
 const g=R.geometry(o);if(!g||!g.sx||!g.sy)return true;
 let dx=(p.x-o.x)/g.sx,dy=(p.y-o.y-g.sh*dx)/g.sy,hh=objectHeight(o),x=dx,y=dy+hh/2;
 if(o.angle){let co=Math.cos(o.angle),si=Math.sin(o.angle);[x,y]=[x*co+y*si,-x*si+y*co]}
 if(o.flip)x=-x;
 let u=x/o.w+.5,v=y/hh+.5;
 if(u<0||u>=1||v<0||v>=1)return false;
 return m.alpha[Math.floor(v*m.h)*m.w+Math.floor(u*m.w)]>48
}
function inside(h,p){if(p.x<h.x||p.x>h.x+h.w||p.y<h.y||p.y>h.y+h.h)return false;if(!h.roomQuad)return true;let sign=0;for(let i=0;i<h.roomQuad.length;i++){let a=h.roomQuad[i],b=h.roomQuad[(i+1)%h.roomQuad.length],v=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);if(Math.abs(v)<2)continue;if(sign&&Math.sign(v)!==sign)return false;sign=Math.sign(v)}return true}
const pick0=E.pick.bind(E);
E.pick=function(p){
 const first=pick0(p);if(E.scene!==house||!first)return first;
 const list=house.list(),o=list.find(q=>q.id===first.id);if(!o||visiblePixel(o,p))return first;
 for(let i=this.hits.length-1;i>=0;i--){let h=this.hits[i];if(h===first||!inside(h,p))continue;let q=list.find(v=>v.id===h.id);if(q&&visiblePixel(q,p))return h}
 return first
};
// Only the illustrated alternatives are migrated; never overwrite an explicit new outfit.
const oldLooks={
 capy:{Bow:'pet34_1_01_06',Flower:'pet34_1_02_02','Sun hat':'pet34_2_03_04'},
 capy_cream:{Bow:'pet34_1_01_06',Flower:'pet34_1_02_02','Sun hat':'pet34_2_03_04'},
 capy_baby:{Flower:'pet34_3_02_05',Scarf:'pet34_3_02_02'},
 axo_pink:{Bow:'pet34_1_06_07',Flower:'pet34_1_04_05'}
};
let changed=false;
for(let [k,map] of Object.entries(oldLooks)){let prior=saveData.petLooks?.[k],key=map[prior];if(key&&!saveData.petArt34?.[k]&&raster(key)){B.art34.applyLook(k,key);changed=true}}
if(changed)save();
B.quality45={sync,visiblePixel,raster,positions,version:'Polish 45'};
schedule();
})();


/* PORTRAIT 47 — an artwork-first home directory, correctly proportioned scenes,
   a single row header and accessible room thumbnails on phones and tablets. */
(function(){
'use strict';
if(window.__bbPortrait47)return;window.__bbPortrait47=true;
const B=window.BobaBay,app=$('app'),stage=$('stage'),tray=$('tray'),map=E.scenes.get('housemap'),header=app.querySelector('.top');
const mq=matchMedia('(orientation: portrait)');
const style=document.createElement('style');style.id='bb-portrait47-style';style.textContent=
'#app.bb-homehub47 #bb-direct-collapse,#app.bb-homehub47 .bb-suite-entry,#app.bb-homehub47 #bb-art33-header,#app.bb-homehub47 #dock:empty,#app.bb-homehub47 #bb-sub:empty{display:none!important}'+
'#app.bb-homehub47 #location{visibility:visible!important;display:block!important;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:20px}'+
'#app.bb-homehub47 #tray .bb47-room img{object-fit:cover!important;border-radius:11px;object-position:center}'+
'#app.bb-homehub47 #tray .bb47-room span{max-width:none!important;max-height:none!important;overflow:visible!important;line-height:1.14!important;white-space:normal!important}'+
'#app.bb-homehub47 #tray .bb47-room{touch-action:pan-x!important}'+
'#app.bb-homehub47 #tray .bb47-room.bb47-special img{object-fit:contain!important;background:#f2e5f0}'+
'#app.bb-homehub47 #tray .bb47-special{background:#f8edf3!important}'+
'@media (orientation:portrait){'+
'html,body{max-width:100%;overflow-x:hidden}'+
'#app.bb-portrait47{width:100%!important;max-width:100%!important;height:auto!important;min-height:100dvh!important;max-height:none!important;overflow:visible!important;gap:8px!important;padding:max(6px,env(safe-area-inset-top,0px)) max(8px,env(safe-area-inset-right,0px)) max(12px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))!important}'+
'#app.bb-portrait47 .top{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;min-width:0;width:100%!important;max-width:100%;height:46px!important;min-height:46px!important;flex:0 0 46px!important;gap:4px!important;padding:1px 0!important;margin:0!important}'+
'#app.bb-portrait47 .top .topbtn,#app.bb-portrait47.bb-premium-house .top .topbtn:not(#home),#app.bb-portrait47.bb-premium-house #home{min-height:40px!important;height:40px!important;min-width:40px!important;width:40px!important;flex:0 0 40px!important;padding:0!important;border-radius:13px!important;font-size:18px!important;justify-content:center}'+
'#app.bb-portrait47 .top .topbtn span,#app.bb-portrait47 #home .bb-logo-word{display:none!important}'+
'#app.bb-portrait47 #home .bb-logo-icon{width:25px!important;height:31px!important}'+
'#app.bb-portrait47 #location{flex:1 1 0;min-width:0;max-width:100%;font-size:clamp(14px,3.7vw,20px)!important;line-height:1.1!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;text-align:center}'+
'#app.bb-portrait47 #boba-build-version{display:none!important}'+
'#app.bb-portrait47 #stage,#app.bb-portrait47 #stage[data-scene="map"],#app.bb-portrait47.bb-world30-play #stage{flex:0 0 auto!important;width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:var(--bb47-ratio,1.7777778)!important;margin:0!important;align-self:center;border-radius:15px!important}'+
'#app.bb-portrait47 #world{display:block;width:100%!important;height:100%!important;object-fit:contain;touch-action:none}'+
'#app.bb-portrait47 #dock,#app.bb-portrait47 #bb-sub,#app.bb-portrait47 #tray{min-width:0;max-width:100%;flex-shrink:0;overflow-x:auto;overscroll-behavior-x:contain}'+
'#app.bb-portrait47 #dock{min-height:0!important;padding:3px 0!important}'+
'#app.bb-portrait47 #dock:empty,#app.bb-portrait47 #bb-sub:empty,#app.bb-portrait47 #tray:empty{display:none!important}'+
'#app.bb-portrait47.bb-premium-house .top{flex-wrap:wrap;justify-content:flex-start;height:auto!important;min-height:46px!important;flex:0 0 auto!important}'+
'#app.bb-portrait47.bb-premium-house .top #dock{order:20;flex:1 0 100%!important;max-width:100%;max-height:none!important}'+
'#app.bb-portrait47.bb-premium-house .top #bb-world30-quick{order:21;flex:1 0 100%!important;justify-content:center;min-width:0;overflow-x:auto}'+
'#app.bb-portrait47.bb-premium-house .top #bb-world30-quick .bb-world30-control{min-width:54px;min-height:44px}'+
'#app.bb-portrait47.bb-homehub47{gap:10px!important}'+
'#app.bb-portrait47.bb-homehub47 #location{font-size:clamp(16px,4.6vw,24px)!important;font-weight:900!important}'+
'#app.bb-portrait47.bb-homehub47 #tray{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;justify-items:stretch;gap:8px!important;overflow:visible!important;height:auto!important;max-height:none!important;min-height:0!important;background:transparent!important;border:0!important;border-radius:0!important;padding:0!important;scrollbar-width:none}'+
'#app.bb-portrait47.bb-homehub47 #tray .bb47-room{width:100%!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;gap:4px!important;padding:5px 5px 7px!important;border-radius:14px!important;touch-action:manipulation!important;box-shadow:0 2px 5px #9b718119!important}'+
'#app.bb-portrait47.bb-homehub47 #tray .bb47-room img{width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1.55;display:block;border-radius:10px!important}'+
'#app.bb-portrait47.bb-homehub47 #tray .bb47-room span{font-size:clamp(11px,3vw,15px)!important;line-height:1.15!important;min-height:14px}'+
'#app.bb-portrait47.bb-homehub47 #tray .bb47-special img{aspect-ratio:1.55;object-fit:contain!important}'+
'}'+
'@media (orientation:portrait) and (min-width:650px){'+
'#app.bb-portrait47{max-width:880px!important;margin:auto!important;padding-left:16px!important;padding-right:16px!important}'+
'#app.bb-portrait47.bb-homehub47 #tray{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px!important}'+
'#app.bb-portrait47 .top .topbtn{min-width:44px!important;width:44px!important;height:44px!important;flex-basis:44px!important}'+
'}'+
'@media (orientation:portrait) and (max-width:360px){#app.bb-portrait47 .top .topbtn{min-width:36px!important;width:36px!important;height:40px!important;flex-basis:36px!important}#app.bb-portrait47.bb-homehub47 #location{font-size:15px!important}}';
document.head.append(style);
const roomArt=k=>ASSET_MANIFEST['room6_'+k+'_thumb']?'room6_'+k+'_thumb':'room6_'+k;
const rooms=Object.entries(roomDefs).filter(([k])=>k!=='suite'&&k!=='dressing').map(([k,n])=>({id:k,name:n,art:roomArt(k),open:()=>openRoom(k)}));
rooms.push({id:'suite',name:'Boba suite',art:ASSET_MANIFEST.room6_suite_thumb?'room6_suite_thumb':ASSET_MANIFEST.room6_suite?'room6_suite':'approved33_f_01_01',open:()=>B.premium25.openSuite(),special:true},
{id:'dressing',name:'Dressing room',art:'approved33_f_03_02',open:()=>B.wardrobe28.open(),special:true});
function buildDirectory(){
 const cards=rooms.map(r=>{let b=tile(r.name,r.art,r.open);b.classList.add('bb47-room','bb-room-tile');if(r.special)b.classList.add('bb47-special');b.dataset.room47=r.id;return b});
 $('overlay').querySelectorAll('.bb-suite-entry').forEach(el=>el.remove());
 $('dock').replaceChildren();$('bb-sub')?.replaceChildren();tray.replaceChildren(...cards);
 $('location').textContent='My Cosy Home';tray.setAttribute('aria-label','Choose a room');
}
let frame=0,last='';
function fit(){
 if(frame){cancelAnimationFrame(frame);frame=0}
 const portrait=mq.matches,home=E.scene===map;
 app.classList.toggle('bb-portrait47',portrait);app.classList.toggle('bb-homehub47',home);
 if(!home&&tray.getAttribute('aria-label')==='Choose a room')tray.setAttribute('aria-label','Activity choices');
 const ratio=E.W/E.H,signature=[portrait,E.scene?.id,ratio].join('|');
 if(signature!==last){last=signature;stage.style.setProperty('--bb47-ratio',String(ratio));E.resize()}
 return {portrait,home,ratio,stage:stage.getBoundingClientRect()}
}
function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;fit()})}
const enter=map.enter.bind(map);map.enter=function(){enter();buildDirectory();fit()};
const prev=E.go.bind(E);E.go=function(id){let v=prev(id);fit();if(mq.matches)E.resize();queue();return v};
mq.addEventListener?.('change',queue);window.addEventListener('resize',queue);window.visualViewport?.addEventListener('resize',queue);
B.portrait47={fit,rooms:rooms.map(r=>r.id),version:'Portrait 47'};
if(E.scene===map)buildDirectory();fit();
})();


/* TOUCH 49 — let the player see the room, not its editing controls. */
(function(){
'use strict';
const B=window.BobaBay;
const css=document.createElement('style');css.id='bb-touch49-style';css.textContent=
'#app.bb-touch49 #overlay>.bb-tools,#app.bb-touch49 #overlay>.room24-tools,#app.bb-touch49 #bb-direct-basket,#app.bb-touch49 #bb-direct-collapse{display:none!important}'+
'#app.bb-touch49 #bb-home41-actions{position:static!important;transform:none!important;width:100%;min-width:0;display:flex;align-items:center;justify-content:flex-end;gap:5px!important;flex:0 0 auto;min-height:0;padding:0 2px;overflow-x:auto;scrollbar-width:none;z-index:auto;pointer-events:auto!important}'+
'#app.bb-touch49 #bb-home41-actions button{height:42px!important;min-height:42px!important;min-width:44px;flex-shrink:0;padding:4px 11px!important;border-radius:13px!important;font-size:12px!important;font-weight:750!important;white-space:nowrap;box-shadow:none!important}'+
'#app.bb-touch49 #bb-home41-actions .ico{font-size:17px!important}'+
'#app.bb-touch49.bb-direct-moving #bb-home41-actions{visibility:visible!important}'+
'#app.bb-touch49 #dock>button,#app.bb-touch49 #bb-sub>button{flex-shrink:0!important;max-width:none!important;white-space:nowrap!important}'+
'#app.bb-touch49 #dock .bb-art33-entry{width:auto!important;min-width:max-content!important;flex-shrink:0!important;padding:6px 10px!important}'+
'#app.bb-touch49 #bb-premium-carousel .bb-carousel-arrow{display:none!important}'+
'#app.bb-touch49 #bb-premium-carousel{padding:4px!important;gap:0!important}'+
'#app.bb-touch49 #bb-premium-carousel #tray{padding:2px!important;gap:6px!important}'+
'#app.bb-touch49 #tray .tile>span:not(.big){height:auto!important;max-height:25px!important;min-height:24px;white-space:normal!important;overflow:hidden!important;display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.12!important}'+
'@media (orientation:portrait){'+
'#app.bb-touch49.bb-portrait47.bb-premium-house:not(.bb-world30-play) .top{justify-content:space-between!important;gap:5px!important}'+
'#app.bb-touch49.bb-portrait47.bb-premium-house:not(.bb-world30-play) .top #bb-world30-quick{order:0!important;flex:0 0 auto!important;width:auto!important;min-width:0!important;margin-left:0!important;justify-content:center!important}'+
'#app.bb-touch49.bb-portrait47.bb-premium-house:not(.bb-world30-play) .top #bb-world30-quick .bb-world30-control{min-width:48px!important;min-height:40px!important;height:40px!important;padding:3px 8px!important}'+
'#app.bb-touch49.bb-portrait47.bb-premium-house .top #dock{order:20!important;flex:1 0 100%!important;width:100%;min-width:0;max-width:100%;padding:2px 0!important}'+
'#app.bb-touch49.bb-portrait47 #bb-premium-carousel{height:auto!important;min-height:100px!important;max-height:none!important}'+
'#app.bb-touch49.bb-portrait47 #bb-premium-carousel #tray{height:98px!important;min-height:98px!important;max-height:98px!important;align-items:center!important}'+
'#app.bb-touch49.bb-portrait47 #tray .tile{width:96px!important;min-width:96px!important;max-width:96px!important;height:93px!important;min-height:93px!important;max-height:93px!important;padding:4px!important;gap:3px!important}'+
'#app.bb-touch49.bb-portrait47 #tray .tile img{width:86px!important;height:59px!important;max-height:59px!important}'+
'}'+
'@media(orientation:landscape){#app.bb-touch49 #bb-home41-actions{min-height:42px!important}#app.bb-touch49.bb-landscape39 #tray .tile img{height:43px!important;max-height:43px!important}#app.bb-touch49.bb-landscape39 #tray .tile>span:not(.big){min-height:22px;max-height:22px!important}}';
document.head.append(css);if(E.scene===B.house)B.touch49.refresh();
})();


/* MAGIC 51 — large, legible artwork tiles at rest and independently pinchable inventory. */
(function(){
const css=document.createElement('style');css.id='bb-magic51-style';css.textContent=
'#app.bb-potion-shop #tray{height:calc(var(--magic51-h,106px) + 8px)!important;min-height:calc(var(--magic51-h,106px) + 8px)!important;max-height:calc(var(--magic51-h,106px) + 8px)!important;flex:0 0 auto!important;padding:3px 5px!important;gap:7px!important;overflow-x:auto!important;overflow-y:hidden!important;align-items:center!important}'+
'#app.bb-potion-shop #tray .tile{width:var(--magic51-w,114px)!important;min-width:var(--magic51-w,114px)!important;max-width:var(--magic51-w,114px)!important;height:var(--magic51-h,106px)!important;min-height:var(--magic51-h,106px)!important;max-height:var(--magic51-h,106px)!important;flex:0 0 auto!important;padding:3px 5px!important;gap:2px!important;touch-action:none!important}'+
'#app.bb-potion-shop #tray .tile img{width:var(--magic51-img-w,102px)!important;height:var(--magic51-img-h,67px)!important;max-width:100%!important;max-height:var(--magic51-img-h,67px)!important;object-fit:contain!important;flex-shrink:0!important}'+
'#app.bb-potion-shop #tray .tile>span:not(.big){font-size:var(--magic51-font,12px)!important;line-height:1.1!important;max-width:100%!important;max-height:none!important;min-height:0!important;white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}'+
'#app.bb-potion-shop #dock [aria-label="Reset potion shop zoom"]{min-width:max-content!important;flex-shrink:0!important}';
document.head.append(css);
})();
