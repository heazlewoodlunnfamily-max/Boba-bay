/* Boba Bay touch-play upgrade. No tracking, network requests or behaviour scoring. */
(function(){
'use strict';
if(window.BobaTouchVersion)return;
window.BobaTouchVersion='2026-12-22-touch-1';
const q=id=>document.getElementById(id), app=q('app'), tray=q('tray'), dock=q('dock'), canvas=q('world');
const style=document.createElement('style');
style.textContent='#app{max-width:1600px}.top{height:52px;flex:0 0 52px}.topbtn{min-width:48px;min-height:46px}.topbtn:disabled{opacity:.35}#dock{justify-content:flex-start;gap:7px;padding:4px 5px;scrollbar-width:none}#dock::before,#dock::after{display:none}#dock .pill{flex-direction:column;gap:0;min-width:69px;padding:3px 8px;height:58px;font-size:11px;line-height:1.15;border-radius:17px}#dock .pill .ico{font-size:24px}#dock .pill img{width:34px;height:30px;object-fit:contain;pointer-events:none}#tray{gap:7px;padding:6px;min-height:88px;align-items:center;scrollbar-width:none;background:#fffaf5da}#tray .tile{width:91px;height:84px;min-width:75px;padding:3px;border-radius:17px;touch-action:none}#tray .tile img{width:78px;height:57px}#tray .tile span:not(.big){font-size:10px;line-height:1.1}#tray .tool{min-height:50px;min-width:49px}#tray .swatch{width:55px;height:55px;touch-action:manipulation}#stage{max-height:calc(100dvh - 221px)}#stage[data-scene=map]{max-height:calc(100dvh - 119px);width:min(100%,calc((100dvh - 119px)*4/3))}#app[data-catalog=closed] #tray{display:none}#app[data-catalog=closed] #subdock{display:none}#app[data-catalog=closed] #stage:not([data-scene=map]){max-height:calc(100dvh - 126px)}#subdock{display:flex;gap:5px;overflow-x:auto;scrollbar-width:none;flex-shrink:0;padding:2px 5px}#subdock:empty{display:none}#subdock .pill{min-height:44px;font-size:12px;padding:5px 9px}#subdock img{width:29px;height:29px;object-fit:contain}#app[data-subdock=yes][data-catalog=open] #stage{max-height:calc(100dvh - 269px)}#bbghost{position:fixed;z-index:2000;pointer-events:none;width:92px;height:92px;object-fit:contain;transform:translate(-50%,-50%);filter:drop-shadow(0 6px 5px #512f5545)}#bbghost[hidden],#bbUndo[hidden],#bbBasket[hidden],#bbTray[hidden]{display:none}#bbBasket.hot{background:#e4c9f8;outline:3px solid #ac76ce}#stage .story-card{max-height:92%;overflow:auto}@media(max-width:650px){#stage,#stage[data-scene=map],#app[data-subdock=yes][data-catalog=open] #stage{max-height:none;width:100%}#dock .pill{min-width:60px;height:54px}#tray .tile{width:80px;height:76px}#tray .tile img{width:66px;height:50px}#bbUndo,#bbBasket,#bbTray{min-width:40px;padding:4px}}';
document.head.append(style);
let sub=document.createElement('div');sub.id='subdock';sub.setAttribute('aria-label','Collections');tray.before(sub);
let ghost=document.createElement('img');ghost.id='bbghost';ghost.alt='';ghost.hidden=true;document.body.append(ghost);
const top=q('grownups').parentElement;
function topButton(id,icon,label,fn){let b=document.createElement('button');b.id=id;b.className='topbtn';b.type='button';b.textContent=icon;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;top.insertBefore(b,q('quiet'));return b}
let undo=topButton('bbUndo','↶','Undo last change',()=>E.scene?.undo?.()),basket=topButton('bbBasket','▣','Put selected item away',()=>{let s=E.scene,o=s?.selectedObj;if(o)remove(s,o)}),collapse=topButton('bbTray','⌄','Hide or show inventory',()=>{app.dataset.catalog=app.dataset.catalog==='closed'?'open':'closed';collapse.textContent=app.dataset.catalog==='closed'?'⌃':'⌄';collapse.setAttribute('aria-expanded',String(app.dataset.catalog==='open'))});
let dragActive=null;
function cleanGhost(){ghost.hidden=true;ghost.removeAttribute('src');basket.classList.remove('hot');dragActive=null}
function src(k){return window.BAY_EMBED?.[k]||'assets/'+ASSET_MANIFEST[k]?.file}
function picture(b,k){if(!ASSET_MANIFEST[k])return b;let old=b.querySelector('.ico');if(old)old.remove();let im=document.createElement('img');im.src=src(k);im.alt='';b.prepend(im);return b}
function tab(label,icon,key,fn,active=false){return picture(button(label,fn,{icon,active}),key)}
function inRect(e,r){return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
function point(e){if(!inRect(e,canvas.getBoundingClientRect()))return null;let p=E.coords(e);return p.x>=0&&p.x<=E.W&&p.y>=0&&p.y<=E.H?p:null}
function draggable(b,key,drop){
 if(!ASSET_MANIFEST[key])return b;
 let start=null,moved=false,blockClick=false;
 b.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;start={x:e.clientX,y:e.clientY,id:e.pointerId,scene:E.scene};moved=false;blockClick=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>10){if(!moved){ghost.src=src(key);ghost.hidden=false;moved=true;dragActive=key}e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;let p=point(e);if(moved){blockClick=true;if(p&&start.scene===E.scene)drop(p);e.preventDefault()}start=null;cleanGhost();setTimeout(()=>{blockClick=false},350)});
 b.addEventListener('pointercancel',()=>{start=null;cleanGhost()});b.addEventListener('lostpointercapture',()=>{if(start){start=null;cleanGhost()}});
 b.addEventListener('click',e=>{if(blockClick){e.preventDefault();e.stopImmediatePropagation();blockClick=false}},true);return b;
}
const baseControls=controls;
controls=function(title,d=[],t=[]){baseControls(title,d,t);sub.replaceChildren();app.dataset.subdock='no';app.dataset.catalog='open';collapse.textContent='⌄';collapse.setAttribute('aria-expanded','true');let s=E.scene;let edit=s===house||s===lagoon;undo.hidden=!edit;basket.hidden=!edit;collapse.hidden=!t.length;undo.disabled=edit&&!s.history.some(h=>h.room===s.room);basket.disabled=edit&&!s.selectedObj;cleanGhost()};
function refreshTop(s){undo.disabled=!s.history.some(h=>h.room===s.room);basket.disabled=!s.selectedObj}
function remove(s,o,already=false){if(!o)return;if(!already)s.snapshot();let i=s.list().indexOf(o);if(i>=0)s.list().splice(i,1);s.motion.delete(o.id);s.poses.delete(o.id);s.selected=null;save();s.refresh()}
const furnitureCats=['Bedroom','Furniture','Kitchen','Dining','Bathroom','Storage','Rugs','Toys'];
const catArt={Bedroom:'catalog_1_4',Furniture:'classic_catalog_0_1',Kitchen:'classic_catalog_5_3',Dining:'catalog_2_0',Bathroom:'catalog_6_0',Storage:'classic_catalog_4_1',Rugs:'art_home_flower_rug',Toys:'teddy',Lights:'neon_heart',Decor:'potted_palm',People:'ruby',Pets:'capy',Lagoon:'art_pool_ring'};
function isLight(o){return /neon|fairy lights/i.test(defs.get(o.key)?.name||'')}
function wallItem(d){return /neon|window|curtain|fairy light|art print|hanging plant|mirror|wall light|wall shelf/i.test(d.name)}
function slot(d){if(!d)return '';let n=d.name.toLowerCase();if(d.cat==='People'||d.cat==='Pets')return '';for(let [k,r] of [['bed',/\bbed\b|daybed|loft/],['sofa',/sofa|loveseat/],['seat',/chair|beanbag|stool|pouffe|ottoman/],['desk',/desk|vanity/],['wardrobe',/wardrobe/],['storage',/drawers|dresser|sideboard|cabinet|cupboard|bookcase|shelf|storage/],['table',/table|dining set|island/],['fridge',/fridge|refrigerator/],['oven',/oven|stove/],['bath',/bath\b|shower/],['toilet',/toilet/],['rug',/rug/],['window',/window/],['curtain',/curtain/],['neon',/neon/],['lamp',/lamp|pendant|light/],['plant',/plant|flower pot|palm/]])if(r.test(n))return k;return ''}
function targetAt(s,p,filter=()=>true){return [...s.list()].sort((a,b)=>(b.layer||0)*1000+b.y-((a.layer||0)*1000+a.y)).find(o=>filter(o)&&Math.abs(p.x-o.x)<=o.w*.52&&p.y>=o.y-objectHeight(o)-15&&p.y<=o.y+20)}
function place(s,key,p){let d=defs.get(key);if(!d)return;let g=slot(d);let old=g&&targetAt(s,p,o=>slot(defs.get(o.key))===g);if(!old&&s.list().length>=80)return;s.snapshot();let w=d.width;if(old){s.motion.delete(old.id);s.poses.delete(old.id);Object.assign(old,{key,w,off:false,angle:0,flip:false});s.selected=old.id}else{let wall=wallItem(d),rug=d.cat==='Rugs';let o={id:objUid(),key,x:clamp(p.x,w*.20,W-w*.20),y:clamp(p.y+(wall||rug?0:Math.min(65,w*.14)),Math.min(objectHeight({key,w})*.6,450),H-10),w,layer:wall?-2:rug?-3:0,angle:0,flip:false};s.list().push(o);s.selected=o.id;if(s.kind==='lagoon'&&isPet(o))s.splash(o.x,o.y)}save();s.refresh()}
function artAsset(key,name,cat,width,body,sz=[200,160]){let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+sz.join(' ')+'">'+body+'</svg>';BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);ASSET_MANIFEST[key]={file:key+'.svg',size:sz};addDef(key,name,cat,width)}
function neon(key,name,path,col,w=180){let body='<defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'" stroke="'+col+'" stroke-width="24" filter="url(#g)" opacity=".9"/><path d="'+path+'" stroke="'+col+'" stroke-width="12"/><path d="'+path+'" stroke="#fff9ff" stroke-width="4"/></g>';artAsset(key,name,'Lights',w,body)}
neon('touch_neon_heart','Pink neon heart','M100 139 C72 117 20 86 24 49 C28 14 76 12 100 45 C124 12 172 14 176 49 C180 86 128 117 100 139 Z','#ff58bd');
neon('touch_neon_moon','Blue neon moon','M139 19 A66 66 0 1 0 164 125 A58 58 0 0 1 139 19 Z','#55c9ff');
neon('touch_neon_cloud','Purple neon cloud','M44 123 C12 123 9 77 42 68 C40 28 86 13 109 45 C141 20 178 46 168 73 C199 90 183 123 155 123 Z','#c878ff');
neon('touch_neon_star','Gold neon star','M100 13 L122 59 L173 66 L136 102 L145 150 L100 127 L55 150 L64 102 L27 66 L78 59 Z','#ffdc73');
neon('touch_neon_boba','Pink neon boba','M54 51 L146 51 L134 144 L66 144 Z M43 42 Q100 22 157 42 L151 54 L49 54 Z M113 35 L132 8 M80 119 L81 119 M110 125 L111 125 M122 104 L123 104','#ff69cc');
neon('touch_neon_rainbow','Rainbow neon','M22 127 A78 78 0 0 1 178 127 M39 127 A61 61 0 0 1 161 127 M56 127 A44 44 0 0 1 144 127','#ad8bff',230);
for(let [k,n,w] of [['aquarium','Aquarium',190],['headphones','Headphones',92],['tablet','Tablet',110],['cushion','Soft cushion',95],['blanket','Cosy blanket',150],['bowl','Snack bowl',90]])if(ASSET_MANIFEST[k])addDef(k,n,'Toys',w);
for(let [k,n] of [['neon_heart','Heart light'],['neon_boba','Boba light'],['new_neon_star','Star light'],['fairy_lights','Fairy lights']])if(defs.has(k))defs.get(k).cat='Lights';
// Keep the family on the original illustrated capybara design rather than the mismatched vector pets.
if(BAY_EMBED.classic_capy){for(let k of ['capy','capy_baby','capy_cream']){BAY_EMBED[k]=BAY_EMBED.classic_capy;ASSET_MANIFEST[k]={...ASSET_MANIFEST.classic_capy};for(let i=0;i<4;i++){delete ASSET_MANIFEST['pet_'+k+'_walk_'+i];let sw='swim_capy_'+i,pk='pet_'+k+'_swim_'+i;if(BAY_EMBED[sw]){BAY_EMBED[pk]=BAY_EMBED[sw];ASSET_MANIFEST[pk]={...ASSET_MANIFEST[sw]}}}BAY_EMBED['pet_'+k+'_rest']=BAY_EMBED.classic_capy;ASSET_MANIFEST['pet_'+k+'_rest']={...ASSET_MANIFEST.classic_capy}}defs.get('capy').width=192;defs.get('capy_baby').width=125;defs.get('capy_cream').width=185;defs.get('capy').name='Mochi';defs.get('capy_baby').name='Pip';defs.get('capy_cream').name='Honey';defs.get('capy_family').cat='Hidden';defs.get('classic_capy').cat='Hidden'}
const baseSelect=DollScene.prototype.select;
DollScene.prototype.select=function(o){if(isLight(o)){this.snapshot();o.off=!o.off;save()}baseSelect.call(this,o)};
let dragUp=E.up.bind(E);
E.up=function(e){let s=this.scene,a=this.pointer;if(a?.moved&&(s===house||s===lagoon)&&s.drag?.o&&!basket.hidden&&inRect(e,basket.getBoundingClientRect())){let o=s.drag.o,recorded=s.drag.recorded;this.pointer=null;s.drag=null;remove(s,o,recorded);cleanGhost();return}dragUp(e);if(s===house||s===lagoon)refreshTop(s)};
let dragMove=E.move.bind(E);E.move=function(e){dragMove(e);if((this.scene===house||this.scene===lagoon)&&this.pointer?.moved)basket.classList.toggle('hot',inRect(e,basket.getBoundingClientRect()))};
const prevDown=E.down.bind(E),prevTap=DollScene.prototype.tap;
DollScene.prototype.tap=function(p){if(this.kind==='house'&&this.paintPick){let {field,col}=this.paintPick;this.snapshot();this.roomState()[field]=col;this.paintPick=null;save();this.refresh();return}prevTap.call(this,p)};
const oldDraw=DollScene.prototype.draw;
DollScene.prototype.draw=function(c){oldDraw.call(this,c);if(this.kind==='house'&&this.paintPick){let r=this.paintPick.field==='wall'?'Touch a wall':'Touch the floor';rounded(c,32,28,250,52,25,'#fffaf5e8','#d8a6df',3);txt(c,r,157,54,22)}for(let o of this.list())if(this.kind==='house'&&isLight(o)&&o.off){let h=objectHeight(o);oval(c,o.x,o.y-h*.4,o.w*.23,8,'#67556b36')}};
function objectTile(s,d){let b=tile(d.name.replace(/ · (classic|pastel)$/,''),d.key,()=>s.add(d.key));return draggable(b,d.key,p=>place(s,d.key,p))}
function dressTray(s){let o=s.selectedObj;if(!o||!isPerson(o)){return [...defs.values()].filter(d=>d.cat==='People').map(d=>objectTile(s,d))}
 let v=rigLook(o.key,o),t=[],set=(field,value,target=o)=>{if(!target||!isPerson(target))return;s.snapshot();rigSet(target.key,field,value,target);delete target.color;delete target.accessory;save();s.refresh()};
 let tabs=['Outfits','Colours','Shoes','Accessories',...(o.key==='ruby'?['Faces']:[])];s.touchSubs=tabs.map(n=>button(n,()=>{s.dressTab=n;s.refresh()},{active:s.dressTab===n,icon:({Outfits:'👕',Colours:'◉',Shoes:'♧',Accessories:'♡',Faces:'☺'})[n]}));
 let clothing=(label,key,field,value,icon)=>{let b=tile(label,key,()=>set(field,value),icon);return draggable(b,key,p=>{let person=targetAt(s,p,isPerson);if(person)set(field,value,person)})};
 if(s.dressTab==='Outfits')t=RIG_STYLES.map(([k,n])=>clothing(n,'rig_thumb_'+k,'style',k));
 else if(s.dressTab==='Colours')t=RIG_COLORS.map(([n,col],i)=>{let b=button('',()=>set('color',i),{type:'swatch',aria:n,active:v.color===i});b.style.background=col;return b});
 else if(s.dressTab==='Shoes')t=RIG_SHOES.map(([k,n])=>clothing(n,k==='bare'?null:'rig_shoe_'+k,'shoe',k,'♡'));
 else if(s.dressTab==='Faces')t=['auto','happy','excited','curious','focused','silly','worried','upset','apologetic','sleepy','delighted'].map(k=>clothing(k,k==='auto'?null:'rig_head_ruby_'+k,'expression',k,'☺'));
 else t=RIG_ACCESSORIES.map(([k,n])=>{let f=k==='sunglasses'?'face':['heart_bag','backpack'].includes(k)?'bag':'head';return clothing(n,k,f,v[f]===k?null:k)});
 return t}
DollScene.prototype.refresh=function(){
 let s=this,isH=s.kind==='house',cat=s.category,d=[],t=[];s.touchSubs=[];
 const choose=k=>{s.category=k;s.paintPick=null;s.refresh()};
 if(isH){d.push(tab('Rooms','⌂','room6_bedroom_thumb',()=>go('housemap')),tab('Furniture','▤','classic_catalog_0_1',()=>choose(recommendedRoom[s.room]),furnitureCats.includes(cat)),tab('Paint','◉',null,()=>choose('Paint'),cat==='Paint'),tab('Lights','✦','touch_neon_heart',()=>choose('Lights'),cat==='Lights'),tab('Decor','✿','potted_palm',()=>choose('Decor'),cat==='Decor'),tab('People','♡','ruby',()=>choose('People'),cat==='People'),tab('Pets','🐾','capy',()=>choose('Pets'),cat==='Pets'),tab('Dress','👕','rig_thumb_hoodie',()=>choose('Dress'),cat==='Dress'))}
 else d=['Pets','Lagoon','People','Decor'].map(k=>tab(k,'♡',catArt[k],()=>choose(k),cat===k));
 if(isH&&furnitureCats.includes(cat))s.touchSubs=furnitureCats.map(k=>tab(k,'▤',catArt[k],()=>choose(k),k===cat));
 if(cat==='Paint'){
  const paintSwatch=(col,field)=>{let b=button('',()=>{s.paintPick={field,col};s.refresh()},{type:'swatch',aria:field+' '+col,active:s.paintPick?.field===field&&s.paintPick?.col===col});b.style.background=col;return b};
  let a=button('Walls',()=>{s.paintField='wall';s.refresh()},{icon:'▧',active:s.paintField!=='floor'}),b=button('Floor',()=>{s.paintField='floor';s.refresh()},{icon:'▦',active:s.paintField==='floor'});s.touchSubs=[a,b];
  let field=s.paintField||'wall';t=(field==='wall'?colorChoices:floorChoices).map(col=>paintSwatch(col,field));
  t.push(button('Original',()=>{s.snapshot();s.roomState()[field]=null;s.paintPick=null;save();s.refresh()},{icon:'↶'}),button(s.roomState().night?'Day':'Night',()=>{s.snapshot();s.roomState().night=!s.roomState().night;save();s.refresh()},{icon:s.roomState().night?'☀':'☾'}));
 }else if(cat==='Dress')t=dressTray(s);
 else{let all=[...defs.values()].filter(v=>v.cat===cat&&ASSET_MANIFEST[v.key]);if(cat==='Lights')all.sort((a,b)=>Number(b.key.startsWith('touch_'))-Number(a.key.startsWith('touch_')));t=all.map(v=>objectTile(s,v))}
 let o=s.selectedObj;if(o&&cat!=='Dress'&&cat!=='Paint'){
  let tools=[button('','', {type:'tool',aria:'Object tools'})];tools=[];
  if(isPet(o)||isPerson(o)){tools.push(button('',()=>s.moveActor(o,{x:clamp(o.x+220,130,W-130),y:clamp(o.y,500,900)}),{icon:isH?'➜':'≈',type:'tool',aria:isH?'Walk':'Swim'}));if(!isH)tools.push(button('',()=>s.slide(o),{icon:'↘',type:'tool',aria:'Slide'}),button('',()=>s.feed(o),{icon:'♡',type:'tool',aria:'Feed'}));else if(isPerson(o))tools.push(button('',()=>s.sit(o),{icon:'♡',type:'tool',aria:'Sit'}))}
  else tools.push(button('',()=>{s.snapshot();o.w=clamp(o.w*.88,38,650);save();refreshTop(s)},{icon:'−',type:'tool',aria:'Smaller'}),button('',()=>{s.snapshot();o.w=clamp(o.w*1.14,38,650);save();refreshTop(s)},{icon:'+',type:'tool',aria:'Larger'}),button('',()=>{s.snapshot();o.flip=!o.flip;save();refreshTop(s)},{icon:'↔',type:'tool',aria:'Turn'}));
  s.touchSubs.push(...tools);
 }
 controls(isH?roomDefs[s.room]:'Axolotl Lagoon',d,t);sub.replaceChildren(...s.touchSubs);app.dataset.subdock=s.touchSubs.length?'yes':'no';refreshTop(s);
};
// Improve the café's visual order card, drag interactions and press-and-hold pouring.
const cafeRefresh=cafe.refresh,cafeDraw=cafe.draw;
cafe.order=function(){let i=this.guest%guests.length;return{pearl:pearlOptions[i%pearlOptions.length],ice:i%2+1,straw:['#ee83bf','#a6c3ef','#a4cf9f','#edc360'][i%4],strawName:['Pink','Blue','Mint','Gold'][i%4]}};
cafe.refresh=function(){cafeRefresh.call(this);let t=[...tray.querySelectorAll('.tile')];for(let b of t){let lab=b.getAttribute('aria-label');let v=teaFlavours.find(a=>a[0]===lab);let p=pearlOptions.find(a=>a[0]===lab),f=fruitOptions.find(a=>a[0]===lab);let k=v?drinkArt[v[0]]:this.tab==='Pearls & fruit'?(p?.[2]||f?.[2]):null;if(k)draggable(b,k,pt=>{if(pt.x>785&&pt.x<1320&&pt.y<710&&pt.y>210)b.click()})}let d=[...dock.children];for(let b of d){let lab=b.getAttribute('aria-label');let map={Boba:'art_drink_taro',Bakery:'art_cupcake',Flavours:'art_drink_strawberry','Pearls & fruit':'art_pearls_brown',Decorate:'art_cup_star'};if(map[lab])picture(b,map[lab])}};
cafe.draw=function(c){cafeDraw.call(this,c);let g=this.customer,o=this.order();rounded(c,1125,125,508,180,30,'#fff9f3','#d09cdb',4);let a=this.mode==='drink'?drinkArt[g[2]]:foodArt[g[3]];if(a)E.contain(a,1144,145,112,120);txt(c,g[1]+' would like…',1440,155,23);txt(c,this.mode==='drink'?g[2]+' boba':g[3],1440,191,30,'#9b5ca3');if(this.mode==='drink'){E.contain(o.pearl[2],1270,209,54,54);txt(c,o.pearl[0]+' pearls',1393,224,21);txt(c,o.ice+' ice · '+o.strawName.toLowerCase()+' straw',1418,268,22);oval(c,1574,262,9,9,o.straw)}else txt(c,'A little snack, please!',1440,249,23)};
const cafeServe=cafe.serve;
cafe.serve=function(){let o=this.order(),d=this.drink,mode=this.mode,g=this.customer;let ok=d.layers.some(v=>v[0]===g[2])&&d.pearls.includes(o.pearl[1])&&d.ice===o.ice&&d.straw===o.straw;if(this.busy||this.served)return;cafeServe.call(this);if(mode==='drink'&&this.busy){let guest=this.guest;setTimeout(()=>{if(E.scene===this&&this.guest===guest&&this.served)notice(ok?g[1]+': “Just what I wanted. Thank you!”':g[1]+': “Thanks for making me a drink!”')},1050)}};
let hold=null;
function cancelHold(){if(hold){clearTimeout(hold.timer);clearInterval(hold.repeat);hold=null}}
const down0=E.down.bind(E),move0=E.move.bind(E),up0=E.up.bind(E),cancel0=E.cancel.bind(E);
E.down=function(e){down0(e);if(this.scene!==cafe||cafe.mode!=='drink'||cafe.tab==='Pearls & fruit')return;let hit=this.pointer?.hit,m=/^jar(\d+)$/.exec(hit?.id||'');if(!m)return;let v=teaFlavours[+m[1]],p=this.pointer;if(!v)return;hold={p,fired:false};hold.timer=setTimeout(()=>{if(!hold||this.pointer!==p||p.moved)return;hold.fired=true;let run=()=>{if(cafe.drink.layers.length<3&&!cafe.busy&&!cafe.served)cafe.pour(v,hit.x+hit.w/2,hit.y+25)};run();hold.repeat=setInterval(run,760)},300)};
E.move=function(e){move0(e);if(this.pointer?.moved)cancelHold()};
E.up=function(e){if(hold?.fired&&this.pointer===hold.p)this.pointer.moved=true;cancelHold();up0(e)};E.cancel=function(){cancelHold();cleanGhost();cancel0()};
})();
