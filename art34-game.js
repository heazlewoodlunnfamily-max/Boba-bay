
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
function addTopping(col){if(cafe.busy||cafe.served||!cafe.snack||cafe.snack.ready34)return false;cafe.snack.toppings??=[];if(cafe.snack.toppings.length>=18)cafe.snack.toppings.shift();cafe.snack.toppings.push(col);keep();cafe.refresh();return true}
function picture(c,k,x,y,w,h){if(!k)return false;let im=E.load(k);if(!im.complete||!im.naturalWidth)return false;let ar=im.naturalWidth/im.naturalHeight,iw=Math.min(w,h*ar),ih=iw/ar;c.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih);return true}
let pastry0=pastry,cache=new Map();
function glaze(k,col){let id=k+'|'+col;if(cache.has(id))return cache.get(id);let im=E.load(k);if(!im.complete||!im.naturalWidth)return null;let cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;let c=cv.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-in';let g=c.createLinearGradient(0,0,cv.width*.4,cv.height);g.addColorStop(0,'#fff6e7');g.addColorStop(.30,col);g.addColorStop(1,col);c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height);cache.set(id,cv);if(cache.size>60)cache.delete(cache.keys().next().value);return cv}
function renderPastry(c,x,y,d,scale=1){
 let k=d.ready34||d.base34||baseDefault[d.kind],im=k&&E.load(k);if(!im?.complete||!im.naturalWidth)return pastry0(c,x,y,d,scale);
 c.save();c.translate(x,y);c.scale(scale,scale);
 oval(c,0,3,101,18,'#76536c25');oval(c,0,-1,105,27,'#fff9ed','#c2a0b6',2.5);oval(c,0,-3,85,18,'#f2dfe9','#d9b6cb',1.5);
 let w=Math.min(158,120*im.naturalWidth/im.naturalHeight),h=w*im.naturalHeight/im.naturalWidth,top=-h-7;c.drawImage(im,-w/2,top,w,h);
 if(d.iced&&!d.ready34){
  if(d.kind==='Cupcake'){let f=E.load(d.icing34||icingByColor.get(d.icing)||icings[1].key);if(f.complete&&f.naturalWidth){let fw=w*1.04,fh=fw*f.naturalHeight/f.naturalWidth;c.drawImage(f,-fw/2,top+h*.34-fh,fw,fh)}else oval(c,0,top+5,w*.43,23,d.icing||'#f2a6c9')}
  else if(d.kind==='Cookie'||d.kind==='Donut'){let cv=glaze(k,d.icing||'#f2a6c9');if(cv)c.drawImage(cv,-w*.435,top+h*.05,w*.87,h*.82)}
  else{let col=d.icing||'#f2a6c9';oval(c,0,top+6,w*.4,12,col);rounded(c,-w*.37,top+9,w*.74,15,6,col,null)}
 }
 if(!d.ready34){let ts=d.toppings||[],cy=d.kind==='Cupcake'&&d.iced?top-29:d.kind==='Cookie'?top+h*.42:top+17;
  for(let j=0;j<Math.min(75,ts.length*6);j++){let co=ts[j%ts.length],a=j*2.39996,r=9+(j*13%Math.max(10,Math.floor(w*.36)));if(d.kind==='Donut')r=w*.28+j%3*5;c.save();c.translate(Math.cos(a)*r,cy+Math.sin(a)*r*.50);c.rotate(a);if(j%4===0)sparkle(c,0,0,4.5,co);else rounded(c,-2.8,-5.5,5.6,11,2.7,co,'#85566c35',.7);c.restore()}
 }c.restore()
}
pastry=renderPastry;
let filter='All',page=0,drag=null;
const toppings=[['Stars','#f7cc69'],['Hearts','#ef9ac3'],['Rainbow','#a5d9e9'],['Sugar','#fff7e7'],['Lavender sprinkles','#c5a1e7'],['Mint pearls','#b3d9b7'],['Chocolate chips','#99654f'],['Strawberry bits','#f08ba4'],['Gold sparkle','#f2d092'],['Blueberry pearls','#9bb5e7']];
function tab(k){cafe.tab=k;filter='All';page=0;cafe.refresh()}
function listFood(){return (cafe.tab==='Finished'?ready:bases).filter(d=>filter==='All'||category(d)===filter)}
const work=p=>p&&p.x>=620&&p.x<=1250&&p.y>=335&&p.y<=840;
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
 else if(this.tab==='Sprinkles')t=toppings.map(([n,col])=>{let b=button(n,()=>addTopping(col),{type:'tile',aria:n});b.style.background=col;return wire(b,'magic_ingredient_stars',p=>{if(work(p))addTopping(col)})});
 else{let finished=this.tab==='Finished';if(!finished)this.tab='Pastries';t.push(...['All','Cupcakes','Cookies','Macarons','Cakes','Pastries'].map(k=>button(k,()=>{filter=k;page=0;this.refresh()},{active:filter===k,aria:'Bakery '+k})));for(let a of listFood()){let use=()=>finished?chooseReady(a):chooseBase(a),b=tile(a.name,a.key,use);b.dataset.bakery34=a.key;t.push(wire(b,a.key,p=>{if(work(p))use()}))}}
 controls('Boba Café · Bakery',d,t)
};
cafe.exit=function(){drag=null;app.classList.remove('bb-bakery34');exit0()};
function dragHit(id,x,y,w,h,k,apply,drop){E.hit(id,x,y,w,h,apply,{start:p=>{drag={key:k,p}},move:(p,a)=>{if(a.moved)drag={key:k,p}},end:(p,a)=>{drag=null;if(a.moved)drop(p)},cancel:()=>{drag=null}})}
function drawShelf(c){
 rounded(c,90,250,510,570,30,grad(c,90,250,0,570,['#fff4e1','#e6c4db']),'#c29bbd',4);rounded(c,109,275,472,525,23,'#f4e2ea','#cba8c4',3);
 let icing=cafe.tab==='Frosting',sprinkle=cafe.tab==='Sprinkles',finished=cafe.tab==='Finished',list=icing?icings:sprinkle?toppings.map(([name,color])=>({name,color,key:'magic_ingredient_stars'})):listFood(),pages=Math.max(1,Math.ceil(list.length/9));page=clamp(page,0,pages-1);
 txt(c,icing?'Icing counter':sprinkle?'Sprinkle jars':finished?'Bakery display':'Ready to decorate',345,300,27,'#87577a');
 for(let row=0;row<3;row++){let y=333+row*137;rounded(c,124,y+108,440,13,5,'#eed5bb','#ba9696',2)}
 for(let [i,d] of list.slice(page*9,page*9+9).entries()){let x=132+i%3*147,y=323+Math.floor(i/3)*137,apply=()=>icing?applyIcing(d):sprinkle?addTopping(d.color):finished?chooseReady(d):chooseBase(d);
 if(sprinkle){rounded(c,x+32,y+8,75,86,15,d.color,'#bd9ab7',2);rounded(c,x+28,y+4,83,17,7,'#f5dce9','#bd9ab7',2)}else picture(c,d.key,x+4,y+2,133,99);
 txt(c,d.name.length>20?d.name.slice(0,19)+'…':d.name,x+70,y+117,15);dragHit('bakery34-item-'+i,x,y,141,128,d.key,apply,p=>{if(work(p))apply()})}
 if(pages>1){rounded(c,135,758,118,33,14,'#fff7eb','#d0aacc',2);txt(c,'‹',194,774,28);E.hit('bakery34-prev',135,758,118,33,()=>{page=(page+pages-1)%pages});rounded(c,444,758,118,33,14,'#fff7eb','#d0aacc',2);txt(c,'›',503,774,28);E.hit('bakery34-next',444,758,118,33,()=>{page=(page+1)%pages})}
}
cafe.draw=function(c){if(this.mode!=='snack')return draw0(c);
 let d=this.snack||{kind:'Cupcake',toppings:[]},a=this.anim,g=this.customer;
 E.cover('cafe_master');drawRig(E,'ruby',832,505,410,{...rigLook('ruby'),style:'apron'},{pose:a?.type==='bake'?'reach':'idle'});E.cover('cafe_counter_front');drawShelf(c);
 rounded(c,640,472,566,329,32,grad(c,640,472,0,329,['#fff9eb','#eed3e6']),'#c7a2c5',4);
 txt(c,d.ready34?'Ready to serve':d.base34?'Decorate your pastry':d.baked?'Decorate your treat':'Your pastry',923,495,25,'#865575');
 let x=927,y=750;if(a?.type==='serve'){x+=(1367-x)*ease(a.p);y+=(670-y)*ease(a.p)}if(this.served){x=1367;y=670}
 renderPastry(c,x,y,d,1.75);
 if(!this.served){let tap=()=>{if(!d.baked&&!d.ready34)this.bake();else if(!d.ready34)tab('Frosting')};dragHit('bb23-decorate',645,510,554,282,d.ready34||d.base34||baseDefault[d.kind],tap,p=>{if(p.x>1260&&p.y>410)this.serve()})}
 rounded(c,1199,360,187,197,23,'#e2c2df','#ba91c2',3);txt(c,'Oven',1292,384,23);rounded(c,1214,412,158,100,15,a?.type==='bake'?'#ffc985':'#9d79ad','#bc9bc5',3);txt(c,'♨',1293,459,37,'#fff5ea');E.hit('bb23-oven',1199,360,187,197,()=>this.bake());
 rounded(c,1183,82,446,223,29,'#fff8ee','#d0add1',3);
 if(this.freePlay)txt(c,g[1]+' ♡',1405,119,29);else{let want=ready.filter(q=>foodKind(q)===g[3]),q=want[(this.guest*7+2)%want.length]||byKey.get(finishedDefault[g[3]])||ready[0];txt(c,g[1]+' would love…',1405,114,25);picture(c,q.key,1194,132,162,141);txt(c,q.name.length>22?q.name.slice(0,21)+'…':q.name,1479,185,23)}
 let gh=isPerson({key:g[0]})?330:265,shift=(this.guestDeparture?.()||0)+(a?.type==='arrive'?(1-ease(a.p))*140:0);oval(c,1470+shift,785,90,14,'#8b60772b');if(hasRig(g[0]))drawRig(E,g[0],1470+shift,785,gh,rigLook(g[0]),{flip:true,pose:shift?'walk':this.served?'wave':'idle'});else E.sprite(g[0],1470+shift,785,gh,{flip:true});E.hit('bb23-serve',1390,435,275,365,()=>this.serve());
 if(drag&&E.pointer?.moved)picture(c,drag.key,drag.p.x-68,drag.p.y-72,136,144)
};
B.art34={items,animals,ready,bases,icings,applyLook,openAlbum,chooseBase,chooseReady,applyIcing,addTopping,renderPastry,petArt,installed:true,version:'Artwork 34'};
E.preload([...Object.values(baseDefault),...icings.map(d=>d.key),...Object.values(petArt).flat()]).catch(()=>{});
if(E.scene===cafe)cafe.refresh();else if(E.scene===house)house.refresh();else if(E.scene===cloud)cloud.refresh();
})();
