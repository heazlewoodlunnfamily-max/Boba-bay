/* Boba Bay: touch-first play update. */
(function(){
'use strict';
const ruby=defs.has('ruby')?'ruby':'lola';
const origControls=controls;
const css=document.createElement('style');
css.textContent='#app{max-width:1600px}#dock{justify-content:flex-start;gap:7px;scroll-padding:10px}#dock:before,#dock:after{display:none}#tray{touch-action:pan-x;min-height:90px;gap:8px}#tray .tile{width:93px;height:82px;border-radius:17px;background:#fff9f6}#tray .tile img{width:80px;height:56px}#tray .tile span{font-size:12px}#tray .tile .big{font-size:31px}#stage{max-height:calc(100dvh - 218px)}.quicktools{position:absolute;top:10px;right:10px;display:flex;gap:6px;flex-wrap:wrap;max-width:78%;justify-content:flex-end}.quicktools button{min-height:42px;padding:7px 10px;background:#fffaf4ed}.quicktools .ico{font-size:20px}.dragghost{position:fixed;z-index:9999;pointer-events:none;object-fit:contain;width:115px;height:115px;transform:translate(-50%,-50%);filter:drop-shadow(0 4px 7px #57305255)}.bay-card{position:absolute;left:50%;top:6%;transform:translateX(-50%);width:min(90%,570px);max-height:88%;overflow:auto;background:#fff8f4f7;border:3px solid #d79bd9;border-radius:24px;padding:14px;box-shadow:0 8px 0 #774f8c30;text-align:center}.bay-card h2{margin:0 0 8px;font-size:22px}.bay-card p{margin:7px 0;line-height:1.3}.bay-card .row{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:8px}.bay-card .pill{white-space:normal}.bay-card .close{float:right;padding:6px 12px;min-height:44px}.quicktools .hint{background:#fff9ed;padding:6px 10px;border-radius:12px;font-size:12px;align-self:center}@media(max-width:650px){#stage{max-height:none}#tray{min-height:70px}#tray .tile{width:76px;height:68px}#tray .tile img{height:44px;width:64px}.quicktools{top:4px;right:4px}.quicktools button{padding:4px 7px;min-height:36px;font-size:11px}.bay-card{padding:8px}.bay-card h2{font-size:17px}.bay-card p{font-size:13px}}';
document.head.append(css);
function asset(key,body,w,h){let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};window.BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(key);}
const path=(d,fill,stroke='#85523c',sw=3.7)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round"/>';
const el=(x,y,rx,ry,fill,stroke='none',sw=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
// One shared capybara silhouette, with a broad blunt nose, tiny round ears, stocky legs and subtle fur.
function capyArt(tone='honey',baby=false,mode='idle',frame=0,dec=''){
let sets={honey:['#f6c584','#c98a50','#97603e','#a96f4a'],gold:['#e8b274','#ba7945','#87553b','#985f3d'],cream:['#f6d8a6','#d6a46c','#aa7750','#b17f56']},col=sets[tone],out='<defs><linearGradient id="fur" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="'+col[0]+'"/><stop offset="1" stop-color="'+col[1]+'"/></linearGradient><radialGradient id="head" cx=".4" cy=".25" r=".85"><stop stop-color="'+col[0]+'"/><stop offset="1" stop-color="'+col[1]+'"/></radialGradient><linearGradient id="nose"><stop stop-color="'+col[1]+'"/><stop offset="1" stop-color="'+col[3]+'"/></linearGradient></defs>';
let swimming=mode==='swim',rest=mode==='rest',step=mode==='walk'?[-10,0,10,0][frame]:0,dy=swimming?[-2,1,3,0][frame]:0;
out+='<g transform="translate(0 '+dy+')" stroke-linecap="round" stroke-linejoin="round">';
if(!swimming){out+=el(205,258,143,12,'#754b3922');out+=path('M100 207 Q99 239 '+(92+step)+' 248 Q78 259 101 262 L128 261 Q139 254 137 225 M256 215 Q251 240 '+(246-step)+' 250 Q237 264 266 263 L287 260 Q296 251 290 223',col[2],col[2],3.2);}
out+=path(rest?'M41 201 C42 154 85 126 151 128 C206 128 252 146 283 180 C314 221 272 246 185 247 C104 253 46 239 41 201 Z':'M44 190 C37 142 64 96 120 83 C171 72 217 97 247 122 C282 151 293 193 277 220 C259 250 199 255 143 248 C84 245 51 229 44 190 Z','url(#fur)',col[2],4.5);
if(!swimming&&!rest){out+=path('M111 194 Q113 219 '+(112-step)+' 246 Q103 258 123 262 Q147 266 154 258 L163 223','url(#fur)',col[2],3.4);out+=path('M252 190 Q252 225 '+(247+step)+' 248 Q242 263 267 264 Q286 264 291 253 L296 218','url(#fur)',col[2],3.4);out+=path('M120 255 l0 5 M129 255 l0 6 M265 257 l0 6 M274 256 l0 6','none',col[2],2.2);}
out+=path('M210 109 C206 78 222 57 244 53 Q263 48 277 64 C309 57 335 69 346 91 Q365 101 366 124 L366 157 C365 181 343 194 313 190 L299 214 Q275 231 240 209 C218 191 209 150 210 109 Z','url(#head)',col[2],4.3);
out+=path('M224 73 C207 57 215 37 232 38 Q250 40 249 61 L239 75 Z',col[1],col[2],3.6)+el(232,53,8,10,col[2]);out+=path('M293 66 Q292 45 308 46 Q324 46 324 66 L313 73 Z',col[1],col[2],3.5);
out+=path('M317 105 Q337 93 351 102 Q368 115 367 145 Q365 164 350 172 Q325 177 312 161 Q305 143 317 105 Z','url(#nose)',col[2],2.5);
out+=path('M346 111 Q352 108 357 115 M349 119 Q353 117 356 121 M352 127 Q352 139 346 147 Q337 150 330 147','none','#68432e',3.1);
out+=rest?path('M258 107 Q269 117 280 107','none','#633e30',4):el(268,109,6.7,baby?8.8:6.2,'#513429')+el(266,107,2,2,'#fff4df');
out+=el(286,135,15,7,'#e89e8066');
for(let i=0;i<17;i++){let x=64+(i*29%140),y=116+(i*17%95);out+=path('M'+x+' '+y+' q5 -4 10 -3','none',i%3===0?'#fff1ca88':col[2]+'38',2.1)}
if(dec==='orange'){out+=el(275,51,22,15,'#f8a53c','#b97836',2.7)+el(267,46,7,3,'#ffe29c');out+=path('M275 38 Q280 24 295 31 Q286 41 275 38 Z','#6d9c46','#567d42',2.4)}
if(dec==='flower'){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;out+=el(244+Math.cos(a)*12,53+Math.sin(a)*12,10,10,'#f9c2d7','#b96e90',1.6)}out+=el(244,53,7,7,'#ffdb79','#d4a05c',1.6)}
if(swimming){out+=path('M32 221 Q68 206 106 221 T181 221 T256 221 T334 221 T386 221 L386 267 Q345 279 302 267 T214 267 T126 267 T32 267 Z','#8ddcf18a','#ecffff',3.5);out+=path('M43 249 Q81 234 120 249 M220 248 Q261 237 300 248 M308 229 Q343 218 375 230','none','#f2ffff',3);for(let j=0;j<4;j++)out+=el(45+j*19,211-(j%2)*8,4,5,'#e6fdff')}
return out+'</g>';
}
guests.forEach(g=>{if(g[0]==='capy')g[1]='Moochi'});
const capies=[['capy','gold',false,'orange','Moochi',245],['capy_baby','honey',true,'','Pip',165],['capy_cream','cream',false,'flower','Honey',240]];
for(let [key,t,b,dec,name,w] of capies){asset(key,capyArt(t,b,'idle',0,dec),400,280);addDef(key,name+' · capybara','Pets',w);for(let m of ['walk','swim'])for(let i=0;i<4;i++)asset('pet_'+key+'_'+m+'_'+i,capyArt(t,b,m,i,dec),400,280);asset('pet_'+key+'_rest',capyArt(t,b,'rest',0,dec),400,280);}
const unique=(a,tag)=>a.replace(/id="(fur|head|nose)"/g,(_,k)=>'id="'+k+tag+'"').replace(/url\(#(fur|head|nose)\)/g,(_,k)=>'url(#'+k+tag+')');asset('capy_family','<g transform="translate(2 0) scale(.72)">'+unique(capyArt('gold',false,'idle',0,'orange'),'a')+'</g><g transform="translate(255 4) scale(.72)">'+unique(capyArt('cream',false,'idle',0,'flower'),'b')+'</g><g transform="translate(192 117) scale(.46)">'+unique(capyArt('honey',true,'idle',0,''),'c')+'</g>',560,255);
asset('classic_capy',capyArt('gold',false,'idle',0,''),400,280);
function neon(key,name,d,w,h,col,extra=''){let body='<defs><filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter></defs><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'" stroke="'+col+'" stroke-width="19" opacity=".85" filter="url(#g)"/><path d="'+d+'" stroke="'+col+'" stroke-width="10"/><path d="'+d+'" stroke="#fff4fd" stroke-width="3.5"/>'+extra+'</g>';asset(key,body,w,h);addDef(key,name,'Neon',Math.min(260,w*1.3))}
neon('bay_neon_heart','Pink heart','M90 153 C62 128 18 94 18 57 C18 10 71 6 90 44 C114 4 161 14 163 56 C167 91 119 132 90 153 Z',182,172,'#ff4eb6');
neon('bay_neon_star','Gold star','M90 13 L113 62 L167 69 L128 107 L137 159 L90 135 L43 159 L52 107 L13 69 L67 62 Z',180,176,'#ffd867');
neon('bay_neon_moon','Lavender moon','M126 18 C74 19 45 63 52 108 C59 151 104 166 142 144 C95 140 79 97 91 63 Q102 35 126 18 Z',180,180,'#bc80ff');
neon('bay_neon_boba','Boba light','M35 64 H147 L128 160 Q93 172 54 160 Z M29 64 V51 Q90 24 153 51 V64 M111 39 L126 10 L140 15 L127 42 M66 121 h.1 M92 140 h.1 M119 120 h.1',182,180,'#ff86d6');
neon('bay_neon_cloud','Blue cloud','M38 142 Q3 139 12 105 Q20 79 49 87 Q54 39 98 40 Q132 39 142 74 Q178 70 179 104 Q190 144 152 142 Z',200,175,'#71ddff');
neon('bay_neon_rainbow','Rainbow light','M20 132 Q20 24 100 24 Q180 24 180 132 M39 132 Q39 44 100 44 Q161 44 161 132 M59 132 Q59 64 100 64 Q141 64 141 132',200,155,'#fc96de','<path d="M30 132 Q30 34 100 34 Q170 34 170 132" stroke="#ffeb79" stroke-width="5"/><path d="M49 132 Q49 54 100 54 Q151 54 151 132" stroke="#83eddd" stroke-width="5"/>');
neon('bay_neon_axo','Axolotl light','M54 90 Q40 65 18 48 Q5 72 37 99 M48 111 Q12 96 12 122 Q23 139 49 135 M147 90 Q160 65 182 48 Q195 72 163 99 M152 111 Q188 96 188 122 Q177 139 151 135 M44 113 C44 52 156 52 156 113 C156 175 44 175 44 113 Z M77 108 h.1 M124 108 h.1 M93 123 q7 8 14 0',200,175,'#f995ec');
function spriteTile(label,key,fn,icon){return tile(label,key,fn,icon)}
const oldHouseRefresh=house.refresh.bind(house);
const groups={Furniture:['Bedroom','Furniture','Kitchen','Dining','Bathroom','Storage'],Decor:['Decor','Lights','Rugs'],Fun:['Toys','Lagoon'],Neon:['Neon'],People:['People'],Pets:['Pets']};
function put(h,key,p,replace){let d=defs.get(key);if(!d)return;let o=replace?h.selectedObj:null;if(o&&(isPerson(o)||isPet(o)||d.cat==='People'||d.cat==='Pets'))o=null;if(o){h.snapshot();o.key=key;o.w=d.width;o.layer=d.cat==='Neon'||/neon|window|curtain|hanging|mirror|art print/i.test(d.name)?-2:d.cat==='Rugs'?-3:0;h.swapMode=false;save();h.refresh();return}if(!p){h.add(key);return}if(h.list().length>=80)return;h.snapshot();let wall=d.cat==='Neon'||/neon|window|fairy lights|art print|hanging|mirror/i.test(d.name);let a={id:objUid(),key,x:clamp(p.x,50,W-50),y:clamp(p.y,100,H-10),w:d.width,layer:wall?-2:d.cat==='Rugs'?-3:0,angle:0,flip:false};h.list().push(a);h.selected=a.id;save();h.refresh();}
function dragTile(h,d){let didDrag=false,b=tile(d.name,d.key,()=>{if(!didDrag)put(h,d.key,null,h.swapMode);didDrag=false});b.style.touchAction='pan-x';let drag=null,ghost=null;const clear=()=>{ghost?.remove();ghost=null;drag=null};b.addEventListener('pointerdown',e=>{didDrag=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY};});b.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!ghost&&drag.y-e.clientY>13&&Math.abs(e.clientX-drag.x)<80){didDrag=true;try{b.setPointerCapture(e.pointerId)}catch{};ghost=document.createElement('img');ghost.className='dragghost';ghost.src=window.BAY_EMBED[d.key]||'assets/'+ASSET_MANIFEST[d.key].file;document.body.append(ghost)}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';e.preventDefault()}});b.addEventListener('pointerup',e=>{if(ghost){let r=$('world').getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)put(h,d.key,E.coords(e),h.swapMode);e.preventDefault()}clear()});b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);return b}
house.refresh=function(){if(['Paint','Dress'].includes(this.category)){oldHouseRefresh();return}
let g=Object.keys(groups).find(k=>groups[k].includes(this.category))||'Furniture';if(groups[this.category])g=this.category;
let dock=[button('Rooms',()=>go('housemap'),{icon:'⌂'}),...Object.keys(groups).map((k,i)=>button(k,()=>{this.category=k;this.refresh()},{icon:['🛋','🌿','🧸','✧','♡','🐾'][i],active:k===g})),button('Paint',()=>{this.category='Paint';oldHouseRefresh()},{icon:'◉'}),button('Dress',()=>{this.category='Dress';oldHouseRefresh()},{icon:'👕'})];
let items=[...defs.values()].filter(d=>groups[g].includes(d.cat)&&ASSET_MANIFEST[d.key]);let rec=recommendedRoom[this.room];if(g==='Furniture')items.sort((a,b)=>(b.cat===rec)-(a.cat===rec));
if(g==='Pets')items=items.filter(d=>d.key!=='classic_capy');
if(g==='Pets')items.sort((a,b)=>(b.key.startsWith('capy')?1:0)-(a.key.startsWith('capy')?1:0));
if(g==='Neon')items.sort((a,b)=>a.name.localeCompare(b.name));
controls('My Cosy Home · '+roomDefs[this.room],dock,items.map(d=>dragTile(this,d)));
let q=document.createElement('div');q.className='quicktools';q.append(button('Undo',()=>this.undo(),{icon:'↶'}));
let o=this.selectedObj;if(o){q.append(button(this.swapMode?'Choose new item':'Swap',()=>{this.swapMode=!this.swapMode;this.refresh()},{icon:'↔',active:this.swapMode}),button('Remove',()=>{this.snapshot();this.list().splice(this.list().indexOf(o),1);this.selected=null;this.swapMode=false;save();this.refresh()},{icon:'×'}));if(isPerson(o)){q.append(button('Dress',()=>{this.category='Dress';oldHouseRefresh()},{icon:'👕'}),button('Sit',()=>this.sit(o),{icon:'♡'}))}else if(isPet(o))q.append(button('Rest',()=>{this.poses.set(o.id,'rest')},{icon:'☾'}));else q.append(button('−',()=>{this.snapshot();o.w=clamp(o.w*.86,38,650);save()},{aria:'Smaller'}),button('+',()=>{this.snapshot();o.w=clamp(o.w*1.16,38,650);save()},{aria:'Larger'}),button('Turn',()=>{this.snapshot();o.flip=!o.flip;save()},{icon:'↔'}))}
$('overlay').append(q);
};
const houseEnter=house.enter.bind(house);house.enter=function(){this.swapMode=false;houseEnter()};const houseSelect=house.select.bind(house);house.select=function(o){this.swapMode=false;houseSelect(o)};
// Larger cafe ingredients and visible rising liquid.
const originalCup=drawCup;
drawCup=function(c,x,y,d,scale=1,opts={}){c.save();c.translate(x,y);c.scale(scale,scale);const p=new Path2D('M -95 -235 L -72 -18 Q -70 0 -52 1 L 52 1 Q 70 0 72 -18 L 95 -235 Z');let l=d.layers||[],f=clamp((l.length+(opts.pour||0))/3,0,1),fill=f*221;
oval(c,0,7,90,14,'#55304b32');c.fillStyle='#fff8edbb';c.fill(p);c.strokeStyle='#9c729d';c.lineWidth=4;c.stroke(p);
c.save();c.clip(p);let colors=l.map(v=>v[1]);if(opts.pour)colors.push(opts.color||'#f4c8d9');if(d.mixed&&colors.length)colors=[mixHex(colors)];if(colors.length){let hh=fill/colors.length;colors.forEach((col,i)=>{c.fillStyle=grad(c,-90,-fill,180,fill,[col,col+'cf',col]);c.fillRect(-100,-6-(i+1)*hh,200,hh+1)});oval(c,0,-6-fill,93,11,colors[colors.length-1])}for(let i=0;i<(d.pearls||[]).length*9;i++){let xx=-54+i*41%108,yy=-16-i*21%54;oval(c,xx,yy,9,9,d.pearls[i%d.pearls.length],'#79566a',1.4);oval(c,xx-3,yy-3,3,2,'#ffffffaa')}for(let i=0;i<(d.fruit||[]).length*3;i++){let xx=-48+i*37%96,yy=-18-Math.min(fill*.75,40+i*29%90);rounded(c,xx-10,yy-10,20,20,5,d.fruit[i%d.fruit.length],'#ad729044',1.5)}for(let i=0;i<(d.ice||0)*3;i++){let xx=-60+i*43%120,yy=-Math.max(20,fill-12)+i%3*14;rounded(c,xx,yy,24,25,5,'#eaf9ffbb','#fff',2)}c.fillStyle=grad(c,-95,0,190,0,['#ffffff0a','#ffffff55','#ffffff08','#ffffff40']);c.fillRect(-100,-244,200,250);c.restore();
oval(c,0,-235,96,15,'#fff7f5ce','#9c729d',3.5);if(f>.96&&colors.length)oval(c,0,-234,85,10,colors.at(-1),'#fff5',1);
if(d.cream){for(let i=0;i<4;i++)oval(c,0,-240-i*12,67-i*12,15,'#fff4d9','#c5a4bc',2);oval(c,0,-289,11,12,'#ef88b7','#af6595',2)}
if(d.straw){c.save();c.translate(38,-218);c.rotate(.23);rounded(c,-9,-119,18,157,8,d.straw,'#986d98',2.5);for(let j=0;j<6;j++)rounded(c,-7,-112+j*23,14,6,2,'#ffffff88',null);c.restore()}
if(d.sealed)oval(c,0,-236,99,17,grad(c,0,-255,0,40,['#fff9ff','#d9b9ec']),'#a981b6',3);
if(d.sticker){rounded(c,-36,-132,72,66,18,'#fff8ef','#d4abd5',2.5);if(d.sticker==='axo')E.contain('axo_pink',-31,-127,62,55);else txt(c,d.sticker,0,-100,40,'#b771b3')}
c.restore();};
const oldPour=cafe.pour.bind(cafe),oldServe=cafe.serve.bind(cafe),oldCafeDraw=cafe.draw.bind(cafe);
cafe.pour=function(v,x=410,y=370){if(this.drink?.layers.length>=3){notice('A full cup! Add toppings or serve.');return}oldPour(v,x,y)};
function orderFor(g,i){return {flavour:g[2],pearl:pearlOptions[i%pearlOptions.length],fruit:fruitOptions[(i+1)%fruitOptions.length],ice:i%3!==0,straw:['#ee83bf','#a6c3ef','#a4cf9f','#edc360'][i%4],snack:g[3],cream:i%3===0}}
cafe.order=function(){return orderFor(this.customer,this.guest%guests.length)};
cafe.serve=function(){if(this.mode!=='drink'){oldServe();return}if(this.busy||this.served)return;if(!this.drink.layers.length){notice('Choose a flavour to make a drink.');return}let g=this.customer,o=this.order(),d=this.drink,missing=[];if(!d.layers.some(v=>v[0]===o.flavour))missing.push(o.flavour);if(!d.pearls.includes(o.pearl[1]))missing.push(o.pearl[0]+' pearls');if(!d.fruit.includes(o.fruit[1]))missing.push(o.fruit[0]);if(o.ice&&!d.ice)missing.push('ice');if(o.cream&&!d.cream)missing.push('cream');if(d.straw!==o.straw)missing.push('my straw colour');this.busy=true;this.anim={type:'serve',p:0};E.tween(800,p=>{if(this.anim)this.anim.p=p},()=>{this.anim=null;this.busy=false;this.served=true;this.refresh();notice(missing.length?g[1]+': “Thanks! I was thinking of '+missing[0]+'. Could we try that next time?”':g[1]+': “That is just what I wanted! Thank you.”')})};
const oldCafeRefresh=cafe.refresh.bind(cafe);
cafe.refresh=function(){oldCafeRefresh();let d=$('dock');d.replaceChildren(button('Boba',()=>this.switchMode('drink'),{icon:'🧋',active:this.mode==='drink'}),button('Bakery',()=>this.switchMode('snack'),{icon:'🍩',active:this.mode==='snack'}),...((this.mode==='drink'?['Flavours','Pearls & fruit','Decorate']:['Pastries','Frosting','Sprinkles']).map(k=>button(k,()=>{this.tab=k;this.refresh()},{active:this.tab===k,icon:k==='Decorate'?'♡':k==='Flavours'?'◉':''}))),button(this.mode==='drink'?'Mix':'Bake',()=>this.mode==='drink'?this.mix():this.bake(),{icon:'↻'}),...(this.mode==='drink'?[button('Seal',()=>this.seal(),{icon:'♡'})]:[]),button(this.served?'Next visitor':'Serve',()=>this.served?this.next():this.serve(),{icon:'➜'}),button('New cup',()=>{if(!this.busy){this.mode==='drink'?this.newDrink():this.newSnack();this.refresh()}},{icon:'+'}));
if(this.mode==='drink'&&this.tab==='Flavours'){let t=$('tray');t.replaceChildren(...teaFlavours.map(v=>{let b=tile(v[0],drinkArt[v[0]],()=>this.pour(v), '🧋');b.style.background=v[2];return b}),button('More jars',()=>{this.jarPage=1-(this.jarPage||0);notice('More flavours on the bench.')},{icon:'➜'}))}
};
function orderCard(c,scene){let g=scene.customer,o=scene.order();rounded(c,1164,94,484,256,25,'#fffbf5f6','#c693d5',4);txt(c,g[1]+'’s order',1406,125,31,'#734080');if(scene.mode==='snack'){E.contain(foodArt[g[3]]||'art_macarons',1200,150,122,95);txt(c,g[3],1450,194,35);return}let cols=[['Milk tea',o.flavour,drinkArt[o.flavour]],['Pearls',o.pearl[0],o.pearl[2]],['Fruit',o.fruit[0],o.fruit[2]]];for(let i=0;i<3;i++){let x=1245+i*160;E.contain(cols[i][2]||'art_cup_clear',x-42,145,84,69);txt(c,cols[i][1],x,229,21)}txt(c,o.ice?'Ice ✓':'No ice',1245,274,22);txt(c,o.cream?'Cream ✓':'No cream',1400,274,22);rounded(c,1512,247,19,43,8,o.straw,'#bd96c9',2);txt(c,'Straw',1542,305,21);txt(c,'Snack: '+o.snack,1404,325,22);}
cafe.draw=function(c){if(this.mode!=='drink'){oldCafeDraw(c);orderCard(c,this);return}E.cover('cafe_master');let a=this.anim,g=this.customer;
drawRig(E,ruby,812,594,383,{...rigLook(ruby),style:'apron'},{pose:a&&['pour','mix','seal','serve'].includes(a.type)?(a.type==='serve'?'carry':'reach'):'idle'});E.cover('cafe_counter_front');
let opts=this.tab==='Pearls & fruit'?[...pearlOptions.map(v=>[v[0],v[1],v[2],'pearls']),...fruitOptions.map(v=>[v[0],v[1],v[2],'fruit'])]:teaFlavours.map(v=>[v[0],v[1],v[2],'flavour',v]);let pg=this.jarPage||0;let count=this.tab==='Pearls & fruit'?5:4;let shown=opts.slice(pg*count,pg*count+count);if(!shown.length)shown=opts.slice(0,count);
rounded(c,242,361,600,220,22,'#ffeaf4d4','#c896ce',3);shown.forEach((v,i)=>{let ww=570/count,x=255+i*ww,y=375;if(v[3]==='flavour')drawJar(c,x,y,ww-14,152,v[1],v[0]);else {E.contain(v[2],x+3,y,ww-16,142);txt(c,v[0],x+(ww-14)/2,y+153,19)}let apply=()=>v[3]==='flavour'?this.pour(v[4],x+ww/2,y+34):this.topping(v[3],v[1]);E.hit('big-jar-'+i,x,y,ww-6,174,apply,{start:()=>{},move:(p,b)=>{if(b.moved)this.drag={v:v[4],p,ingredient:v[3]!=='flavour'?v:null}},end:(p,b)=>{if(b.moved&&p.x>850&&p.x<1280)apply();this.drag=null},cancel:()=>this.drag=null})});
if(opts.length>count){rounded(c,251,550,58,35,12,'#fff7ef','#b58ecb',2);txt(c,'‹',280,566,35);E.hit('prev-jars',240,535,80,58,()=>{this.jarPage=0});rounded(c,770,550,58,35,12,'#fff7ef','#b58ecb',2);txt(c,'›',799,566,35);E.hit('next-jars',755,535,90,58,()=>{this.jarPage=1})}
let x=1005,y=580;if(a?.type==='mix')x+=Math.sin(a.p*10*Math.PI)*24;if(a?.type==='serve'){x+=(1350-x)*ease(a.p);y+=(835-y)*ease(a.p)}if(this.served){x=1350;y=835}if(this.drag?.cup){x=this.drag.p.x;y=this.drag.p.y}drawCup(c,x,y,this.drink,1.13,{pour:a?.type==='pour'?a.p:0,color:a?.col});
E.hit('big-cup',x-125,y-315,250,325,()=>{if(this.drink.layers.length)this.mix()},{start:()=>{},move:(p,b)=>{if(b.moved&&!this.busy&&!this.served)this.drag={cup:true,p}},end:(p,b)=>{if(b.moved&&p.x>1170&&p.y>530)this.serve();this.drag=null},cancel:()=>this.drag=null});
if(a?.type==='pour'){c.save();c.lineWidth=17;c.strokeStyle=a.col;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+1005)/2,250,1005,321);c.stroke();c.lineWidth=4;c.strokeStyle='#fff9';c.stroke();c.restore()}
rounded(c,1210,382,160,176,22,grad(c,1210,380,160,176,['#ffe8f4','#bf92dd']),'#9966a9',4);rounded(c,1227,397,127,57,12,'#7d4d93','#fff3e7',3);txt(c,'♡ SEAL',1290,425,23,'#fff8f3');rounded(c,1232,466,115,74,12,'#fff0f8','#a478ac',3);rounded(c,1232,466+(a?.type==='seal'?Math.sin(a.p*Math.PI)*34:0),115,16,5,'#dda7ee','#a478ac',2);E.hit('seal',1200,376,180,186,()=>this.seal());
let shift=a?.type==='arrive'?(1-ease(a.p))*350:0,gh=isPerson({key:g[0]})?260:195;hasRig(g[0])?drawRig(E,g[0],1430+shift,900,gh,rigLook(g[0]),{flip:true,pose:this.served?'sip':a?.type==='arrive'?'walk':'idle'}):E.sprite(g[0],1430+shift,900,gh,{flip:true});E.hit('customer',1240,620,380,295,()=>this.serve());orderCard(c,this);
if(this.drag?.v)drawJar(c,this.drag.p.x-55,this.drag.p.y-90,110,158,this.drag.v[1],this.drag.v[0]);else if(this.drag?.ingredient)E.contain(this.drag.ingredient[2],this.drag.p.x-55,this.drag.p.y-55,110,110);
};
const switchCafe=cafe.switchMode.bind(cafe);cafe.switchMode=function(m){this.jarPage=0;switchCafe(m)};
// Wearable pet accessories. The same selection appears in the nursery, spa and play areas.
saveData.petLooks=saveData.petLooks||{};
const petLooks=['None','Bow','Flower','Crown','Sun hat','Scarf'];
function petAccessory(c,key,x,y,h,look){if(!look||look==='None')return;let cap=key.startsWith('capy'),xx=x+(cap?h*.29:0),yy=y-h*.76,sz=h*.23;
c.save();c.translate(xx,yy);c.scale(sz/50,sz/50);if(look==='Bow'){rounded(c,-29,-12,27,26,9,'#f49dcd','#a65a9a',3);rounded(c,3,-12,27,26,9,'#f49dcd','#a65a9a',3);oval(c,0,1,8,10,'#ffe3f1','#a65a9a',3)}else if(look==='Flower'){for(let i=0;i<5;i++){let a=i*6.283/5;oval(c,Math.cos(a)*15,Math.sin(a)*15,13,13,'#d2a0f6','#9b63bd',2)}oval(c,0,0,9,9,'#ffdc78','#c58d54',2)}else if(look==='Crown'){c.beginPath();c.moveTo(-30,16);c.lineTo(-35,-16);c.lineTo(-15,-3);c.lineTo(0,-25);c.lineTo(15,-3);c.lineTo(35,-16);c.lineTo(30,16);c.closePath();c.fillStyle='#ffe293';c.fill();c.strokeStyle='#b88743';c.lineWidth=3;c.stroke();oval(c,0,8,6,6,'#ee9cdb')}else if(look==='Sun hat'){oval(c,0,5,44,11,'#f6cf8e','#b18a4f',3);rounded(c,-25,-24,50,30,15,'#ffe4ac','#bc9055',3);rounded(c,-25,-4,50,8,3,'#dd96c4',null)}else{rounded(c,-33,52,66,16,8,'#bca1ea','#9878b9',3);rounded(c,5,64,17,36,6,'#bca1ea','#9878b9',2)}c.restore();}
const oldDollDraw=DollScene.prototype.draw;DollScene.prototype.draw=function(c){oldDollDraw.call(this,c);for(let o of this.list())if(isPet(o)&&saveData.petLooks[o.key])petAccessory(c,o.key,o.x,o.y,objectHeight(o),saveData.petLooks[o.key])};
// A completely optional capybara nursery. No needs meters, countdowns or penalties.
const nursery={babies:[],selected:0,enter(){this.babies=[{key:'capy_baby',name:'Pip',x:420,y:750,h:220,sleep:false,blanket:0},{key:'capy_baby',name:'Peach',x:835,y:750,h:205,sleep:false,blanket:1},{key:'capy_baby',name:'Bean',x:1250,y:750,h:215,sleep:false,blanket:2}];this.selected=0;this.refresh()},get baby(){return this.babies[this.selected]},refresh(){controls('Capybara Nursery',[button('Bottle',()=>this.care('feed'),{icon:'🍼'}),button('Rock',()=>this.care('rock'),{icon:'♡'}),button('Nap',()=>this.care('sleep'),{icon:'☾'}),button('Play',()=>this.care('play'),{icon:'🧸'}),button('Wake up',()=>this.care('wake'),{icon:'☀'}),button('Pet spa',()=>{cloud.mode='Pet spa';cloud.pet='capy_baby';go('cloud')},{icon:'✿'})],[...this.babies.map((v,i)=>tile(v.name,'capy_baby',()=>{this.selected=i;this.refresh()})),...['Lavender','Pink','Mint','Gold'].map((v,i)=>button(v,()=>{this.baby.blanket=i},{icon:'▧'})),...petLooks.map(v=>button(v,()=>{saveData.petLooks.capy_baby=v;save();this.refresh()},{active:saveData.petLooks.capy_baby===v}))])},care(k){let b=this.baby;if(!b)return;b.action=k;b.at=E.time;if(k==='sleep')b.sleep=true;else if(k==='wake'||k==='play'||k==='feed')b.sleep=false;if(k==='feed')notice(b.name+' is enjoying a little bottle.');if(k==='sleep')notice('A cosy nap for '+b.name+'.');if(k==='play')notice(b.name+' is ready to play.');if(k==='rock')notice('A gentle cuddle.');},draw(c){E.cover('room6_playroom');rounded(c,300,110,1072,110,38,'#fff8f3ef','#d3a5de',4);txt(c,'Little capybara nursery',836,155,46);txt(c,'Choose a baby, make a bottle, tuck them in or play.',836,197,27,'#93709e');let colors=['#cfb3ef','#f5bbd5','#b1dfca','#ffe1a2'];for(let i=0;i<this.babies.length;i++){let b=this.babies[i],x=b.x,y=b.y,dt=E.time-(b.at||0),rock=b.action==='rock'&&dt<3000&&!E.quiet?Math.sin(dt*.009)*8:0,play=b.action==='play'&&dt<1800&&!E.quiet?-Math.abs(Math.sin(dt*.012))*28:0;oval(c,x,y+29,177,32,'#6b43732b');rounded(c,x-172,y-140,344,169,54,grad(c,x-172,y-140,344,169,['#fff5e6','#e6b9e7']),'#a875a5',5);rounded(c,x-153,y-123,306,100,35,colors[b.blanket],'#fff4f1',5);for(let j=0;j<7;j++)rounded(c,x-133+j*42,y+2,13,27,5,'#f7ddc5','#c4937e',2);E.sprite(b.sleep?'pet_capy_baby_rest':'capy_baby',x+rock,y-23+play,b.h,{angle:rock*.005});petAccessory(c,'capy_baby',x+rock,y-23+play,b.h,saveData.petLooks.capy_baby);if(b.sleep){rounded(c,x-120,y-88,240,66,23,colors[b.blanket],'#b992c8',4);txt(c,'z z z',x+100,y-250,41,'#a480c2')}if(b.action==='feed'&&dt<2800){c.save();c.translate(x+124,y-120);c.rotate(-.68);rounded(c,-27,-67,54,99,18,'#fff9ec','#a786a4',3);rounded(c,-19,-15,38,35,5,'#f4dab2',null);rounded(c,-29,-70,58,17,6,'#d2afeb','#a78db8',2);rounded(c,-12,-89,24,22,10,'#eab68a','#b58977',2);c.restore();sparkle(c,x+100,y-226,18,'#ffd8ec')}if(i===this.selected)rounded(c,x-185,y-277,370,329,48,null,'#fff4b6',7);txt(c,b.name,x,y+75,32);E.hit('baby'+i,x-185,y-284,370,350,()=>{this.selected=i;this.refresh()})}},exit(){this.babies=[]}};
E.register('nursery',nursery);
const map=E.scenes.get('map'),oldMapEnter=map.enter.bind(map);map.enter=function(){oldMapEnter();$('dock').append(button('Capybara Nursery',()=>go('nursery'),{icon:'🍼'}))};
const lagoonRefresh=lagoon.refresh.bind(lagoon);lagoon.refresh=function(){lagoonRefresh();$('dock').append(button('Nursery',()=>go('nursery'),{icon:'🍼'}))};
// Park: larger physical hotspots, independent movements, cooperative activities.
const oldParkDraw=park.draw.bind(park),oldParkRefresh=park.refresh.bind(park),oldParkEnter=park.enter.bind(park);
park.enter=function(){oldParkEnter();this.actors.forEach(o=>{o.h=Math.min(o.h,230);o.y=Math.min(o.y,825)});this.activity=null;this.refresh()};
park.moveActor=function(o,p,cb){if(!o)return;let token={};o.moveToken=token;let sx=o.x,sy=o.y;o.flip=p.x<sx;o.walk=true;E.tween(clamp(Math.hypot(p.x-sx,p.y-sy)*2,300,1500),t=>{if(o.moveToken!==token)return;o.x=sx+(p.x-sx)*ease(t);o.y=sy+(p.y-sy)*ease(t)},()=>{if(o.moveToken!==token)return;o.walk=false;o.moveToken=null;cb?.()})};
park.tap=function(p){if(this.current||this.activity)return;this.moveActor(this.actors[this.selected],{x:clamp(p.x,110,W-110),y:clamp(p.y,565,885)})};
park.act=function(k){if(this.current||this.activity)return;let o=this.actors[this.selected];if(!o)return;if(isPet(o)&&['swing','carousel'].includes(k)){notice('The pet can watch from the grass.');return}
if(k==='picnic'||k==='quiet'){this.moveActor(o,k==='picnic'?{x:330,y:830}:{x:1040,y:670},()=>{if(k==='picnic')this.social('picnic')});return}
let start=k==='slide'?{x:1530,y:385}:k==='carousel'?{x:640,y:465}:{x:250,y:561};this.activity=k;let run=()=>{this.activity=k;let pts=k==='slide'?[[1530,385],[1550,435],[1485,505],[1400,590],[1355,640]]:null;E.tween(k==='slide'?1250:2200,t=>{if(pts){let a=Math.min(3,Math.floor(t*4)),u=t*4-a;o.x=pts[a][0]+(pts[a+1][0]-pts[a][0])*u;o.y=pts[a][1]+(pts[a+1][1]-pts[a][1])*u;o.tilt=.26}else if(k==='carousel'){o.x=640+105*Math.sin(t*6.283);o.y=470+24*Math.cos(t*6.283);o.tilt=.07*Math.sin(t*6.283)}else{o.x=250+Math.sin(t*4*Math.PI)*24;o.y=560-Math.abs(Math.sin(t*4*Math.PI))*28;o.tilt=Math.sin(t*4*Math.PI)*.15}},()=>{o.tilt=0;o.walk=false;this.activity=null;o.y=Math.max(565,o.y)})};
this.moveActor(o,start,run);};
function popup(title,body,actions){let p=document.createElement('div');p.className='bay-card';p.append(button('×',()=>p.remove(),{type:'pill',aria:'Close'}));p.firstChild.classList.add('close');let h=document.createElement('h2');h.textContent=title;p.append(h);let t=document.createElement('p');t.textContent=body;p.append(t);let r=document.createElement('div');r.className='row';r.append(...actions);p.append(r);$('overlay').replaceChildren(p);return p}
park.social=function(kind){let o=this.actors[this.selected],f=this.actors.find(a=>a!==o&&isPerson(a));if(!f)return;let n=defs.get(f.key)?.name||'Friend';if(kind==='picnic'){popup('Picnic together',n+' would love a mango drink, but you like strawberry.',[tile('Give mango','art_drink_mango',()=>{this.moveActor(f,{x:500,y:825});popup('A picnic for two',n+': “Thank you! We can like different things.”',[button('Keep playing',()=>this.refresh())])}),tile('Keep strawberry','art_drink_strawberry',()=>{popup('Your own choice',n+': “That is okay. I can choose mango for myself.”',[button('Keep playing',()=>this.refresh())])}),button('Maybe later',()=>this.refresh(),{icon:'☁'})])}else if(kind==='turn'){popup('Two friends, one swing',n+' is having a turn. What could happen next?',[button('Ask for a turn',()=>{popup('Taking turns',n+': “Yes, after this turn.”',[button('Play nearby',()=>this.refresh())])},{icon:'♡'}),button('Try the slide',()=>{this.refresh();this.act('slide')},{icon:'↘'}),button('A quiet break',()=>{this.refresh();this.act('quiet')},{icon:'☁'})])}else{let beads=[],p=popup('Friendship bracelets',n+' likes green. Make a bracelet in any colours you like.',[]);let row=p.querySelector('.row'),preview=document.createElement('div');preview.style.cssText='font-size:32px;min-height:54px;letter-spacing:4px';p.insertBefore(preview,row);for(let col of ['#f2a1ce','#b49be9','#8ad6af','#f4d278','#8acde8','#fff3e4']){let b=button('',()=>{if(beads.length<12){beads.push(col);let s=document.createElement('span');s.style.color=col;s.textContent='●';preview.append(s)}},{type:'swatch',aria:'Add bead'});b.style.background=col;row.append(b)}row.append(button('Give to friend',()=>{popup('A little gift',beads.includes('#8ad6af')?n+': “Green is my favourite! Thank you.”':n+': “Pretty colours! I might make a green one too.”',[button('Play again',()=>this.refresh())])},{icon:'♡'}),button('Undo',()=>{beads.pop();preview.lastChild?.remove()},{icon:'↶'}))}};
park.refresh=function(){oldParkRefresh();if(!this.current){$('dock').replaceChildren(button('Playground',()=>{this.current=null;this.refresh()},{icon:'✿'}),button('Stories',()=>this.open(this.storyIndex),{icon:'▤'}),button('Picnic',()=>this.act('picnic'),{icon:'🧺'}),button('Take turns',()=>this.social('turn'),{icon:'♡'}),button('Bracelets',()=>this.social('bracelet'),{icon:'✧'}),button('Nursery',()=>go('nursery'),{icon:'🍼'}));$('tray').append(button('Carousel',()=>this.act('carousel'),{icon:'✿'}))}};
park.draw=function(c){oldParkDraw(c);if(this.current)return;const zones=[['Swing',105,285,420,380,()=>this.act('swing')],['Carousel',515,240,265,270,()=>this.act('carousel')],['Slide',1280,300,330,345,()=>this.act('slide')],['Picnic',95,660,500,220,()=>this.act('picnic')]];for(let [n,x,y,w,h,fn] of zones){E.hits.unshift({id:'park-'+n,x,y,w,h,action:fn})}};
// Cloud Cove: an actual music studio, tactile mixing and dress-up pet spa.
const cloudRefresh=cloud.refresh.bind(cloud),cloudDraw=cloud.draw.bind(cloud),cloudSwitch=cloud.switch.bind(cloud),cloudExit=cloud.exit.bind(cloud);
let music={steps:Array.from({length:4},()=>Array(8).fill(false)),beat:-1,playing:false,timer:null,bpm:92,inst:0,notes:[],audio:null};
function sound(i,inst=0){try{let AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!music.audio)music.audio=new AC();let a=music.audio;a.resume().catch(()=>{});let t=a.currentTime,o=a.createOscillator(),g=a.createGain();let pitch=[261.63,293.66,329.63,349.23,392,440,493.88,523.25][i%8];o.type=['sine','triangle','sine','triangle'][inst%4];o.frequency.value=inst===2?pitch*.5:inst===3?pitch*1.5:pitch;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+(inst===3?.25:.48));o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.52)}catch{}}
function stopMusic(){clearInterval(music.timer);music.timer=null;music.playing=false;music.beat=-1}
function startMusic(){if(music.playing){stopMusic();cloud.refresh();return}music.playing=true;music.beat=-1;sound(0);music.timer=setInterval(()=>{if(E.scene!==cloud||cloud.mode!=='Music'){stopMusic();return}music.beat=(music.beat+1)%8;music.steps.forEach((r,i)=>{if(r[music.beat])sound((music.beat+i*2)%8,i)})},60000/music.bpm/2);cloud.refresh()}
cloud.switch=function(k){if(k!=='Music')stopMusic();cloudSwitch(k)};cloud.exit=function(){stopMusic();cloudExit()};
let bottleArt=['Heart','Star','Moon','Round'];cloud.potionStyle=0;cloud.potionEffects=[];cloud.savedPotions=Array.isArray(saveData.potions)?saveData.potions:[];
cloud.refresh=function(){cloudRefresh();let d=$('dock');d.replaceChildren(...[['Islands','☁'],['Music','♪'],['Potions','⚗'],['Pet spa','🐾'],['Garden','✿'],['Art studio','✎'],['Stars','✦'],['Mosaic','◇']].map(([k,i])=>button(k,()=>this.switch(k),{icon:i,active:this.mode===k})));
if(this.mode==='Islands')$('tray').replaceChildren(...[['Music',null,'♪'],['Potions',potionKeys[2],'⚗'],['Pet spa','capy','🐾'],['Garden','cloud_bloom_2','✿'],['Art studio',null,'✎'],['Stars',null,'✦'],['Mosaic',null,'◇']].map(([k,key,i])=>tile(k,key,()=>this.switch(k),i)),tile('Nursery','capy_baby',()=>go('nursery')));
if(this.mode==='Music')$('tray').replaceChildren(button(music.playing?'Stop':'Play song',startMusic,{icon:music.playing?'■':'▶'}),...['Soft piano','Marimba','Bass','Chimes'].map((n,i)=>button(n,()=>{music.inst=i;sound(0,i);this.refresh()},{active:music.inst===i,icon:'♪'})),button('Tempo −',()=>{music.bpm=Math.max(55,music.bpm-12);stopMusic();this.refresh()},{icon:'−'}),button('Tempo +',()=>{music.bpm=Math.min(140,music.bpm+12);stopMusic();this.refresh()},{icon:'+'}),button('Clear',()=>{music.steps.forEach(r=>r.fill(false))},{icon:'↶'}));
if(this.mode==='Potions')$('tray').replaceChildren(...potionKeys.map((k,i)=>tile(['Berry','Sky','Lavender','Sunshine'][i],k,()=>this.addPotion(i))),button('Moon dust',()=>this.potionEffects.push('moon'),{icon:'☾'}),button('Star sparkles',()=>this.potionEffects.push('star'),{icon:'✦'}),button('Stir',()=>this.stir(),{icon:'↻'}),...bottleArt.map((v,i)=>button(v,()=>{this.potionStyle=i;this.refresh()},{active:i===this.potionStyle})),button('Bottle',()=>{if(!this.mix.length)return;this.savedPotions.push({color:cloudColorMix(this.mix),style:this.potionStyle,effect:this.potionEffects.at(-1)||''});this.savedPotions=this.savedPotions.slice(-8);saveData.potions=this.savedPotions;save();this.mix=[];this.potionEffects=[];this.swirl=null},{icon:'♡'}),button('Empty bowl',()=>{this.mix=[];this.potionEffects=[];this.swirl=null},{icon:'↶'}));
if(this.mode==='Pet spa')$('tray').append(...petLooks.map(n=>button(n,()=>{saveData.petLooks[this.pet]=n;save();this.refresh()},{active:saveData.petLooks[this.pet]===n,icon:'♡'})),button('Nursery',()=>go('nursery'),{icon:'🍼'}))};
const noteCols=['#f1a0cb','#c2a2f0','#96d8f1','#a8dcba','#f6d281','#f2ae92','#e9b8ec','#b9c6fc'];
function bottle(c,x,y,col,style,effect,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);let shape=style===0?'M0 72 C-75 28 -73 -31 -38 -43 Q-13 -52 0 -22 Q15 -52 38 -43 C73 -31 75 28 0 72 Z':style===1?'M0 -55 L17 -17 L57 -12 L29 16 L36 59 L0 37 L-36 59 L-29 16 L-57 -12 L-17 -17 Z':style===2?'M17 -48 C-56 -43 -70 27 -20 60 Q22 84 53 44 C2 50 -7 2 17 -48 Z':'M0 -52 C-36 -52 -55 -20 -55 16 C-55 55 -22 73 0 73 C28 73 55 55 55 16 C55 -20 36 -52 0 -52 Z';let p=new Path2D(shape);c.fillStyle=grad(c,-55,-50,110,120,['#fff9ff',col,col]);c.fill(p);c.strokeStyle='#9f72b9';c.lineWidth=4;c.stroke(p);c.save();c.clip(p);for(let j=0;j<8;j++){let xx=-40+j*19%80,yy=-8+j*23%65;effect?sparkle(c,xx,yy,9,'#fff6b6'):oval(c,xx,yy,4,5,'#fff9')}c.restore();rounded(c,-18,-71,36,21,5,'#edca91','#af8758',3);rounded(c,-24,-58,48,14,5,'#e7c4e9','#a983ba',2);c.restore()}
cloud.draw=function(c){if(this.mode==='Music'){E.cover('world_cloud');rounded(c,190,115,1290,755,45,'#fff5f8f5','#be8cd3',6);txt(c,'Cloud music studio',835,155,42);txt(c,'Make a melody or tap the squares to create your own song.',835,200,25,'#896495');
for(let i=0;i<8;i++){let x=300+i*135,y=258;rounded(c,x,y,117,204,24,grad(c,x,y,100,190,['#fff7f9',noteCols[i]]),'#ad83c5',4);txt(c,['C','D','E','F','G','A','B','C'][i],x+58,y+160,30);E.hit('key'+i,x,y,117,204,()=>sound(i,music.inst))}
for(let r=0;r<4;r++){txt(c,['Piano','Marimba','Bass','Chimes'][r],261,533+r*74,24,'#795087','right');for(let i=0;i<8;i++){let x=300+i*135,y=500+r*74;rounded(c,x,y,117,62,14,music.steps[r][i]?noteCols[(i+r)%8]:'#f2e4f6',music.beat===i?'#e6b352':'#c8a5d5',music.beat===i?6:3);if(music.steps[r][i])txt(c,'♪',x+58,y+31,32);E.hit('beat'+r+'-'+i,x,y,117,62,()=>{music.steps[r][i]=!music.steps[r][i];if(music.steps[r][i])sound((i+r*2)%8,r)})}}return}
if(this.mode==='Potions'){E.cover('world_cloud');rounded(c,120,120,1430,752,46,'#f9edfbf2','#bc89d1',6);txt(c,'Magic potion laboratory',835,157,40);for(let i=0;i<4;i++){let x=280+i*320;bottle(c,x,300,potionColors[i],i,'',1.05);txt(c,['Berry','Sky','Lavender','Sunshine'][i],x,401,27);E.hit('potion'+i,x-90,210,180,205,()=>this.addPotion(i),{start:()=>{},move:()=>{},end:(p,a)=>{if(a.moved&&p.y>425)this.addPotion(i)}})}
let col=cloudColorMix(this.mix),n=this.mix.length,t=this.swirl?clamp((E.time-this.swirl.at)/1100,0,1):1;rounded(c,525,510,620,225,94,grad(c,525,510,620,225,['#be94e7','#7851b0']),'#764e9f',6);oval(c,835,512,309,76,'#dfc2f5','#9360b9',6);oval(c,835,515,278,52,n?col:'#e7d7f4','#fff4fa',4);for(let i=0;i<12;i++){let a=i*6.283/12+(E.quiet?0:E.time*.002*(1-t));let xx=835+Math.cos(a)*220,yy=515+Math.sin(a)*34;if(n){oval(c,xx,yy,6+i%3*4,6+i%3*4,'#fff9');if(this.potionEffects.length)sparkle(c,xx,yy-40-Math.abs(Math.sin(a))*70,12,'#fff8b9')}}if(n)txt(c,n+' drops',835,638,33,'#fff8ff');else txt(c,'Choose a potion',835,640,32,'#fff8ff');E.hit('big-cauldron',515,435,640,310,()=>this.stir(),{start:()=>this.stir(),move:()=>this.stir(),end:()=>{}});bottle(c,1340,570,n?col:'#e2d1ef',this.potionStyle,this.potionEffects.at(-1),1.2);txt(c,'Your bottle',1340,704,27);for(let i=0;i<this.savedPotions.length;i++){let q=this.savedPotions[i];bottle(c,260+i*155,793,q.color,q.style,q.effect,.65)}return}
cloudDraw(c);if(this.mode==='Pet spa'){let h=455;petAccessory(c,this.pet,835,750,h,saveData.petLooks[this.pet]);}if(this.mode==='Islands'){// Remove the old puzzle hotspot label by making the new nursery entrance visible.
rounded(c,1070,754,355,73,35,'#fff4f6f4','#c793d8',4);txt(c,'Capybara Nursery',1248,791,30);E.hit('nursery-cove',1070,750,355,85,()=>go('nursery'))}};
window.BobaBay.nursery=nursery;window.BobaBay.playUpdate='2026-12-care';if(E.scene===map)map.enter();
})();

/* Boba Bay touch-first interface */
(function touchUI(){'use strict';
if(window.__bobaTouch)return;window.__bobaTouch=true;
const style=document.createElement('style');style.textContent=`
#app{height:100dvh;min-height:0!important;max-width:100%;overflow:hidden;gap:4px;padding-left:max(6px,env(safe-area-inset-left));padding-right:max(6px,env(safe-area-inset-right))}
.top{flex:0 0 49px;height:49px}.topbtn{min-width:49px;min-height:45px}#stage{flex:1 1 0;min-height:0;max-height:none!important;aspect-ratio:auto;border-radius:18px}#dock,#bb-sub,#tray{flex-shrink:0;justify-content:flex-start;align-items:center;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}#dock::before,#dock::after{display:none}#dock{padding:3px 2px;gap:7px;min-height:51px}#bb-sub{display:flex;gap:6px;padding:2px 3px}#bb-sub:empty{display:none}#bb-sub .pill{min-height:43px;font-size:13px;padding:4px 11px}#tray{min-height:96px;padding:4px 5px 7px;gap:7px;background:#fff8f8d9}#tray:empty{display:none}.tile{width:103px;height:84px;min-height:84px;padding:3px;touch-action:pan-x;user-select:none;-webkit-user-select:none}.tile img{width:91px;height:60px;object-fit:contain}.tile span{font-size:11px;font-weight:800;max-height:14px;line-height:1.12;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .big{font-size:39px;max-height:none}.pill,.tool{min-height:46px;padding:6px 12px;border-radius:15px}.pill .ico,.tool .ico{font-size:22px}.swatch{width:60px;height:59px}.bb-picture{position:absolute;pointer-events:none;z-index:9999;filter:drop-shadow(0 7px 8px #53346a55);transform:translate(-50%,-68%);width:110px;height:110px;object-fit:contain}.bb-tools{position:absolute;top:10px;left:10px;display:flex;flex-wrap:wrap;max-width:70%;gap:5px;pointer-events:none!important}.bb-tools button{pointer-events:auto;min-width:48px;min-height:48px;font-size:23px;padding:6px;background:#fffaf7f2;border:2px solid #d8b3e0;box-shadow:0 3px 0 #c3a0d8;border-radius:16px}.bb-tools button:disabled{opacity:.4;pointer-events:none}.bb-hint{position:absolute;bottom:9px;right:10px;background:#fff9f7e9;border-radius:15px;padding:5px 12px;color:#6b4979;font-size:13px;font-weight:800;pointer-events:none!important}.bb-room-tile img{height:60px!important;width:91px!important}.story-card .choice{min-height:47px}.story-card{max-height:93%}.bb-room-tile span{font-size:11px}.bb-visual .ico{font-size:26px}.bb-visual{gap:5px}#tray .tile:active{transform:none}.bb-drag-tile{touch-action:none!important}#bb-sub button[aria-pressed=true],#dock button[aria-pressed=true]{background:#e0c6f5!important}
@media(max-width:650px){.top{height:44px;flex-basis:44px}#dock{min-height:48px}#tray{min-height:85px}.tile{width:88px;height:76px;min-height:76px}.tile img{width:78px;height:52px}.bb-tools{top:5px;left:5px}.bb-tools button{min-width:44px;min-height:44px}#bb-sub .pill{min-height:43px}}
`;document.head.append(style);
const sub=document.createElement('nav');sub.id='bb-sub';sub.setAttribute('aria-label','Collections');$('tray').before(sub);
const oldControls=controls;controls=function(title,dock=[],tray=[]){sub.replaceChildren();oldControls(title,dock,tray);for(const el of dock)el.classList.add('bb-visual');$('tray').scrollLeft=0;};
const iconButton=(icon,label,fn,active=false)=>button(label,fn,{icon,active,aria:label});
const small=(icon,label,fn)=>{let b=button('',fn,{aria:label,type:'tool'});b.textContent=icon;b.title=label;return b};
const svgAsset=(key,name,body,w,h,width)=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>${body}</svg>`;ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};window.BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);addDef(key,name,'Lights',width);};
const neon=(key,name,d,col,w=180,h=140,width=180)=>svgAsset(key,name,`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${col}" stroke-width="22" filter="url(#glow)"/><path d="${d}" stroke="${col}" stroke-width="10"/><path d="${d}" stroke="#fff9ff" stroke-width="3.4"/></g>`,w,h,width);
neon('touch_neon_heart','Neon pink heart','M90 113C68 94 21 65 23 40C25 10 70 10 90 42C110 10 155 10 157 40C159 65 112 94 90 113Z','#ff66bf');
neon('touch_neon_star','Neon golden star','M90 14L109 57 156 61 120 92 130 130 90 109 50 130 60 92 24 61 71 57Z','#ffd36b');
neon('touch_neon_moon','Neon lavender moon','M109 20C48 0 20 62 47 101C74 140 140 120 151 81C111 109 66 63 109 20Z','#b792ff');
neon('touch_neon_axo','Neon axolotl','M47 51Q23 22 14 36Q8 44 34 63Q1 51 8 70Q16 80 38 77Q10 89 27 101Q40 105 51 88M133 51Q157 22 166 36Q172 44 146 63Q179 51 172 70Q164 80 142 77Q170 89 153 101Q140 105 129 88M45 70Q45 35 90 35Q135 35 135 70Q135 105 90 105Q45 105 45 70ZM72 65L72 69M108 65L108 69M83 81Q90 88 97 81','#ff8cc9',180,140,210);
neon('touch_neon_boba','Neon boba sign','M42 47L54 120Q55 128 65 128H115Q125 128 126 120L138 47ZM36 47H144L136 31H44ZM108 31L119 8L133 13M67 104L68 105M89 111L90 112M109 97L110 98','#69d6ff');
svgAsset('touch_neon_rainbow','Neon rainbow','<g fill="none" stroke-linecap="round"><g stroke-width="15" filter="url(#glow)"><path d="M19 110A91 91 0 0 1 201 110" stroke="#ff71bf"/><path d="M38 110A72 72 0 0 1 182 110" stroke="#ffd36b"/><path d="M57 110A53 53 0 0 1 163 110" stroke="#6ae5ff"/></g><g stroke-width="7"><path d="M19 110A91 91 0 0 1 201 110" stroke="#ff83d0"/><path d="M38 110A72 72 0 0 1 182 110" stroke="#ffe383"/><path d="M57 110A53 53 0 0 1 163 110" stroke="#86edff"/></g></g>',220,132,250);
for(const d of defs.values())if(d.cat==='Neon')d.cat='Lights';
const furniture=['Bedroom','Furniture','Kitchen','Dining','Bathroom','Storage','Lagoon'];const decor=['Decor','Lights','Rugs','Toys'];const wallLike=d=>/neon|wall art|wall shelf|window|fairy lights|hanging plant|mirror|curtain|skylight|picture|art print|poster/i.test(d.name);
const family=d=>{if(!d)return '';if(['People','Pets'].includes(d.cat))return d.cat;if(wallLike(d))return /neon/i.test(d.name)?'neon':/window|skylight/i.test(d.name)?'window':/curtain/i.test(d.name)?'curtain':/mirror/i.test(d.name)?'mirror':'wall';for(const [k,r] of Object.entries({bed:/\b(bed|bunk|loft|daybed|canopy)\b/i,sofa:/sofa|loveseat|couch/i,chair:/chair|bean.?bag|armchair|stool|ottoman|pouffe/i,table:/table|island/i,desk:/desk|vanity/i,wardrobe:/wardrobe|closet/i,storage:/dresser|drawer|cabinet|shelf|bookcase|storage/i,fridge:/fridge|refrigerator/i,oven:/oven|stove/i,sink:/sink|basin/i,shower:/shower/i,bath:/bathtub|\bbath\b/i,toilet:/toilet/i,plant:/plant|palm|flower pot/i,lamp:/lamp|light|lantern/i,rug:/rug|mat|carpet/i,float:/float|ring/i}))if(r.test(d.name))return k;return ''};
const compatible=(a,b)=>!!family(a)&&family(a)===family(b)&&!['People','Pets'].includes(family(a));
const oldAdd=DollScene.prototype.add;
DollScene.prototype.placeItem=function(key,p=null,target=null){const d=defs.get(key);if(!d)return;const items=this.list(),old=target||(!p?this.selectedObj:null);if(old&&compatible(d,defs.get(old.key))){this.snapshot();const ratio=old.w/(defs.get(old.key)?.width||old.w);old.key=key;old.w=clamp(d.width*ratio,38,650);this.motion.delete(old.id);this.poses.delete(old.id);this.selected=old.id;save();this.refresh();return}if(!p){oldAdd.call(this,key);return}if(items.length>=80)return;this.snapshot();const w=d.width,h=objectHeight({key,w}),wall=wallLike(d),rug=d.cat==='Rugs';const o={id:objUid(),key,w,x:clamp(p.x,w*.22,W-w*.22),y:clamp(p.y+h*.37,Math.min(h*.6,420),wall?640:H-10),layer:wall?-2:rug?-3:0,angle:0,flip:false};items.push(o);this.selected=o.id;if(this.kind==='lagoon'&&isPet(o))this.splash(o.x,o.y);save();this.refresh()};
function dragTile(scene,d){let b=tile(d.name,d.key,()=>scene.placeItem(d.key));b.classList.add('bb-drag-tile');b.draggable=false;b.title=d.name;let start=null,ghost=null,mode='',skip=false;const clean=()=>{ghost?.remove();ghost=null;start=null;mode=''};b.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={x:e.clientX,y:e.clientY,id:e.pointerId,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode){if(Math.hypot(dx,dy)<12)return;mode=Math.abs(dx)>Math.abs(dy)*1.9&&Math.abs(dy)<30?'scroll':'drag';skip=true;if(mode==='drag'){ghost=document.createElement('img');ghost.className='bb-picture';ghost.src=window.BAY_EMBED?.[d.key]||'assets/'+ASSET_MANIFEST[d.key].file;document.body.append(ghost)}}e.preventDefault();if(mode==='scroll'){$('tray').scrollLeft=start.scroll-dx;return}ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'});b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let was=mode==='drag';clean();if(!was)return;let r=E.canvas.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;let p=E.coords(e);if(p.x<0||p.x>W||p.y<0||p.y>H)return;let hit=E.pick(p),target=scene.list().find(o=>o.id===hit?.id);scene.placeItem(d.key,p,target)});b.addEventListener('pointercancel',clean);b.addEventListener('lostpointercapture',clean);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b}
const oldRefresh=DollScene.prototype.refresh;
DollScene.prototype.refresh=function(){const isH=this.kind==='house',cat=this.category,scene=this,oldScroll=this.lastCategory===cat?$('tray').scrollLeft:0;this.lastCategory=cat;let d=[],t=[],s=[];const choose=k=>{this.category=k;this.refresh()};const add=(icon,label,k,active)=>d.push(iconButton(icon,label,()=>choose(k),active));if(isH){d.push(iconButton('⌂','Rooms',()=>go('housemap')));add('🛋','Furniture',recommendedRoom[this.room],furniture.includes(cat));add('✦','Decor','Decor',decor.includes(cat));add('🎨','Paint','Paint',cat==='Paint');add('👤','Friends','People',cat==='People');add('🐾','Pets','Pets',cat==='Pets');add('👕','Dress','Dress',cat==='Dress')}else{add('🐾','Pets','Pets',cat==='Pets');add('🛟','Toys','Lagoon',cat==='Lagoon');add('👤','Friends','People',cat==='People');add('✦','Decor','Decor',decor.includes(cat));add('👕','Dress','Dress',cat==='Dress');if(window.BobaBay.nursery)d.push(iconButton('🍼','Nursery',()=>go('nursery')))}
const group=(k,n,i)=>s.push(iconButton(i,n,()=>choose(k),cat===k));if(cat==='Dress'){oldRefresh.call(this);t=[...$('tray').children].filter(e=>e.getAttribute('aria-label')!=='Undo');let tabs=['Outfits','Colours','Shoes','Accessories','Faces'];s=t.filter(e=>tabs.includes(e.textContent.trim()));t=t.filter(e=>!s.includes(e));}else if(cat==='Paint'&&isH){const r=this.roomState();let p=this.paintTab||'wall';for(let [k,n,i] of [['wall','Walls','▧'],['floor','Floor','▦'],['pattern','Patterns','▥']])s.push(iconButton(i,n,()=>{this.paintTab=k;this.refresh()},p===k));if(p==='pattern'){t=[iconButton('▥','Stripes',()=>{this.snapshot();r.pattern=r.pattern==='stripes'?'plain':'stripes';save()}),iconButton('▦','Tiles',()=>{this.snapshot();r.floorPattern=r.floorPattern==='tiles'?'plain':'tiles';save()})]}else t=(p==='wall'?colorChoices:floorChoices).map(col=>{let b=button('',()=>{this.snapshot();r[p]=col;save();this.refresh()},{type:'swatch',aria:p+' '+col,active:r[p]===col});b.style.background=col;return b});t.push(iconButton('↶','Original',()=>{this.snapshot();r.wall=r.floor=null;r.pattern=r.floorPattern='plain';save();this.refresh()}),iconButton(r.night?'☀':'☾',r.night?'Day':'Night',()=>{this.snapshot();r.night=!r.night;save();this.refresh()}))}else{if(isH&&furniture.includes(cat))for(let [k,n,i] of [['Bedroom','Beds','🛏'],['Furniture','Seats','🛋'],['Kitchen','Kitchen','🍳'],['Dining','Tables','▤'],['Bathroom','Bath','🛁'],['Storage','Storage','▣'],['Lagoon','Garden','☀']])group(k,n,i);if(decor.includes(cat))for(let [k,n,i] of [['Decor','Decor','🌿'],['Lights','Lights','💡'],['Rugs','Rugs','✿'],['Toys','Toys','🧸']])group(k,n,i);let items=[...defs.values()].filter(v=>v.cat===cat&&ASSET_MANIFEST[v.key]);if(cat==='Lights')items.sort((a,b)=>Number(b.key.startsWith('touch_neon'))-Number(a.key.startsWith('touch_neon')));t=items.map(v=>dragTile(this,v))}controls(isH?roomDefs[this.room]:'Axolotl Lagoon',d,t);sub.replaceChildren(...s);$('tray').scrollLeft=Math.min(oldScroll,$('tray').scrollWidth-$('tray').clientWidth);
let o=this.selectedObj;const bar=document.createElement('div');bar.className='bb-tools';bar.append(small('↶','Undo',()=>this.undo()));if(o){bar.append(small('×','Put away',()=>{this.snapshot();this.list().splice(this.list().indexOf(o),1);this.motion.delete(o.id);this.poses.delete(o.id);this.selected=null;save();this.refresh()}));if(isPerson(o)||isPet(o)){bar.append(small(this.kind==='lagoon'?'≈':'♪',this.kind==='lagoon'?'Swim':'Walk',()=>this.moveActor(o,{x:clamp(o.x+230,160,1500),y:clamp(o.y,550,885)})),small(this.kind==='lagoon'?'↘':'♡',this.kind==='lagoon'?'Slide':'Sit',()=>this.kind==='lagoon'?this.slide(o):isPerson(o)?this.sit(o):this.poses.set(o.id,'rest')));if(this.kind==='lagoon')bar.append(small('♡','Feed',()=>this.feed(o)));else if(isPerson(o))bar.append(small('👕','Dress',()=>choose('Dress')))}else{bar.append(small('−','Smaller',()=>{this.snapshot();o.w=clamp(o.w*.87,38,650);save()}),small('+','Bigger',()=>{this.snapshot();o.w=clamp(o.w*1.15,38,650);save()}),small('↔','Turn',()=>{this.snapshot();o.flip=!o.flip;save()}))}}$('overlay').append(bar);
};
house.refresh=DollScene.prototype.refresh;lagoon.refresh=DollScene.prototype.refresh;
const originalParkDraw=park.draw;park.draw=function(c){originalParkDraw.call(this,c);if(this.current)return;for(let h of E.hits){let m=/^friend(\d+)$/.exec(h.id);if(!m)continue;let idx=+m[1],o=this.actors[idx];h.drag={start:()=>{if(this.activity)return;this.selected=idx;o.moveToken=null;o.walk=false},move:(p,a)=>{if(this.activity||!a.moved)return;o.x=clamp(p.x,85,W-85);o.y=clamp(p.y+o.h*.32,440,H-20)},end:(p,a)=>{if(this.activity||!a.moved)return;this.selected=idx;if(p.x>1260&&p.y>280&&p.y<625)this.act('slide');else if(p.x>145&&p.x<520&&p.y>260&&p.y<590&&!isPet(o))this.act('swing')}}}};
// Preserve the existing detailed customer orders and the illustrated three-part cup renderer.
const oldCafeRefresh=cafe.refresh;
cafe.refresh=function(){oldCafeRefresh.call(this);const dock=[...$('dock').children];const icons={Mix:'↻',Seal:'♡',Bake:'♨',Serve:'➜','New cup':'+',New:'+', 'Next visitor':'👤'};let tools=dock.filter(b=>Object.hasOwn(icons,b.getAttribute('aria-label')));for(let b of tools){let name=b.getAttribute('aria-label');b.title=name;b.textContent=icons[name];b.className='tool'}$('dock').replaceChildren(...dock.filter(b=>!tools.includes(b)));let bar=document.createElement('div');bar.className='bb-tools';bar.append(...tools);$('overlay').append(bar)};
const oldCafePour=cafe.pour;
cafe.pour=function(v,x=410,y=380){if(this.busy||this.served||this.drink.sealed||this.drink.layers.length>=3){oldCafePour.call(this,v,x,y);return}this.busy=true;let count=Math.min(2,3-this.drink.layers.length);this.anim={type:'pour',p:0,col:v[1],x,y};E.tween(850,p=>{if(this.anim)this.anim.p=p*count},()=>{for(let i=0;i<count;i++)this.drink.layers.push(v);this.drink.mixed=false;this.anim=null;this.busy=false;persist()})};
// Save play state locally without recording behaviour or sending data anywhere.
let saveTimer;saveData.play??={};function persist(){let id=E.scene?.id;if(id==='cafe'&&cafe.drink)saveData.play.cafe={mode:cafe.mode,tab:cafe.tab,guest:cafe.guest,drink:cafe.drink,snack:cafe.snack,served:cafe.served};if(id==='cloud')saveData.play.cloud={mode:cloud.mode,color:cloud.color,flowers:cloud.flowers,lines:cloud.lines.slice(-100).map(l=>({...l,pts:l.pts?.slice(-350)||[]})),stars:cloud.stars,edges:cloud.edges,pattern:cloud.pattern,pet:cloud.pet,mix:cloud.mix,bottles:cloud.bottles};if(id==='park'&&!park.activity)saveData.play.park=park.actors;if(id==='nursery'&&window.BobaBay.nursery){let n=window.BobaBay.nursery;saveData.play.nursery={babies:n.babies.map(b=>({name:b.name,sleep:!!b.sleep,blanket:b.blanket})),selected:n.selected}};save()}
const cafeEnter=cafe.enter;cafe.enter=function(){cafeEnter.call(this);let p=saveData.play.cafe;if(p&&p.drink&&p.snack){for(let k of ['mode','tab','guest','drink','snack','served'])this[k]=p[k];this.refresh()}};
const cloudEnter=cloud.enter;let cloudLoaded=false;cloud.enter=function(){if(!cloudLoaded){cloudLoaded=true;let p=saveData.play.cloud;if(p)for(let k of ['mode','color','flowers','lines','stars','edges','pattern','pet','mix','bottles'])if(p[k]!=null)this[k]=p[k]}cloudEnter.call(this)};
const parkEnter=park.enter;park.enter=function(){parkEnter.call(this);let p=saveData.play.park;if(Array.isArray(p)&&p.length&&p.every(o=>defs.has(o.key)&&Number.isFinite(o.x)&&Number.isFinite(o.y)))this.actors=p.map(o=>({...o,walk:false,tilt:0}));this.selected=0;this.refresh()};
const oldGo=go;go=function(id){persist();oldGo(id)};window.BobaBay.go=go;$('home').onclick=()=>go('map');const later=()=>{clearTimeout(saveTimer);saveTimer=setTimeout(persist,1550)};document.addEventListener('pointerup',later,{passive:true});document.addEventListener('click',later,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)persist()});window.addEventListener('pagehide',persist);
const map=E.scenes.get('map');map.enter=function(){controls('Boba Bay',[],Object.entries(worldNames).map(([k,n])=>tile(n,k==='house'?'art_house_overview':k==='cafe'?'cafe_master':'world_'+k,()=>mapTarget(k))).concat(window.BobaBay.nursery?[tile('Capybara Nursery','capy_baby',()=>go('nursery'))]:[]))};
const housemap=E.scenes.get('housemap');housemap.enter=function(){controls('My Cosy Home',[],Object.entries(roomDefs).map(([k,n])=>{let b=tile(n,'room6_'+k+'_thumb',()=>openRoom(k));b.classList.add('bb-room-tile');return b}))};
// Keep the activity areas uncluttered: one way back to the visual Cloud Cove hub.
const cloudRefreshTouch=cloud.refresh;cloud.refresh=function(){cloudRefreshTouch.call(this);if(this.mode==='Islands')$('dock').replaceChildren();else $('dock').replaceChildren(iconButton('☁','Cloud Cove',()=>this.switch('Islands')));};
const accessoryIcons={'None':'×','Bow':'🎀','Flower':'🌸','Crown':'👑','Sun hat':'👒','Scarf':'🧣','Wash':'🫧','Brush':'✦','Rinse':'💧','Moon dust':'☾','Star sparkles':'✦','Heart':'♡','Star':'★','Moon':'☾','Round':'◯'};
function iconifyAccessoryTiles(){for(let b of $('tray').children){let name=b.getAttribute('aria-label');if(!Object.hasOwn(accessoryIcons,name))continue;if(b.classList.contains('tile'))continue;b.className='tile';b.replaceChildren();let ico=document.createElement('span');ico.className='big';ico.textContent=accessoryIcons[name];let lab=document.createElement('span');lab.textContent=name;b.append(ico,lab);}}
const cloudRefreshIcons=cloud.refresh;cloud.refresh=function(){cloudRefreshIcons.call(this);iconifyAccessoryTiles()};
const n=window.BobaBay.nursery;if(n){const oldEnter=n.enter,oldRefresh=n.refresh;n.enter=function(){oldEnter.call(this);const p=saveData.play.nursery;if(p&&Array.isArray(p.babies)&&p.babies.length===this.babies.length){this.babies.forEach((b,i)=>{const q=p.babies[i];b.sleep=!!q.sleep;b.blanket=clamp(Number(q.blanket)||0,0,3)});this.selected=clamp(Number(p.selected)||0,0,this.babies.length-1)}this.refresh()};n.refresh=function(){oldRefresh.call(this);iconifyAccessoryTiles();const cols={Lavender:'#cfb3ef',Pink:'#f5bbd5',Mint:'#b1dfca',Gold:'#ffe1a2'};for(let b of $('tray').children){let name=b.getAttribute('aria-label');if(!Object.hasOwn(cols,name))continue;b.className='swatch';b.style.background=cols[name];b.textContent='';b.title=name}}}
if(E.scene?.id==='map')E.scene.enter?.();else E.scene?.refresh?.();
})();


/* Direct-touch refinements: no additional accounts or personal information. */
(function(){
'use strict';
if(window.__bobaDirectTouch)return;window.__bobaDirectTouch=true;
const root=$('app'),tray=$('tray'),dock=$('dock'),canvas=$('world'),sub=$('bb-sub');
const css=document.createElement('style');css.textContent=
'#app.bb-hide-tray #tray,#app.bb-hide-tray #bb-sub{display:none!important}#dock:empty{display:none}#dock .pill img,#bb-sub .pill img{width:30px;height:31px;object-fit:contain;pointer-events:none}#dock .pill{gap:5px}#bb-direct-basket[hidden],#bb-direct-collapse[hidden]{display:none}#bb-direct-basket.hot{background:#e4c7f7;outline:3px solid #ac76ce}#tray .bb-armed{outline:4px solid #a66cc6;outline-offset:-3px}#bb-direct-ghost{position:fixed;z-index:12000;width:105px;height:105px;object-fit:contain;pointer-events:none;transform:translate(-50%,-60%);filter:drop-shadow(0 5px 5px #69447655)}#bb-direct-ghost[hidden]{display:none}#bb-direct-ghost.textghost{font-size:54px;text-align:center;line-height:105px}#tray .bb-direct-drag,#dock .bb-direct-drag{touch-action:none}';
document.head.append(css);
let ghost=document.createElement('div');ghost.id='bb-direct-ghost';ghost.hidden=true;document.body.append(ghost);
function source(k){return window.BAY_EMBED?.[k]||'assets/'+ASSET_MANIFEST[k]?.file}
function header(id,icon,label,fn){let b=document.createElement('button');b.id=id;b.className='topbtn';b.type='button';b.textContent=icon;b.setAttribute('aria-label',label);b.title=label;b.onclick=fn;$('quiet').before(b);return b}
const editable=()=>E.scene===house||E.scene===lagoon;
const basket=header('bb-direct-basket','🧺','Put selected item away',()=>{let s=E.scene;if(editable()&&s.selectedObj)removeItem(s,s.selectedObj)});
const collapse=header('bb-direct-collapse','⌄','Show or hide inventory',()=>{let hidden=root.classList.toggle('bb-hide-tray');collapse.textContent=hidden?'⌃':'⌄';collapse.setAttribute('aria-expanded',String(!hidden))});
function removeItem(s,o,already=false){if(!o||!s.list().includes(o))return;if(!already)s.snapshot();s.list().splice(s.list().indexOf(o),1);s.motion.delete(o.id);s.poses.delete(o.id);s.selected=null;save();s.refresh()}
function rectHas(e,r){return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
function worldPoint(e){if(!rectHas(e,canvas.getBoundingClientRect()))return null;let p=E.coords(e);return p.x>=0&&p.x<=E.W&&p.y>=0&&p.y<=E.H?p:null}
function wire(b,onDrop){if(b.dataset.bbDirect)return;b.dataset.bbDirect='yes';b.classList.add('bb-direct-drag');let start=null,mode='',skip=false;let img=b.querySelector('img'),ico=b.querySelector('.big,.ico')?.textContent||'✦';
function clear(){start=null;mode='';ghost.hidden=true;ghost.replaceChildren()}
b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;start={x:e.clientX,y:e.clientY,id:e.pointerId,scene:E.scene,scroll:tray.scrollLeft,dockScroll:dock.scrollLeft};skip=false;mode='';try{b.setPointerCapture(e.pointerId)}catch{}});
b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>12){mode=Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<28?'scroll':'drag';skip=true;if(mode==='drag'){ghost.replaceChildren();if(img){let g=document.createElement('img');g.src=img.src;g.style.cssText='width:100%;height:100%;object-fit:contain';ghost.append(g);ghost.className=''}else{ghost.textContent=ico;ghost.className='textghost'}ghost.hidden=false}}if(mode==='scroll'){if(b.parentElement===dock)dock.scrollLeft=start.dockScroll-dx;else tray.scrollLeft=start.scroll-dx}else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let p=worldPoint(e),run=mode==='drag'&&start.scene===E.scene;clear();if(run&&p)onDrop(p);if(run)e.preventDefault()});
b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);
}
const pictures={Furniture:'classic_catalog_0_1',Beds:'catalog_1_4',Seats:'catalog_0_2',Kitchen:'classic_catalog_5_3',Tables:'catalog_2_0',Bath:'catalog_6_0',Storage:'classic_catalog_4_1',Garden:'potted_palm',Decor:'flower_pot',Lights:'touch_neon_heart',Rugs:'art_home_flower_rug',Toys:'teddy',Friends:'ruby',Pets:'capy',Dress:'rig_thumb_hoodie',Rooms:'room6_bedroom_thumb',Boba:'art_drink_taro',Bakery:'art_cupcake',Flavours:'art_drink_strawberry','Pearls & fruit':'art_pearls_brown',Decorate:'art_cup_star',Potions:'new_cloud_potion_lilac','Pet spa':'capy',Nursery:'capy_baby'};
function pictureButtons(){for(let b of [...dock.children,...(sub?[...sub.children]:[])]){let k=pictures[b.getAttribute('aria-label')];if(!k||!ASSET_MANIFEST[k]||b.querySelector('img'))continue;let i=document.createElement('img');i.src=source(k);i.alt='';b.querySelector('.ico')?.remove();b.prepend(i)}}
let lastScene=null,paint=null;
function sync(){let id=E.scene?.id;if(id!==lastScene){lastScene=id;root.classList.remove('bb-hide-tray');paint=null}basket.hidden=!editable();collapse.hidden=!tray.children.length;collapse.textContent=root.classList.contains('bb-hide-tray')?'⌃':'⌄';collapse.setAttribute('aria-expanded',String(!root.classList.contains('bb-hide-tray')));pictureButtons()}
const controls0=controls;controls=function(...args){controls0(...args);requestAnimationFrame(sync)};
function target(s,p,test){return [...s.list()].sort((a,b)=>b.y-a.y).find(o=>test(o)&&Math.abs(p.x-o.x)<o.w*.55&&p.y>o.y-objectHeight(o)-12&&p.y<o.y+20)}
function setClothing(s,o,field,value){if(!o||!isPerson(o))return;s.snapshot();rigSet(o.key,field,value,o);delete o.color;delete o.accessory;save();s.selected=o.id;s.refresh()}
function outfitDrops(s){if(s.category!=='Dress')return;for(let b of tray.querySelectorAll('.tile')){let name=b.getAttribute('aria-label');let v=RIG_STYLES.find(a=>a[1]===name),shoe=RIG_SHOES.find(a=>a[1]===name),acc=RIG_ACCESSORIES.find(a=>a[1]===name);if(s.dressTab==='Outfits'&&v)wire(b,p=>setClothing(s,target(s,p,isPerson),'style',v[0]));else if(s.dressTab==='Shoes'&&shoe)wire(b,p=>setClothing(s,target(s,p,isPerson),'shoe',shoe[0]));else if(s.dressTab==='Accessories'&&acc){let f=acc[0]==='sunglasses'?'face':['heart_bag','backpack'].includes(acc[0])?'bag':'head';wire(b,p=>setClothing(s,target(s,p,isPerson),f,acc[0]))}else if(!s.selectedObj||!isPerson(s.selectedObj)){let d=[...defs.values()].find(a=>a.cat==='People'&&a.name===name);if(d)wire(b,p=>s.placeItem(d.key,p,null))}}}
function armPaint(s){if(s.kind!=='house'||s.category!=='Paint'){if(paint?.scene===s)paint=null;return}for(let b of tray.querySelectorAll('.swatch')){let m=/^(wall|floor)\s+(#[0-9a-f]{6})$/i.exec(b.getAttribute('aria-label')||'');if(!m)continue;if(paint?.col===m[2]&&paint?.field===m[1])b.classList.add('bb-armed');b.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();paint={scene:s,room:s.room,field:m[1],col:m[2]};tray.querySelectorAll('.bb-armed').forEach(x=>x.classList.remove('bb-armed'));b.classList.add('bb-armed');notice(m[1]==='wall'?'Touch a wall.':'Touch the floor.')},true)}}
for(let s of [house,lagoon]){let refresh0=s.refresh; s.refresh=function(...args){refresh0.apply(this,args);armPaint(this);outfitDrops(this);sync()};let select0=s.select.bind(s);s.select=function(o){if(this.kind==='house'&&/neon|fairy lights/i.test(defs.get(o.key)?.name||'')){this.snapshot();o.unlit=!o.unlit;save()}select0(o)}}
const image0=E.img.bind(E);E.img=function(key,x,y,w,h,opts={}){if(this.scene===house&&/neon|fairy lights/i.test(defs.get(key)?.name||'')){let o=house.list().find(v=>v.key===key&&v.unlit&&Math.abs(v.x-v.w/2-x)<2&&Math.abs(v.y-objectHeight(v)-y)<2);if(o)opts={...opts,alpha:.24}}return image0(key,x,y,w,h,opts)};
function correctSurface(s,p,field){let mask=(s.roomState().classicArt&&ASSET_MANIFEST['classic_room6_'+s.room]?'classic_':'')+'room6_'+s.room+'_'+field;if(!ASSET_MANIFEST[mask]||!E.ready(mask))return true;try{let a=document.createElement('canvas');a.width=a.height=1;let c=a.getContext('2d');let im=E.load(mask);c.drawImage(im,clamp(Math.floor(p.x*im.naturalWidth/W),0,im.naturalWidth-1),clamp(Math.floor(p.y*im.naturalHeight/H),0,im.naturalHeight-1),1,1,0,0,1,1);return c.getImageData(0,0,1,1).data[3]>25}catch{return true}}
let hold=null;
function endHold(){if(hold){clearTimeout(hold.timer);clearInterval(hold.repeat);hold=null}}
const down0=E.down.bind(E),move0=E.move.bind(E),up0=E.up.bind(E),cancel0=E.cancel.bind(E);
E.down=function(e){down0(e);if(this.scene!==cafe||cafe.mode!=='drink'||cafe.tab==='Pearls & fruit')return;let hit=this.pointer?.hit,m=/^big-jar-(\d+)$/.exec(hit?.id||'');if(!m)return;let v=teaFlavours[(cafe.jarPage||0)*4+(+m[1])],p=this.pointer;if(!v)return;hold={p,fired:false};hold.timer=setTimeout(()=>{if(!hold||this.pointer!==p||p.moved)return;hold.fired=true;let pour=()=>{if(cafe.drink.layers.length<3&&!cafe.busy&&!cafe.served&&!cafe.drink.sealed)cafe.pour(v,hit.x+hit.w/2,hit.y+25)};pour();hold.repeat=setInterval(pour,940)},350)};
E.move=function(e){move0(e);if(this.pointer?.moved)endHold();basket.classList.toggle('hot',editable()&&!!this.pointer?.moved&&rectHas(e,basket.getBoundingClientRect()))};
E.up=function(e){let s=this.scene,a=this.pointer;if(hold?.fired&&a===hold.p)a.moved=true;endHold();basket.classList.remove('hot');if(a&&editable()&&a.moved&&s.drag?.o&&rectHas(e,basket.getBoundingClientRect())){let o=s.drag.o,recorded=s.drag.recorded;this.pointer=null;s.drag=null;removeItem(s,o,recorded);return}if(a&&!a.moved&&s===house&&paint?.scene===s&&paint.room===s.room&&s.category==='Paint'){let p=worldPoint(e);if(p){this.pointer=null;s.drag=null;if(correctSurface(s,p,paint.field)){s.snapshot();s.roomState()[paint.field]=paint.col;paint=null;save();s.refresh()}else notice(paint.field==='wall'?'Touch a wall.':'Touch the floor.');return}}up0(e)};
E.cancel=function(){endHold();ghost.hidden=true;basket.classList.remove('hot');cancel0()};
const nursery=window.BobaBay.nursery;
if(nursery){let r0=nursery.refresh;nursery.refresh=function(){r0.call(this);const actions={Bottle:'feed',Rock:'rock',Nap:'sleep',Play:'play','Wake up':'wake'};for(let b of dock.children){let k=actions[b.getAttribute('aria-label')];if(!k)continue;wire(b,p=>{let idx=this.babies.findIndex(o=>Math.abs(p.x-o.x)<185&&p.y>=o.y-284&&p.y<=o.y+70);if(idx>=0){this.selected=idx;this.care(k);this.refresh();save()}})}sync()}}
const c0=cloud.refresh;cloud.refresh=function(){c0.call(this);if(this.mode==='Pet spa'){for(let b of tray.children){let n=b.getAttribute('aria-label');if(!['None','Bow','Flower','Crown','Sun hat','Scarf'].includes(n))continue;wire(b,p=>{if(p.x>480&&p.x<1200&&p.y>250&&p.y<800){saveData.petLooks[this.pet]=n;save();this.refresh()}})}}sync()};
sync();
})();


/* Magic Recipes and Animal Friends — local, optional play. */
(function(){
'use strict';
if(window.__bobaMagicV2)return;window.__bobaMagicV2=true;
const svg=(key,body,w=400,h=300)=>{ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h],pivot:[.5,1]};window.BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>');E.images.delete(key)};
const P=(d,f='none',s='none',w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const O=(x,y,rx,ry,f,s='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const R=(x,y,w,h,r,f,s='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
const num=x=>Math.round(x*100)/100;
const group=(body,x=0,y=0,angle=0)=>'<g transform="translate('+num(x)+' '+num(y)+') rotate('+num(angle)+')">'+body+'</g>';
function star(x,y,r,f,s='none'){let d='';for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,z=i%2?r*.46:r;d+=(i?'L':'M')+num(x+Math.cos(a)*z)+' '+num(y+Math.sin(a)*z)+' '}return P(d+'Z',f,s,2)}
function heart(x,y,r,f,s='none'){return '<g transform="translate('+x+' '+y+') scale('+r/20+')">'+P('M0 18C-34 -4 -20 -27 0 -12C20 -27 34 -4 0 18Z',f,s,2)+'</g>'}
function flower(x,y,r,col='#f4b2ce'){let s='';for(let i=0;i<5;i++){let a=i*Math.PI*2/5;s+=O(num(x+Math.cos(a)*r*.6),num(y+Math.sin(a)*r*.6),r*.56,r*.56,col,'#b37996',1.4)}return s+O(x,y,r*.33,r*.33,'#ffdb85','#c79b53',1.4)}
const pals={
 capy:{name:'Moochi',type:'capy',col:['#fbd39a','#d9a36c','#ac744a','#815234'],size:230,dec:'orange'},
 capy_baby:{name:'Pip',type:'capy',col:['#ffe0ae','#e0b37e','#bf8b5e','#936342'],size:145,dec:'leaf'},
 capy_cream:{name:'Honey',type:'capy',col:['#fce0b5','#dbaf7d','#b98c60','#946b47'],size:223,dec:'flower'},
 axo_pink:{name:'Bubbles',type:'axo',col:['#ffe5ee','#f4a9c3','#df709a','#a54e7a'],size:205},
 axo_lilac:{name:'Plum',type:'axo',col:['#f5e8ff','#c8b0ec','#a080d6','#7857ad'],size:205},
 cat:{name:'Miso',type:'cat',col:['#fff9eb','#e9d6be','#c79263','#775645'],size:142},
 bunny:{name:'Bunny',type:'bunny',col:['#fff3dc','#ecc69d','#cf976f','#946b50'],size:148}
};
function palette(p){let [l,m,d,k]=p.col;return '<defs><linearGradient id="coat" x1=".18" y1=".02" x2=".72" y2="1"><stop stop-color="'+l+'"/><stop offset=".55" stop-color="'+m+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><radialGradient id="head" cx=".34" cy=".22" r=".95"><stop stop-color="'+l+'"/><stop offset=".72" stop-color="'+m+'"/><stop offset="1" stop-color="'+d+'"/></radialGradient><linearGradient id="accent" x1=".15" y1=".1" x2=".85" y2="1"><stop stop-color="'+m+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><radialGradient id="shine"><stop stop-color="#fffdf5" stop-opacity=".7"/><stop offset="1" stop-color="#fffdf5" stop-opacity="0"/></radialGradient><clipPath id="pool"><rect x="0" y="0" width="400" height="232"/></clipPath></defs>'}
function eyes(x,y,closed,k='#50342e'){return closed?P('M'+(x-8)+' '+y+' q8 9 16 0','none',k,4):O(x,y,6,8,k)+O(x-2,y-3,2.2,2.5,'#fffdf8')}
function water(frame){let s=P('M15 232 Q61 219 107 232 T199 232 T291 232 T383 232 L383 280 Q337 290 291 280 T199 280 T107 280 T15 280Z','#9be0f46b','#e9fbff',2.5);for(let i=0;i<3;i++){let x=33+i*122;s+=P('M'+x+' '+(251+i%2*12)+' q40 -10 80 0','none','#f2ffff',3)}return s}
function petArt(p,mode='idle',f=0){
 let [light,mid,dark,ink]=p.col,a=f*Math.PI/4,w=mode==='walk',sw=mode==='swim',rest=mode==='rest',feed=mode==='feed',cuddle=mode==='cuddle',spa=mode==='spa',blink=rest||cuddle||(mode==='idle'&&f===6),step=w?Math.sin(a)*18:0,bob=w?-Math.abs(Math.sin(a))*3:sw?Math.sin(a)*4:0;
 let s=palette(p)+(!sw?O(200,279,145,9,'#76503a16'):'');
 if(sw)s+='<g clip-path="url(#pool)">';
 s+='<g transform="translate(0 '+num(bob+(sw?23:0))+')">';
 if(p.type==='capy'){
  // Broad, continuous capybara silhouette with tiny ears and short, stocky paws.
  let leg=(x,ang,far=false)=>group(P('M-20 -9 Q-23 13 -18 37 Q-27 52 -8 54 H16 Q27 50 23 36 L22 -9Z',far?dark:'url(#coat)',ink,3.1)+P('M-8 47v5 M2 47v5 M12 46v5','none',ink,1.7),x,220,ang);
  if(!sw&&!rest)s+=leg(103,-step,true)+leg(281,step,true);
  let d=rest?'M37 220C37 165 84 143 137 144C184 141 219 151 245 170C258 130 255 91 286 74C309 60 348 65 364 87C383 103 389 128 384 152C379 175 356 185 338 188C345 225 310 266 272 277C206 289 102 283 64 264Q37 251 37 220Z':'M38 202C32 146 65 106 115 96C167 85 218 105 245 128C246 87 264 52 302 48C339 41 368 63 380 89C391 112 388 144 377 159C367 173 345 181 324 180C324 222 302 255 267 270C217 282 111 275 71 250C51 236 43 219 38 202Z';
  s+=P(d,'url(#coat)',ink,4.3)+O(129,145,79,43,'url(#shine)');
  if(!sw&&!rest)s+=leg(118,step)+leg(292,-step);
  if(rest)s+=P('M86 264 Q94 247 123 248Q151 255 142 277H98Z M276 265Q291 247 316 255Q335 270 317 278H281Z','url(#coat)',ink,3);
  for(let i=0;i<23;i++){let x=65+i*47%160,y=(rest?183:125)+i*29%82;s+=P('M'+x+' '+y+' q5 -4 11 -4','none',i%3===0?'#fff5d980':'#9f673d32',1.5)}
  let hy=rest?22:0,hx=rest?-7:0;
  let head=P('M257 100Q244 82 249 66Q249 54 263 50Q282 49 284 67Q283 76 277 81','url(#head)',ink,3.7)+O(264,64,8,10,'#ba825e',ink,1.6);
  head+=P('M317 54Q315 37 331 35Q348 36 350 55L340 64Z','url(#head)',ink,3.5)+O(332,47,7,7,'#be8e69');
  head+=P('M345 85C362 81 375 94 379 116Q386 138 373 152Q357 164 342 151Q328 137 331 115Q333 95 345 85Z','url(#accent)',ink,2.2);
  head+=O(353,106,3.2,4.2,'#52392a')+O(371,110,2.8,3.5,'#52392a');
  head+=feed?O(359,141,7,4+Math.abs(Math.sin(a))*4,'#5f3d2c'):P('M361 119Q360 137 349 142Q341 141 337 135','none','#60402b',2.7);
  head+=eyes(298,104,blink)+O(313,132,13,7,'#e9987c80');
  if(p.dec==='orange')head+=O(299,38,25,17,'#f8b64c','#aa743c',2.6)+O(291,32,9,4,'#ffe2a0')+P('M300 23Q301 9 318 15Q314 28 300 23Z','#84ad55','#5b8441',2);
  if(p.dec==='leaf')head+=P('M295 47Q270 24 289 24Q304 29 302 47Q312 26 326 32Q327 45 302 49Z','#91b96a','#69934a',2.4);
  if(p.dec==='flower')head+=flower(263,58,15);
  s+=group(head,hx,hy,0);
 }else if(p.type==='axo'){
  // Tail bends independently; external gills and tiny limbs follow the same body.
  let tail=group(P('M-12 -30C-70 -35 -101 -75 -120 -44Q-143 -13 -107 17Q-73 47 -12 23Z','url(#accent)',ink,3.6)+P('M-18 -14Q-75 -25 -106 -35','none','#fff8f9a0',3),151,194,sw?Math.sin(a)*19:w?Math.sin(a)*10:Math.sin(a)*3);
  s+=tail+P('M112 188Q98 143 161 133Q218 130 271 161Q287 202 254 236Q218 272 158 249Q122 234 112 188Z','url(#coat)',ink,3.7);
  let foot=(x,angle)=>group(P('M-12 -7Q-25 15 -15 34Q-5 44 17 25L23 -8Z','url(#coat)',ink,2.8),x,225,angle);
  s+=foot(143,sw?-40+step:step)+foot(230,sw?30-step:-step);
  for(let side of [-1,1])for(let j=0;j<3;j++){let x=210+side*75,y=103+j*25;let bend=sw?Math.sin(a+j*.7)*8:Math.sin(a+j)*2;
   s+=group(P('M0 12C'+(side*26)+' -22 '+(side*65)+' -34 '+(side*59)+' -7Q'+(side*49)+' 16 0 24Z','url(#accent)',ink,3)+P('M'+(side*12)+' 11Q'+(side*34)+' -10 '+(side*47)+' -7','none','#fff5ffab',3),x,y,side*(bend+j*9-9))}
  s+=P('M129 124C129 68 164 54 212 55C269 55 304 82 304 133Q306 183 262 201Q212 221 164 200Q127 184 129 124Z','url(#head)',ink,4.2)+O(174,90,36,19,'url(#shine)');
  s+=eyes(174,131,blink,'#4d3246')+eyes(259,131,blink,'#4d3246')+O(155,155,14,9,'#ef83acaa')+O(278,155,14,9,'#ef83acaa');
  s+=feed?O(216,158,8,5+Math.abs(Math.sin(a))*5,'#7d455f'):P('M201 154q7 9 15 1q8 8 15 -1','none','#744457',3.2);
  if(p.type==='axo'&&p.name==='Plum')s+=flower(269,82,12,'#ffe5a8');
 }else{
  let cat=p.type==='cat';
  if(cat)s+=group(P('M0 0Q-39 -12 -47 -56Q-52 -78 -31 -79Q-12 -79 -14 -53Q-9 -26 13 -16','none',ink,15)+P('M0 0Q-39 -12 -47 -56Q-52 -78 -31 -79Q-12 -79 -14 -53Q-9 -26 13 -16','none',dark,10),129,225,w?step:Math.sin(a)*3);
  else s+=O(127,218,24,23,light,ink,2.5);
  s+=P('M125 213Q107 161 146 142Q197 121 243 147Q282 164 275 219Q267 267 202 273Q141 275 125 213Z','url(#coat)',ink,3.6);
  for(let i=0;i<2;i++)s+=group(O(0,0,24,24,'url(#coat)',ink,2.5),164+i*76,252,w?(i?step:-step):0);
  if(cat){s+=P('M120 109L120 43Q125 28 140 43L183 78 M224 79L274 37Q288 28 287 50L290 113','url(#coat)',ink,4)+P('M132 84L133 51L161 78 M246 78L276 51L277 91','#f5b5b7',ink,2)}
  else for(let side of [-1,1])s+=group(P('M-17 31Q-36 -8 -25 -55Q-16 -80 1 -63Q22 -40 19 7L17 31Z','url(#coat)',ink,3.5)+O(-2,-21,10,33,'#efb7b2'),201+side*48,99,side*(18+(w?step*.2:0)));
  s+=P('M118 130C119 83 152 66 201 66Q252 66 281 100Q300 139 277 172Q247 207 197 205Q143 206 123 176Q108 157 118 130Z','url(#head)',ink,4);
  if(cat)s+=P('M121 124Q123 83 175 71Q189 89 174 123Q146 137 121 124Z',dark)+P('M229 71Q270 78 283 110Q260 126 239 115Z','#bf895e');
  s+=eyes(163,137,blink)+eyes(239,137,blink)+O(142,161,12,7,'#eaa4a0')+O(260,161,12,7,'#eaa4a0')+P('M193 149Q201 143 209 149L201 156Z','#935b53')+P('M201 156q-6 8 -13 4 M201 156q6 8 13 4','none',ink,2.6);
  if(cat)s+=P('M126 149l-29 -6 M125 157l-30 4 M279 148l28 -6 M280 158l29 3','none',ink,2.1);
 }
 s+='</g>';
 if(sw)s+='</g>'+water(f);
 if(cuddle)s+=heart(207,32,15,'#f5a6ce','#b76c9b');
 if(spa)for(let i=0;i<6;i++)s+=O(64+i*54,237-(i%3)*13,13,13,'#f5fbffbd','#a8d9ee',2)+O(60+i*54,233-(i%3)*13,4,4,'#fff');
 return s
}
const keys=Object.keys(pals),modes=['idle','walk','swim','feed','cuddle','spa'];
for(let k of keys){let p=pals[k];svg(k,petArt(p));addDef(k,p.name+(p.type==='capy'?' · capybara':''),'Pets',p.size);
 for(let mode of modes)for(let i=0;i<8;i++)svg('bbpet_'+k+'_'+mode+'_'+i,petArt(p,mode,i));
 for(let mode of ['walk','swim'])for(let i=0;i<4;i++)svg('pet_'+k+'_'+mode+'_'+i,petArt(p,mode,i*2));
 svg('pet_'+k+'_rest',petArt(p,'rest'))
}
const aliases={classic_capy:'capy',classic_axo_pink:'axo_pink',classic_axo_lilac:'axo_lilac'};
for(let [k,v] of Object.entries(aliases)){window.BAY_EMBED[k]=window.BAY_EMBED[v];ASSET_MANIFEST[k]={...ASSET_MANIFEST[v]};E.images.delete(k);if(defs.has(k)){defs.get(k).name=pals[v].name+' · classic'}for(let i=0;i<4;i++)for(let mode of ['walk','swim']){let a='pet_'+k+'_'+mode+'_'+i,b='pet_'+v+'_'+mode+'_'+i;window.BAY_EMBED[a]=window.BAY_EMBED[b];ASSET_MANIFEST[a]={...ASSET_MANIFEST[b]};E.images.delete(a)}}
const unique=(s,u)=>s.replace(/id="(coat|head|accent|shine|pool)"/g,(_,k)=>'id="'+k+u+'"').replace(/url\(#(coat|head|accent|shine|pool)\)/g,(_,k)=>'url(#'+k+u+')');
svg('capy_family','<g transform="scale(.68)">'+unique(petArt(pals.capy),'a')+'</g><g transform="translate(250 0) scale(.68)">'+unique(petArt(pals.capy_cream),'b')+'</g><g transform="translate(174 106) scale(.47)">'+unique(petArt(pals.capy_baby),'c')+'</g>',530,255);
const canonical=k=>aliases[k]||k;
const reactions=new WeakMap(),dives=new WeakMap();let spaAt=-1e5,spaKind='spa';
function getActor(k,x,y,w,h){let s=E.scene,a=s===house||s===lagoon?s.list():s===park?s.actors:s===window.BobaBay.nursery?s.babies:[];return a?.filter(o=>canonical(o.key)===k).sort((a,b)=>Math.hypot(a.x-x-w/2,a.y-y-h)-Math.hypot(b.x-x-w/2,b.y-y-h))[0]}
const image0=E.img.bind(E);
E.img=function(key,x,y,w,h,opts={}){
 if(typeof key!=='string'||w<75||h<60)return image0(key,x,y,w,h,opts);
 let k=keys.concat(Object.keys(aliases)).sort((a,b)=>b.length-a.length).find(v=>key===v||key.startsWith('pet_'+v+'_'));if(!k)return image0(key,x,y,w,h,opts);k=canonical(k);
 let s=this.scene,o=getActor(k,x,y,w,h),m=o&&s.motion?.get(o.id),r=o&&reactions.get(o);
 let mode=key.includes('_rest')?'rest':key.includes('_swim_')?'swim':key.includes('_walk_')?'walk':'idle';
 if(m?.kind==='slide')mode=pals[k].type==='axo'?'swim':'walk';else if(m?.kind==='walk'||m?.kind==='swim')mode=m.kind;
 if(o&&s===park&&o.walk)mode='walk';
 if(o&&s===window.BobaBay.nursery){if(o.sleep)mode='rest';else if(this.time-o.at<3000){if(o.action==='feed')mode='feed';if(o.action==='rock')mode='cuddle';if(o.action==='play')mode='walk'}}
 if(s===cloud&&cloud.mode==='Pet spa'&&canonical(cloud.pet)===k&&this.time-spaAt<2200)mode=spaKind;
 if(r&&this.time-r.at<r.ms&&mode!=='rest'&&!m)mode=r.kind;
 let t=this.quiet?0:this.time,offset=(o?.x||0)*5,frame=this.quiet?0:mode==='idle'?Math.floor(((t+offset)%4800)/220)%5:Math.floor((t+offset)/105)%8;
 if(mode==='idle'&&!this.quiet&&(t+offset)%4800>4590&&(t+offset)%4800<4750)frame=6;
 let dest=mode==='rest'?'pet_'+k+'_rest':'bbpet_'+k+'_'+mode+'_'+frame;if(!ASSET_MANIFEST[dest])dest=k;
 let stretch=1,dy=0,ang=opts.angle||0;
 if(!this.quiet){if(mode==='idle'||mode==='rest')stretch=1+Math.sin((t+offset)*.003)*.013;if(mode==='cuddle')ang+=Math.sin(t*.006)*.045;if(mode==='swim')ang+=Math.sin(t*.004)*.025}
 let dive=o&&dives.get(o);if(dive){let u=clamp((this.time-dive)/1600,0,1);if(u>=1)dives.delete(o);else{let z=Math.sin(u*Math.PI);dy=h*.18*z;opts={...opts,alpha:(opts.alpha??1)*(1-.65*z)};dest='bbpet_'+k+'_swim_'+frame}}
 let nh=h*stretch;return image0(dest,x,y+h-nh+dy,w,nh,{...opts,angle:ang})||image0(k,x,y,w,h,opts)
};
const feed0=DollScene.prototype.feed;DollScene.prototype.feed=function(o){if(o&&pals[canonical(o.key)])reactions.set(o,{kind:'feed',at:E.time,ms:2200});return feed0.call(this,o)};
const slide0=DollScene.prototype.slide;
DollScene.prototype.slide=function(o){if(!o||!pals[canonical(o.key)]||this.kind!=='lagoon')return slide0.call(this,o);if(this.motion.has(o.id))return;this.snapshot();this.poses.delete(o.id);let s=this,token={kind:'walk',start:E.time};this.motion.set(o.id,token);
 let pts=[[o.x,o.y],[365,499],[345,355],[405,280],[465,340],[519,414],[591,475],[625,535]],lengths=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1])),total=lengths.reduce((a,b)=>a+b,0);
 E.tween(clamp(total*2.1,1800,4000),t=>{if(s.motion.get(o.id)!==token)return;let d=t*total,i=0;while(i<lengths.length-1&&d>lengths[i])d-=lengths[i++];let a=pts[i],b=pts[i+1],u=clamp(d/Math.max(1,lengths[i]),0,1);token.kind=i>=3?'slide':'walk';o.flip=b[0]<a[0];o.x=a[0]+(b[0]-a[0])*u;o.y=a[1]+(b[1]-a[1])*u},()=>{if(s.motion.get(o.id)!==token)return;s.motion.delete(o.id);s.splash(o.x,o.y);save()})};
for(let s of [house,lagoon]){let r0=s.refresh;s.refresh=function(...args){r0.apply(this,args);let o=this.selectedObj,bar=$('overlay').querySelector('.bb-tools');if(!o||!pals[canonical(o.key)]||!bar)return;let add=(ico,label,fn)=>{if([...bar.children].some(b=>b.getAttribute('aria-label')===label))return;let b=button('',fn,{type:'tool',aria:label});b.textContent=ico;b.title=label;bar.append(b)};
 if(this.kind==='lagoon')add('💧','Dive',()=>{if(!E.quiet)dives.set(o,E.time);this.splash(o.x,o.y)});
 else add('🥬','Feed',()=>this.feed(o));
 add('♡','Cuddle',()=>{this.poses.delete(o.id);reactions.set(o,{kind:'cuddle',at:E.time,ms:2200});this.fx.push({x:o.x,y:o.y-objectHeight(o)*.7,t:E.time,type:'heart'})});
 add('☾','Rest or wake',()=>{if(this.poses.get(o.id)==='rest')this.poses.delete(o.id);else{this.motion.delete(o.id);this.poses.set(o.id,'rest')}save()})
}}
// Recipe workshop: illustrated jars, optional recipe cards and open-ended mixing.
const ingredients=[
 ['glitter','Pink glitter','#f2a2d5','glitter'],['stars','Gold stars','#ffd675','star'],['cloud','Cloud fluff','#e3dafa','cloud'],['moon','Moon dust','#ffe0a2','moon'],['heart','Heart petals','#f4a0c7','heart'],
 ['rainbow','Rainbow syrup','#b4a2ef','rainbow'],['pearls','Strawberry pearls','#f3a0bb','pearl'],['sleep','Sleepy sparkles','#b69ade','sleep'],['bubbles','Bubble foam','#acdff4','bubble'],['crystal','Blue crystals','#85c6f0','crystal'],
 ['silver','Silver glitter','#dce9f7','glitter'],['lavender','Lavender drops','#c1a2ec','drop'],['honey','Sunshine honey','#ffc777','drop'],['mint','Mint mist','#b1e5cb','cloud'],['flowers','Flower petals','#f9bfd2','flower']
].map(([id,name,col,shape])=>({id,name,col,shape}));
const ing=Object.fromEntries(ingredients.map(v=>[v.id,v]));
const recipes=[
 ['calm','Calm Cloud Potion',['cloud','lavender','silver'],'#c5baf5','cloud'],
 ['friends','Friendship Fizz',['heart','pearls','rainbow','stars'],'#f2a0cb','heart'],
 ['brave','Brave Bubble Potion',['honey','crystal','bubbles'],'#ffcf77','star'],
 ['sleepy','Sleepy Star Potion',['moon','sleep','lavender'],'#a88de0','moon'],
 ['rainbow','Rainbow Magic Potion',['rainbow','glitter','stars'],'#f2b6db','rainbow'],
 ['spa','Capybara Spa Potion',['mint','flowers','bubbles'],'#aee1cf','flower']
].map(([id,name,ids,col,shape])=>({id,name,ids,col,shape}));
const recipe=Object.fromEntries(recipes.map(r=>[r.id,r]));
function symbol(k,x,y,r,col){let line='#ad80b8';
 if(k==='heart')return heart(x,y,r,col,line);
 if(k==='star'||k==='sleep')return star(x,y,r,col,'#cb9c61');
 if(k==='glitter')return star(x,y,r,col,line)+star(x-r*.8,y-r*.7,r*.31,'#fff3af')+star(x+r*.8,y+r*.4,r*.3,'#fff');
 if(k==='cloud')return O(x-r*.55,y+r*.18,r*.53,r*.43,col,line,1.4)+O(x,y-r*.13,r*.67,r*.62,col,line,1.4)+O(x+r*.58,y+r*.18,r*.48,r*.42,col,line,1.4)+R(x-r*.91,y+r*.04,r*1.82,r*.44,r*.2,col);
 if(k==='moon')return P('M'+num(x+r*.26)+' '+num(y-r)+' A'+r+' '+r+' 0 1 0 '+num(x+r*.86)+' '+num(y+r*.51)+' A'+num(r*.88)+' '+num(r*.88)+' 0 0 1 '+num(x+r*.26)+' '+num(y-r)+'Z',col,'#c4a068',2);
 if(k==='rainbow')return ['#f38cbb','#ffcf78','#9ce0bd','#8bcff1','#ba9be9'].map((v,i)=>{let z=num(r*(1-i*.16));return P('M'+num(x-z)+' '+num(y+r*.4)+' A'+z+' '+z+' 0 0 1 '+num(x+z)+' '+num(y+r*.4),'none',v,r*.17)}).join('');
 if(k==='flower')return flower(x,y,r*.9,col);
 if(k==='crystal')return P('M'+x+' '+num(y-r)+'L'+num(x+r*.72)+' '+num(y-r*.18)+'L'+num(x+r*.42)+' '+num(y+r)+'H'+num(x-r*.43)+'L'+num(x-r*.72)+' '+num(y-r*.18)+'Z',col,'#619aca',2)+P('M'+x+' '+num(y-r)+'V'+num(y+r)+' M'+num(x-r*.72)+' '+num(y-r*.18)+'L'+x+' '+num(y+r*.1)+'L'+num(x+r*.72)+' '+num(y-r*.18),'none','#e9faff',2);
 if(k==='drop')return P('M'+x+' '+num(y-r)+'Q'+num(x+r)+' '+y+' '+num(x+r*.7)+' '+num(y+r*.55)+'Q'+x+' '+num(y+r*1.5)+' '+num(x-r*.7)+' '+num(y+r*.55)+'Q'+num(x-r)+' '+y+' '+x+' '+num(y-r)+'Z',col,line,2);
 return O(x,y,r*.8,r*.8,col,k==='bubble'?'#77aecf':line,1.8)+O(x-r*.27,y-r*.28,r*.2,r*.14,'#fffdf9dd')
}
function jar(v){let s='<defs><linearGradient id="j" x1=".1" y1=".02" x2=".9" y2="1"><stop stop-color="#fffaff"/><stop offset=".5" stop-color="'+v.col+'"/><stop offset="1" stop-color="#e9caee"/></linearGradient></defs>';
 s+=O(80,155,55,6,'#75508f20')+P('M50 34H110V52Q146 65 145 108Q145 154 80 158Q15 154 15 108Q14 65 50 52Z','url(#j)','#a772b7',3.2)+R(51,13,58,25,8,'#e6b47b','#b08253',2.4)+O(80,13,29,7,'#ffe9b5','#b08253',2)+R(46,34,68,12,6,'#eed4f2','#aa81be',2);
 for(let i=0;i<5;i++)s+=symbol(v.shape,45+(i%3)*34,89+Math.floor(i/3)*32,13,v.shape==='star'?'#ffdc7e':v.shape==='moon'?'#ffe9b5':v.shape==='cloud'?'#fff9ff':v.col);
 return s+P('M34 70Q23 91 31 113','none','#fffafa',5.8)+O(119,67,6,10,'#fff9')+star(120,128,7,'#fff4be')+R(106,40,42,40,10,'#fff8ea','#c29ace',2)+symbol(v.shape,127,60,12,v.col)
}
function bottle(r){let s='<defs><linearGradient id="b" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#fff7ff"/><stop offset=".48" stop-color="'+r.col+'"/><stop offset="1" stop-color="#b08bda"/></linearGradient></defs>';
 let d=r.shape==='heart'?'M76 48H124V64C183 48 200 128 100 188C0 128 17 48 76 64Z':'M76 48H124V66Q182 79 176 143Q172 187 100 190Q28 187 24 143Q18 79 76 66Z';
 s+=O(100,192,67,6,'#75518f20')+P(d,'url(#b)','#9a69b2',4)+R(76,16,48,31,8,'#d9a268','#b4804d',2.8)+O(100,16,24,7,'#ffe5b0','#b4804d',2)+R(70,40,60,13,6,'#f4cbed','#b67ebc',2);
 for(let j=0;j<11;j++)s+=star(48+j*29%102,95+j*37%75,3+j%4,'#fff9ce');
 return s+symbol(r.shape,100,127,33,r.shape==='cloud'?'#fffaff':r.shape==='moon'?'#ffe4a6':r.shape==='star'?'#ffdc78':'#ffe1ee')+P('M51 86Q36 107 44 137','none','#fffaffcf',6)+P('M91 61Q51 35 47 59Q43 78 91 66M109 61Q149 35 153 59Q157 78 109 66','none','#fff5e7',8)+O(100,63,11,9,'#ffdfa0','#b38772',2)
}
for(let v of ingredients)svg('magic_ing_'+v.id,jar(v),160,170);
for(let r of recipes)svg('magic_bottle_'+r.id,bottle(r),200,200);
svg('magic_bottle_free',bottle({col:'#c8ade9',shape:'rainbow'}),200,200);
const old=saveData.magicRecipes||{};
const state={recipe:recipe[old.recipe]||old.recipe==='free'?old.recipe:'calm',mix:Array.isArray(old.mix)?old.mix.filter(k=>ing[k]).slice(-20):[],collection:Array.isArray(old.collection)?old.collection.filter(v=>v&&typeof v.id==='string'&&Array.isArray(v.ids)).slice(-24):[],history:[],stirAt:-1e5,effectAt:-1e5,effect:null,drag:null,page:0};
if(!old.collection&&Array.isArray(saveData.potions))state.collection=saveData.potions.filter(v=>v&&typeof v.color==='string').slice(-24).map(v=>({id:'free',name:'My magic mix',ids:[],col:v.color}));
function persist(){saveData.magicRecipes={recipe:state.recipe,mix:state.mix.slice(),collection:state.collection.slice(-24)};save()}
function ready(r,m=state.mix){return !!r&&r.ids.every(k=>m.includes(k))}
function match(){return ready(recipe[state.recipe])?recipe[state.recipe]:state.recipe==='free'?null:recipes.find(r=>ready(r))||null}
function color(){return state.mix.length?mixHex(state.mix.map(k=>ing[k].col)):'#e4d6f3'}
function remember(){state.history.push(state.mix.slice());if(state.history.length>32)state.history.shift()}
function add(id){if(!ing[id]||state.mix.length>=20)return;remember();state.mix.push(id);state.stirAt=E.time;persist()}
function select(id){if(!recipe[id]&&id!=='free')return;state.recipe=id;persist();cloud.refresh()}
function stir(){state.stirAt=E.time}
function undo(){if(state.history.length)state.mix=state.history.pop();else state.mix.pop();persist()}
function empty(){if(state.mix.length){remember();state.mix=[];persist()}}
function finish(){if(!state.mix.length)return;let r=match(),b={id:r?.id||'free',name:r?.name||'My magic mix',ids:[...state.mix],col:r?.col||color()};state.collection.push(b);state.collection=state.collection.slice(-24);state.mix=[];state.history=[];state.page=0;showEffect(b);persist();return b}
function showEffect(b){state.effect=b;state.effectAt=E.time}
const oldRefresh=cloud.refresh,oldDraw=cloud.draw,oldTap=cloud.tap,oldMove=cloud.pointerMove;
const css=document.createElement('style');css.textContent='#tray .magic-card{width:126px;height:88px}#tray .magic-card img{width:92px;height:61px}#tray .magic-card span{font-size:11px}';document.head.append(css);
cloud.refresh=function(){if(this.mode!=='Potions'){oldRefresh.call(this);if(this.mode==='Pet spa'){let t=$('tray');t.append(tile('Cuddle','capy',()=>{spaAt=E.time;spaKind='cuddle'}),tile('Dry off','bunny',()=>{this.bath=[];spaAt=E.time;spaKind='idle'}));if(state.collection.length)t.append(tile('Magic bath','magic_bottle_spa',()=>{this.bath=[];for(let i=0;i<26;i++)this.bath.push({x:600+i*49%480,y:400+i*67%300,type:'water'});spaAt=E.time;spaKind='spa'}))}return}
 let d=[button('Cloud Cove',()=>this.switch('Islands'),{icon:'☁'}),button('Undo',undo,{icon:'↶'}),button('Empty bowl',empty,{icon:'×'})],t=recipes.map(r=>{let b=tile(r.name,'magic_bottle_'+r.id,()=>select(r.id));b.classList.add('magic-card');b.setAttribute('aria-pressed',String(state.recipe===r.id));return b});
 let b=tile('Free mix','magic_bottle_free',()=>select('free'));b.classList.add('magic-card');b.setAttribute('aria-pressed',String(state.recipe==='free'));t.push(b);controls('Magic Potion Studio',d,t)};
cloud.tap=function(p){if(this.mode==='Potions')return;if(this.mode==='Pet spa'){spaAt=E.time;spaKind='spa'}return oldTap.call(this,p)};
cloud.pointerMove=function(p,a){if(this.mode==='Potions')return;if(this.mode==='Pet spa'){spaAt=E.time;spaKind='spa'}return oldMove.call(this,p,a)};
function imgIng(id,x,y,w,h){E.contain('magic_ing_'+id,x,y,w,h)}
function imgBottle(b,x,y,w,h){E.contain('magic_bottle_'+(recipe[b?.id]?b.id:'free'),x,y,w,h)}
function chip(c,id,x,y,w=91){rounded(c,x,y,w,91,18,'#fff8f6','#d7b3e4',3);imgIng(id,x+8,y+5,w-16,77)}
function sceneButton(c,id,label,x,y,w,h,col,fn){rounded(c,x,y,w,h,Math.min(25,h/2),col,'#ba89ce',4);txt(c,label,x+w/2,y+h/2,29);E.hit(id,x,y,w,h,fn)}
function drawMagic(c){
 E.cover('world_cloud');c.fillStyle='#e8d7f64a';c.fillRect(0,0,W,H);
 // Ingredient cabinet, mixing bowl and recipe book — all at once, no modal.
 rounded(c,42,65,590,682,31,'#fff4f9f5','#c99bdc',5);txt(c,'Magic ingredients',337,106,32);
 for(let i=0;i<ingredients.length;i++){let v=ingredients[i],x=58+i%5*113,y=145+Math.floor(i/5)*183;
  rounded(c,x,y,108,163,17,'#f6e8f8','#dfbde8',2);imgIng(v.id,x+1,y+3,106,121);txt(c,v.name.split(' ').slice(0,-1).join(' '),x+54,y+134,18);txt(c,v.name.split(' ').at(-1),x+54,y+154,18);E.hit('ingredient-'+v.id,x,y,108,163,()=>add(v.id),{start:p=>{state.drag={id:v.id,p,moved:false}},move:(p,a)=>{if(state.drag){state.drag.p=p;state.drag.moved=a.moved}},end:(p,a)=>{if(a.moved&&p.x>=635&&p.x<=1188&&p.y>=225&&p.y<=750)add(v.id);state.drag=null},cancel:()=>state.drag=null})}
 // Cauldron; gently moving layers, bubbles and the ingredients you added.
 let x=902,y=453,amount=state.mix.length,fill=color(),phase=E.quiet?0:E.time*.002;
 oval(c,x,740,226,24,'#75518e30');rounded(c,682,426,441,275,98,grad(c,682,426,441,275,['#f4d2fc','#cca1ed','#9566bb']),'#8854a7',5);oval(c,x,431,247,76,'#e8c8f5','#9a6db4',6);oval(c,x,438,222,55,amount?fill:'#e5d6f2','#fff9ff',4);
 c.save();c.beginPath();c.ellipse(x,438,219,51,0,0,Math.PI*2);c.clip();
 for(let i=0;i<22&&amount;i++){let a=i*2.399+phase,rad=27+i*8;oval(c,x+Math.cos(a)*rad,438+Math.sin(a)*rad*.23,4+i%4,5+i%3,'#fff9');if(i%4===0)sparkle(c,x+Math.cos(a)*rad,438+Math.sin(a)*rad*.2,7,'#fff5aa')}c.restore();
 txt(c,'✧',x,596,78,'#fff1c3');txt(c,amount?amount+' ingredients':'Make your magic',x,657,28,'#fff9ff');
 if(!E.quiet&&E.time-state.stirAt<1200){let a=(E.time-state.stirAt)*.008;for(let j=0;j<8;j++){let z=a+j*.78;oval(c,x+Math.cos(z)*184,420+Math.sin(z)*38,7,7,'#fff8')}}E.hit('cauldron',654,350,499,368,stir,{start:stir,move:stir,end:()=>{}});
 sceneButton(c,'stir','↻  Stir',676,258,211,69,'#f6dcfa',stir);sceneButton(c,'bottle','♡  Bottle',903,258,217,69,amount?'#ffdce8':'#eadcf3',finish);
 // Recipe card. Missing ingredients are pictured without an error score.
 rounded(c,1190,65,442,682,32,'#fff6f7f7','#cc9bdb',5);
 let r=recipe[state.recipe];txt(c,r?'Recipe card':'Free mix',1411,106,32);
 imgBottle(r||{id:'free'},1300,127,222,222);
 txt(c,r?.name||'Make anything you like',1411,364,24);
 let req=r?.ids||[];
 for(let i=0;i<req.length;i++){let id=req[i],yy=396+i*74;
  rounded(c,1215,yy,391,66,18,state.mix.includes(id)?'#e4f4e9':'#fff8f8','#e0c3e6',2);imgIng(id,1224,yy+4,63,58);txt(c,ing[id].name,1396,yy+34,23);if(state.mix.includes(id))txt(c,'✓',1573,yy+34,27,'#60977d')}
 if(r&&ready(r))txt(c,'Ready to bottle!',1411,716,27,'#6d9579');else if(!r)txt(c,'Any combination',1411,704,27,'#9670ad');
 // Recent collection, retained across visits and reloads.
 rounded(c,42,764,1590,154,28,'#fff7f7f4','#caa3dc',4);txt(c,'My potions',168,811,27);txt(c,String(state.collection.length),168,851,23,'#976fa9');
 let list=state.collection.slice().reverse().slice(state.page*8,state.page*8+8);
 list.forEach((b,i)=>{let xx=270+i*157;imgBottle(b,xx,779,125,105);txt(c,b.name.replace(' Potion','').slice(0,18),xx+62,899,17);E.hit('saved-'+i,xx,777,125,135,()=>showEffect(b))});
 if(state.collection.length>8){sceneButton(c,'collection-prev','‹',204,845,52,52,'#f3e2f7',()=>{state.page=Math.max(0,state.page-1)});sceneButton(c,'collection-next','›',1571,845,52,52,'#f3e2f7',()=>{state.page=Math.min(Math.ceil(state.collection.length/8)-1,state.page+1)})}
 let dt=E.time-state.effectAt;if(state.effect&&dt<2400){let b=state.effect,u=E.quiet?0:dt/2400;c.save();c.globalAlpha=E.quiet?.9:Math.min(1,(1-u)*1.6);let r=recipe[b.id],shape=r?.shape||'rainbow';
  if(shape==='rainbow'){for(let j=0;j<5;j++){c.beginPath();c.arc(x,585,130+j*13,Math.PI,Math.PI*2);c.lineWidth=12;c.strokeStyle=['#f79fca','#ffd87a','#a7dec4','#9acdf2','#c1a1eb'][j];c.stroke()}}
  else for(let j=0;j<15;j++){let a=j*2.399+u*1.2,rad=55+u*145,xx=x+Math.cos(a)*rad,yy=438+Math.sin(a)*rad*.66-u*120;if(shape==='cloud'||shape==='flower'||b.id==='brave'){oval(c,xx,yy,8+j%5*3,8+j%5*3,'#fff9','#fefaff',2)}else if(shape==='heart')txt(c,'♥',xx,yy,24+j%4*5,'#fa8dbf');else sparkle(c,xx,yy,12+j%4*3,b.id==='sleepy'?'#fff2b0':'#fff9e0')}
  imgBottle(b,x-70,350-u*40,140,140);c.restore()}
 if(state.drag?.moved){let {id,p}=state.drag;imgIng(id,p.x-57,p.y-65,114,130)}
}
cloud.draw=function(c){if(this.mode==='Potions')return drawMagic(c);return oldDraw.call(this,c)};
window.BobaBay.magicRecipes={recipes,ingredients,state,add,select,stir,undo,empty,finish,ready};
window.BobaBay.magicEdition='recipes-2';
if(E.scene?.id==='cloud')cloud.refresh();else E.scene?.refresh?.();
})();


/* Illustrated pets and the optional Cloud Cove recipe laboratory. */
(function(){
'use strict';
if(window.__bobaMagicPets)return;
window.__bobaMagicPets='2026-12-22-recipes';
const adult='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';
const baby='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';
const register=(k,src,w,h)=>{window.BAY_EMBED[k]=src;ASSET_MANIFEST[k]={file:k+'.webp',size:[w,h]};E.images.delete(k)};
const copy=(k,old)=>{if(!window.BAY_EMBED[old])return false;window.BAY_EMBED[k]=window.BAY_EMBED[old];ASSET_MANIFEST[k]={...ASSET_MANIFEST[old]};E.images.delete(k);return true};
function useWebp(k,b64,w,h){const d=atob(b64),v=d.charCodeAt(4)+d.charCodeAt(5)*256+d.charCodeAt(6)*65536+d.charCodeAt(7)*16777216;if(d.slice(0,4)!=='RIFF'||v+8!==d.length)throw new Error('Invalid pet image: '+k);register(k,'data:image/webp;base64,'+b64,w,h)}
// The two cut-outs come from the approved illustrated capybara character board.
try{useWebp('capy',adult,121,105);useWebp('capy_baby',baby,107,78);copy('capy_cream','capy');copy('classic_capy','capy')}catch(e){console.warn('Pet illustration retained',e)}
for(const [k,base,swim] of [['capy','capy','swim_capy'],['capy_baby','capy_baby','swim_capy'],['capy_cream','capy_cream','swim_capy'],['classic_capy','capy','swim_capy'],['axo_pink','classic_axo_pink','swim_axo'],['axo_lilac','classic_axo_lilac','swim_plum'],['classic_axo_pink','classic_axo_pink','swim_axo'],['classic_axo_lilac','classic_axo_lilac','swim_plum'],['cat','classic_cat',null],['bunny','classic_bunny',null]]){
 if(k!==base)copy(k,base);
 for(let i=0;i<4;i++){copy('pet_'+k+'_walk_'+i,k);if(!swim||!copy('pet_'+k+'_swim_'+i,swim+'_'+i))copy('pet_'+k+'_swim_'+i,k)}
 copy('pet_'+k+'_rest',k);
}
for(const [k,n,w] of [['capy','Moochi',220],['capy_baby','Pip',145],['capy_cream','Honey',215],['capy_family','Capybara family',330]])if(defs.has(k)){defs.get(k).name=n;defs.get(k).width=w}
const img0=E.img.bind(E);
const petKey=k=>/^(?:pet_)?(?:classic_)?(?:capy(?:_baby|_cream|_family)?|axo_pink|axo_lilac|cat|bunny)(?:_(?:walk|swim)_\d|_rest)?$/.test(k)||/^swim_(?:capy|axo|plum)_\d$/.test(k);
let spaAction=null;
function heart(c,x,y,r,col){c.save();c.translate(x,y);c.scale(r/40,r/40);let p=new Path2D('M0 27 C-53 -8 -36 -45 -12 -26 Q-5 -24 0 -11 Q5 -24 12 -26 C36 -45 53 -8 0 27Z');c.fillStyle=col;c.fill(p);c.restore()}
E.img=function(k,x,y,w,h,opts={}){
 if(k==='capy_family'){let f=opts.flip?true:false;this.img('capy',x+w*.01,y+h*.06,w*.44,h*.86,{...opts,flip:f});this.img('capy_cream',x+w*.55,y+h*.06,w*.44,h*.86,{...opts,flip:!f});this.img('capy_baby',x+w*.32,y+h*.51,w*.35,h*.48,opts);return true}
 if(!petKey(k)||w<70||h<55)return img0(k,x,y,w,h,opts);
 let s=this.scene,c=this.ctx,phase=this.time*.004+x*.021,action='',elapsed=0;
 if(s===house||s===lagoon){const o=s.list().filter(v=>isPet(v)).sort((a,b)=>Math.abs(a.x-(x+w/2))-Math.abs(b.x-(x+w/2)))[0];if(o&&Math.abs(o.x-x-w/2)<w*.45){let m=s.motion.get(o.id);action=m?.kind||s.poses.get(o.id)||'';elapsed=m?this.time-m.start:0}}
 else if(s===cloud&&s.mode==='Pet spa'&&spaAction){action=spaAction.kind;elapsed=this.time-spaAction.at;if(elapsed>3600)action=''}
 else if(s===window.BobaBay.nursery){let b=s.babies.find(v=>Math.abs(v.x-x-w/2)<120);if(b){elapsed=this.time-(b.at||0);action=b.sleep?'rest':elapsed<3400?b.action||'':''}}
 if(k.includes('_walk_'))action='walk';if(k.includes('_swim_')||k.startsWith('swim_')){if(action!=='dive')action='swim'}if(k.endsWith('_rest'))action='rest';
 let dx=0,dy=0,sx=1,sy=1,angle=opts.angle||0,alpha=opts.alpha??1;
 if(!this.quiet){let wave=Math.sin(phase);sy=1+.018*wave;sx=1-.009*wave;
 if(action==='walk'){let t=this.time*.018;dy=-Math.abs(Math.sin(t))*h*.055;angle+=Math.sin(t)*.035;sy=1-.025*Math.abs(Math.cos(t));sx=1+.019*Math.abs(Math.cos(t))}
 if(action==='swim'){dy=Math.sin(phase*1.7)*5;angle+=Math.sin(phase*1.6)*.035}
 if(action==='slide'){angle+=Math.sin(elapsed*.01)*.045}
 if(action==='rest'){sy=.88+.018*wave;sx=1.06}
 if(['feed','rock','cuddle','wash','brush','play'].includes(action)){let a=Math.sin(elapsed*.009);angle+=a*(action==='rock'?.10:.045);dy=action==='play'?-Math.abs(a)*22:0;sy=1+.025*a}
 if(action==='dive'){let q=Math.sin(clamp(elapsed/1800,0,1)*Math.PI);dy=q*h*.52;alpha*=1-.58*q;angle+=q*.20}
 }
 let hh=h*sy,ww=w*sx,xx=x+(w-ww)/2+dx,yy=y+h-hh+dy;
 c.save();if(/capy_cream/.test(k))c.filter='brightness(1.07) saturate(.82)';let ok=img0(k,xx,yy,ww,hh,{...opts,angle,alpha});c.restore();
 if(!this.quiet&&w>115&&['feed','cuddle','rock','wash','brush'].includes(action)&&elapsed<3000){c.save();c.globalAlpha=.8*(1-elapsed/3800);for(let i=0;i<3;i++){let px=x+w*.52+i*19,py=y+10-i*28-elapsed*.024;if(action==='wash'||action==='brush')oval(c,px,py,7+i*3,7+i*3,'#d9f9ffa8','#fff',2);else heart(c,px,py,9+i*2,'#ffacd5')}c.restore()}
 if(action==='swim'&&s===lagoon&&!this.quiet&&!/^pet_capy|^swim_capy/.test(k)){c.save();c.globalAlpha=.7;oval(c,x+w/2,y+h-3+dy,w*.47,12,null,'#e9ffff',3);oval(c,x+w/2,y+h-3+dy,w*.58,18,null,'#ddfaff',2);c.restore()}
 return ok;
};
function petAction(s,o,kind){if(!o||!isPet(o))return;s.motion.delete(o.id);s.poses.delete(o.id);let m={kind,start:E.time};s.motion.set(o.id,m);let dur=kind==='dive'?1800:2600;if(kind==='dive')s.splash(o.x,o.y);E.tween(dur,()=>{},()=>{if(s.motion.get(o.id)===m){s.motion.delete(o.id);if(kind==='dive')s.splash(o.x,o.y);if(kind==='rest')s.poses.set(o.id,'rest')}})}
const feed0=DollScene.prototype.feed;
DollScene.prototype.feed=function(o){if(isPet(o))petAction(this,o,'feed');feed0.call(this,o)};
const slide0=DollScene.prototype.slide;
DollScene.prototype.slide=function(o){if(this.kind!=='lagoon'||!isPet(o)){slide0.call(this,o);return}if(this.motion.get(o.id)?.kind==='slide')return;let s=this,points=[[405,280],[468,340],[519,414],[591,475],[625,515]];s.moveActor(o,{x:405,y:280},()=>{if(!s.list().includes(o))return;let m={kind:'slide',start:E.time};s.motion.set(o.id,m);o.flip=false;E.tween(1450,t=>{if(s.motion.get(o.id)!==m)return;let z=ease(t)*4,j=Math.min(3,Math.floor(z)),u=z-j;let a=points[j],b=points[j+1];o.x=a[0]+(b[0]-a[0])*u;o.y=a[1]+(b[1]-a[1])*u},()=>{if(s.motion.get(o.id)!==m)return;s.motion.delete(o.id);s.splash(o.x,o.y);save()})})};
for(let s of [house,lagoon]){let old=s.refresh;s.refresh=function(...a){old.apply(this,a);let o=this.selectedObj,bar=$('overlay').querySelector('.bb-tools');if(!bar||!o||!isPet(o))return;for(let [label,icon,fn] of [['Cuddle','♡',()=>petAction(this,o,'cuddle')],['Rest','☾',()=>{if(this.poses.get(o.id)==='rest')this.poses.delete(o.id);else{this.motion.delete(o.id);this.poses.set(o.id,'rest')}}],...(this.kind==='lagoon'&&/axo/.test(o.key)?[['Dive','↧',()=>petAction(this,o,'dive')]]:[])]){let b=button('',fn,{icon,type:'tool',aria:label});b.title=label;bar.append(b)}}}
const refreshSpa=cloud.refresh;
cloud.refresh=function(...a){refreshSpa.apply(this,a);if(this.mode==='Pet spa'){for(let [n,k,i] of [['Cuddle','cuddle','♡'],['Dry','brush','✦'],['Nap','rest','☾']])$('tray').append(tile(n,null,()=>{spaAction={kind:k,at:E.time};if(n==='Dry')this.bath=[]},i));for(let b of $('tray').children){let n=b.getAttribute('aria-label');if(n==='Wash'||n==='Brush')b.addEventListener('click',()=>{spaAction={kind:n.toLowerCase(),at:E.time}})}}};
// Magic Lab: picture-first recipe cards; recipes are invitations, not tests.
const ing=[
 ['glitter','Pink glitter','#f48ed0','✧'],
 ['stars','Gold stars','#ffce64','★'],
 ['cloud','Cloud fluff','#ceb8f7','☁'],
 ['moon','Moon dust','#e8bff2','☾'],
 ['hearts','Heart petals','#ff91b8','♥'],
 ['rainbow','Rainbow syrup','#91cce9','rainbow'],
 ['pearls','Strawberry pearls','#fa82a5','pearls'],
 ['sleep','Sleepy sparkle','#8b77dc','✦'],
 ['bubbles','Bubble foam','#a3dff0','bubbles'],
 ['crystal','Crystal dust','#6bcbe9','crystal'],
 ['lavender','Lavender drops','#b08ae8','flower'],
 ['honey','Sunshine honey','#ffc16d','☀'],
 ['mint','Mint mist','#a0dfbb','leaf'],
 ['confetti','Friendship confetti','#e8a4df','confetti']
].map(([id,name,color,symbol])=>({id,name,color,symbol}));
const recipes=[
 {id:'calm',name:'Calm Cloud',col:'#a6c6f5',symbol:'☁',need:['cloud','lavender','glitter','bubbles'],effect:'cloud'},
 {id:'friend',name:'Friendship Fizz',col:'#f5a2ce',symbol:'♥',need:['hearts','pearls','rainbow','confetti'],effect:'heart'},
 {id:'brave',name:'Brave Bubble',col:'#fbc56e',symbol:'★',need:['honey','crystal','bubbles','stars'],effect:'bubble'},
 {id:'sleepy',name:'Sleepy Star',col:'#9c8be8',symbol:'☾',need:['moon','sleep','lavender','stars'],effect:'sleep'},
 {id:'rainbow',name:'Rainbow Magic',col:'#c2a6f0',symbol:'rainbow',need:['rainbow','glitter','crystal','stars'],effect:'rainbow'},
 {id:'spa',name:'Capybara Spa',col:'#a2d9bb',symbol:'flower',need:['mint','hearts','bubbles','glitter'],effect:'spa'}
];
const byId=new Map(ing.map(i=>[i.id,i]));
const rById=new Map(recipes.map(r=>[r.id,r]));
function symbolArt(sym,col){
 const star='<path d="M50 5 62 34 94 37 70 58 77 89 50 72 23 89 30 58 6 37 38 34Z" fill="'+col+'" stroke="#b67c9f" stroke-width="3" stroke-linejoin="round"/>';
 if(sym==='rainbow')return '<g fill="none" stroke-linecap="round" stroke-width="10"><path d="M8 81A42 42 0 0 1 92 81" stroke="#f795c0"/><path d="M20 81A30 30 0 0 1 80 81" stroke="#ffda83"/><path d="M32 81A18 18 0 0 1 68 81" stroke="#83d9cb"/></g>';
 if(sym==='pearls'||sym==='bubbles')return Array.from({length:7},(_,i)=>'<circle cx="'+(22+i%3*27+(i>5?10:0))+'" cy="'+(28+Math.floor(i/3)*24)+'" r="14" fill="'+(sym==='bubbles'?'#b5eafa':col)+'" stroke="#b389c9" stroke-width="2"/><circle cx="'+(17+i%3*27+(i>5?10:0))+'" cy="'+(23+Math.floor(i/3)*24)+'" r="4" fill="#fff8"/>').join('');
 if(sym==='crystal')return '<g stroke="#528bbd" stroke-width="3" stroke-linejoin="round"><path d="M17 81 7 43 28 17 48 46 43 86Z" fill="#a6edff"/><path d="M41 84 38 31 61 2 79 34 68 87Z" fill="#6ed1f5"/><path d="M68 86 76 50 96 37 92 80Z" fill="#b9d8ff"/><path d="M61 2 61 77M28 17 28 69" stroke="#fff9"/></g>';
 if(sym==='flower')return '<g fill="'+col+'" stroke="#a67ab9" stroke-width="2.5">'+[0,72,144,216,288].map(a=>'<ellipse cx="50" cy="25" rx="17" ry="25" transform="rotate('+a+' 50 50)"/>').join('')+'<circle cx="50" cy="50" r="15" fill="#ffe4a3"/></g>';
 if(sym==='leaf')return '<path d="M13 79Q1 5 92 11Q99 88 13 79Z" fill="'+col+'" stroke="#79aa97" stroke-width="3"/><path d="M18 80 72 32M43 56 30 28M43 56 72 62" fill="none" stroke="#fff8" stroke-width="4" stroke-linecap="round"/>';
 if(sym==='confetti'||sym==='✧')return '<g>'+Array.from({length:12},(_,i)=>'<path d="M0 -6 2 -2 6 0 2 2 0 6 -2 2 -6 0 -2 -2Z" transform="translate('+(12+(i*29)%78)+' '+(12+(i*43)%75)+') scale('+(i%3===0?1.8:1)+')" fill="'+['#ffd86c','#f8a2d6','#b9a2f0','#91e1e1','#fff6dc'][i%5]+'" stroke="#cfa6d1" stroke-width="1"/>').join('')+'</g>';
 if(sym==='★'||sym==='✦')return star;
 if(sym==='♥')return '<path d="M50 84C5 54 0 17 25 15Q41 10 50 31Q59 10 75 15C100 17 95 54 50 84Z" fill="'+col+'" stroke="#c76f9c" stroke-width="3"/>';
 if(sym==='☾')return '<path d="M61 8A43 43 0 1 0 88 76A39 39 0 0 1 61 8Z" fill="'+col+'" stroke="#c494b5" stroke-width="3"/>';
 if(sym==='☁')return '<path d="M22 82C-4 80 0 44 25 44C22 5 75 3 77 43C105 41 110 80 83 82Z" fill="'+col+'" stroke="#a68fc8" stroke-width="3"/><circle cx="42" cy="60" r="3" fill="#6d4a8a"/><circle cx="64" cy="60" r="3" fill="#6d4a8a"/><path d="M48 66q5 7 10 0" fill="none" stroke="#6d4a8a" stroke-width="2.5"/>';
 return '<circle cx="50" cy="50" r="28" fill="'+col+'" stroke="#d6a067" stroke-width="3"/>'+Array.from({length:8},(_,i)=>'<path d="M50 4V16" transform="rotate('+(i*45)+' 50 50)" stroke="#ffc66c" stroke-width="7" stroke-linecap="round"/>').join('');
}
function svgAsset(k,body,w=150,h=170){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';window.BAY_EMBED[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);ASSET_MANIFEST[k]={file:k+'.svg',size:[w,h]};E.images.delete(k)}
function jarArt(col,sym,bottle=false){
 const shape=bottle?'M53 40 L97 40 Q97 54 114 64 C152 100 138 155 75 156 C12 155 -2 100 36 64 Q53 54 53 40Z':'M33 43 Q12 58 12 84 L12 136 Q12 155 33 155 H117 Q138 155 138 136 V84 Q138 58 117 43Z';
 return '<defs><linearGradient id="glass" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#fffdfb"/><stop offset=".35" stop-color="'+col+'"/><stop offset="1" stop-color="'+col+'"/></linearGradient><linearGradient id="cork" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe3a6"/><stop offset="1" stop-color="#c99058"/></linearGradient><clipPath id="jar"><path d="'+shape+'"/></clipPath></defs><path d="'+shape+'" fill="url(#glass)" stroke="#a874b4" stroke-width="4"/><g clip-path="url(#jar)"><ellipse cx="75" cy="79" rx="61" ry="20" fill="#fff7"/><path d="M21 131Q75 154 129 129" stroke="#fff9" stroke-width="5" fill="none"/><g transform="translate(30 61) scale(.9)">'+symbolArt(sym,col==='#f48ed0'?'#fff0ac':'#fff0ed')+'</g><path d="M28 66Q18 94 28 119" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/><circle cx="113" cy="67" r="5" fill="#fff"/></g><rect x="37" y="25" width="76" height="25" rx="9" fill="#e6c1f6" stroke="#a874b4" stroke-width="3"/><rect x="43" y="10" width="64" height="23" rx="8" fill="url(#cork)" stroke="#af8055" stroke-width="3"/><ellipse cx="75" cy="12" rx="29" ry="5" fill="#ffe9ba"/>';
}
for(const i of ing){i.key='lab_ing_'+i.id;svgAsset(i.key,jarArt(i.color,i.symbol))}
for(const r of recipes){r.key='lab_recipe_'+r.id;svgAsset(r.key,jarArt(r.col,r.symbol,true))}
svgAsset('lab_recipe_free',jarArt('#e4c7f4','✧',true));
let raw=saveData.magicLab||{},lab={recipe:rById.has(raw.recipe)?raw.recipe:'calm',added:Array.isArray(raw.added)?raw.added.filter(k=>byId.has(k)).slice(0,24):[],stir:Math.max(0,Math.min(3,Number(raw.stir)||0)),shelf:Array.isArray(raw.shelf)?raw.shelf.filter(x=>x&&typeof x.name==='string'&&/^#[0-9a-f]{6}$/i.test(x.col||'')).slice(-12):[],page:0,drag:null,pour:null,fx:null,swirlAt:-1e6};
function persistLab(){saveData.magicLab={recipe:lab.recipe,added:lab.added,stir:lab.stir,shelf:lab.shelf};save()}
function missing(r,added=lab.added){return r?r.need.filter(i=>!added.includes(i)):[]}
function resultFor(added,selected){let r=rById.get(selected);if(r&&missing(r,added).length===0)return r;return recipes.find(v=>missing(v,added).length===0)||null}
function addIngredient(id,x=800,y=260){if(!byId.has(id)||lab.added.length>=24)return;lab.added.push(id);lab.stir=0;lab.pour={id,x,y,at:E.time};persistLab()}
function stirLab(){if(!lab.added.length)return;lab.stir=Math.min(3,lab.stir+1);lab.swirlAt=E.time;persistLab()}
function mixedColor(){const a=lab.added.map(k=>byId.get(k)?.color).filter(Boolean);return a.length?mixHex(a):'#e5d1f8'}
function bottleLab(){if(!lab.added.length)return;let r=resultFor(lab.added,lab.recipe),v=r?{id:r.id,name:r.name,col:r.col,effect:r.effect,key:r.key}:{id:'free',name:'My magic mix',col:mixedColor(),effect:'sparkles',key:'lab_recipe_free'};lab.shelf.push(v);lab.shelf=lab.shelf.slice(-12);lab.fx={...v,at:E.time};lab.added=[];lab.stir=0;lab.pour=null;persistLab();cloud.refresh()}
function resetLab(){lab.added=[];lab.stir=0;lab.pour=null;lab.fx=null;persistLab()}
function chooseRecipe(id){lab.recipe=id;persistLab();cloud.refresh()}
function iconButton0(n,ico,fn){return button(n,fn,{icon:ico})}
function wireIngredient(b,i){let start=null,moved=false,ghost=null,skip=false;
 const clear=()=>{ghost?.remove();ghost=null;start=null};
 b.style.touchAction='none';b.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY,id:e.pointerId,scroll:$('tray').scrollLeft};moved=false;skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)<12&&!moved)return;moved=true;skip=true;if(!ghost&&Math.abs(dx)>Math.abs(dy)*2&&Math.abs(dy)<24){$('tray').scrollLeft=start.scroll-dx;return}if(!ghost){ghost=document.createElement('img');ghost.src=window.BAY_EMBED[i.key];ghost.alt='';ghost.style.cssText='position:fixed;pointer-events:none;z-index:15000;width:84px;height:96px;transform:translate(-50%,-50%);filter:drop-shadow(0 5px 6px #62457e66)';document.body.append(ghost)}ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';e.preventDefault()});
 b.addEventListener('pointerup',e=>{if(!start)return;let p=E.coords(e),drop=!!ghost&&E.scene===cloud&&cloud.mode==='Potions'&&p.x>455&&p.x<1120&&p.y>345&&p.y<820;clear();if(drop)addIngredient(i.id,p.x,p.y);if(moved)e.preventDefault()});b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true)
}
const cloudBefore=cloud.refresh;
cloud.refresh=function(...a){if(this.mode!=='Potions'){cloudBefore.apply(this,a);return}let t=recipes.map(r=>{let b=tile(r.name,r.key,()=>chooseRecipe(r.id));b.setAttribute('aria-pressed',String(lab.recipe===r.id));return b});t.push(tile('Free mix','lab_recipe_free',()=>chooseRecipe('free')));let d=[iconButton0('Cloud Cove','☁',()=>this.switch('Islands')),iconButton0('Recipes','♡',()=>{lab.page=0;this.refresh()}),iconButton0('Stir','↻',stirLab),iconButton0('Bottle','✦',bottleLab),iconButton0('Undo','↶',()=>{lab.added.pop();lab.stir=0;persistLab()}),iconButton0('New mix','＋',resetLab)];
controls('Magic Potion Studio',d,t);
let sub=$('bb-sub');if(sub){sub.replaceChildren(...ing.map(i=>{let b=tile(i.name,i.key,()=>addIngredient(i.id));wireIngredient(b,i);return b}));sub.style.alignItems='center'}
};
const styl=document.createElement('style');styl.textContent='#bb-sub .bb-magic-tile{flex-shrink:0}#bb-sub:has(.bb-magic-ingredient){padding:4px}#bb-sub .tile{flex-shrink:0;width:86px;height:78px;min-height:70px}#bb-sub .tile img{width:66px;height:52px}#bb-sub .tile span{font-size:10px;max-width:82px}';document.head.append(styl);
function drawFx(c,v,x,y,age){
 const t=E.quiet?.35:age/2400;
 if(v.effect==='rainbow'){c.save();c.globalAlpha=.8*(1-t*.55);for(let [i,col] of ['#f899c7','#ffbd83','#ffe99b','#b6ead0','#a8dafa','#c6b4f5'].entries()){c.strokeStyle=col;c.lineWidth=14;c.beginPath();c.arc(x,y+45,180-i*16,Math.PI,Math.PI*2);c.stroke()}c.restore()}
 for(let i=0;i<24;i++){let a=i*2.39996+(.3*t),r=55+i%6*28+70*t,xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r-100*t;c.save();c.globalAlpha=clamp((1-t)*1.4,0,1)*.85;if(v.effect==='heart')heart(c,xx,yy,9+i%3*4,'#ffa5d8');else if(v.effect==='cloud'){oval(c,xx,yy,18,12,'#fff6ff');oval(c,xx+11,yy-6,12,12,'#e9e4ff')}else if(v.effect==='bubble'||v.effect==='spa'){oval(c,xx,yy,8+i%4*5,8+i%4*5,'#e0f8ffaa','#fff',2);oval(c,xx-3,yy-5,3,3,'#fff')}else sparkle(c,xx,yy,10+i%4*5,v.effect==='sleep'?'#ffe78d':i%2?'#fff8ae':'#fff5ff');c.restore()}
}
const beforeDraw=cloud.draw;
cloud.draw=function(c){if(this.mode!=='Potions'){beforeDraw.call(this,c);return}
 E.cover('world_cloud');c.fillStyle='#62428c55';c.fillRect(0,0,W,H);
 // A picture recipe card, the cauldron work surface, and two illustrated shelves.
 rounded(c,38,45,390,824,42,'#fff7f4f5','#c696de',5);
 let recipe=rById.get(lab.recipe),miss=missing(recipe);
 E.contain(recipe?.key||'lab_recipe_free',126,70,210,215);
 txt(c,recipe?recipe.name:'My own potion',233,300,32);
 if(recipe){for(let [j,k] of recipe.need.entries()){let i=byId.get(k),x=62+(j%2)*177,y=340+Math.floor(j/2)*165;rounded(c,x,y,160,153,23,lab.added.includes(k)?'#e0efdff5':'#f7e5f8','#d6b5e5',3);E.contain(i.key,x+27,y+9,106,107);txt(c,i.name,x+80,y+125,18);if(lab.added.includes(k)){oval(c,x+137,y+24,18,18,'#8bc9a4','#fff',2);txt(c,'✓',x+137,y+24,22,'#fff')}}txt(c,miss.length?'Try these ingredients':'Ready for a little magic!',233,697,23,'#8963a3')}
 else {txt(c,'Mix anything you like.',233,385,25);for(let i=0;i<4;i++)E.contain(ing[i*3].key,75+i%2*170,435+Math.floor(i/2)*130,136,120)}
 rounded(c,449,42,692,827,43,'#e9d4f5d9','#bf9ed9',5);
 let col=mixedColor(),t=E.quiet?0:E.time*.001;
 // Large cauldron: glossy body, liquid, star-shaped decoration and animated ingredients.
 oval(c,795,746,317,42,'#60427736');
 rounded(c,508,431,575,313,113,grad(c,508,431,575,313,['#f9def4','#bd8cde','#805ab6']),'#9762b5',6);
 oval(c,795,458,303,88,'#d8b5f0','#8e63b4',6);
 oval(c,795,459,271,64,lab.added.length?col:'#f7ecfb','#fff3fe',5);
 c.save();c.beginPath();c.ellipse(795,459,268,61,0,0,Math.PI*2);c.clip();
 if(lab.added.length){for(let i=0;i<24;i++){let a=i*2.399+t*(E.time-lab.swirlAt<2100?2.5:.4),rx=20+i%5*46,xx=795+Math.cos(a)*rx,yy=459+Math.sin(a)*rx*.20;let k=lab.added[i%lab.added.length];if(k==='glitter'||k==='stars'||k==='sleep'||k==='confetti'||k==='moon')sparkle(c,xx,yy,5+i%4*4,'#fff4ae');else if(k==='hearts')heart(c,xx,yy,7+i%3*3,'#ffafd7');else oval(c,xx,yy,7+i%4*3,6+i%4*2,'#ffffff95','#fff9',1)}if(lab.added.includes('rainbow'))for(let j=0;j<5;j++){c.strokeStyle=['#ffaacb','#ffe38e','#b4e9ba','#97dbf5','#e0b4ff'][j];c.lineWidth=5;c.beginPath();c.ellipse(795,459,220-j*22,47-j*4,t*.2,0,Math.PI*2);c.stroke()}}
 c.restore();
 c.save();c.globalAlpha=.88;oval(c,611,608,34,82,'#fff5ff35');sparkle(c,795,615,70,'#ffe296');sparkle(c,795,615,37,'#fff9d5');c.restore();
 if(lab.added.length&&!E.quiet){for(let j=0;j<9;j++){let a=(t*.35+j*.137)%1,xx=640+(j*91)%312+Math.sin(t+j)*9,yy=453-160*a;c.save();c.globalAlpha=(1-a)*.65;oval(c,xx,yy,7+j%3*5,7+j%3*5,'#ffffff80','#fff',2);c.restore()}}
 if(lab.pour){let age=E.time-lab.pour.at;if(age<800){let i=byId.get(lab.pour.id),p=ease(age/800),x=lab.pour.x+(795-lab.pour.x)*p,y=lab.pour.y+(390-lab.pour.y)*p;E.contain(i.key,x-50,y-100,100,112);c.strokeStyle=i.color;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(x,y-12);c.quadraticCurveTo((x+795)/2,y+100,795,449);c.stroke()}else lab.pour=null}
 let spoonX=795+(E.quiet?0:Math.sin(t*5)*clamp(1-(E.time-lab.swirlAt)/2000,0,1)*160);
 c.save();c.strokeStyle='#af795f';c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(spoonX-50,442);c.lineTo(spoonX+70,291);c.stroke();c.strokeStyle='#ffe1b1';c.lineWidth=13;c.stroke();heart(c,spoonX+75,284,27,'#f6a8d7');c.restore();
 E.hit('magic-pot',473,350,650,405,stirLab,{start:()=>{},move:()=>{if(E.time-lab.swirlAt>120)lab.swirlAt=E.time},end:(p,a)=>{if(a.moved)stirLab()}});
 let buttons=[['↶','Undo',()=>{lab.added.pop();lab.stir=0;persistLab()}],['↻','Stir',stirLab],['✦','Bottle',bottleLab]];
 buttons.forEach(([ico,n,fn],j)=>{let x=475+j*215;rounded(c,x,773,202,73,25,'#fff8fa','#c49bdf',4);txt(c,ico,x+43,809,32);txt(c,n,x+119,809,26);E.hit('magic-action'+j,x,773,202,73,fn)});
 // All ingredients are directly touchable on the shelf. Pages are only needed on narrow layouts.
 rounded(c,1161,42,470,827,42,'#fff4faef','#c79bdb',5);
 txt(c,'Magic shelf',1395,80,32);
 const visible=ing.slice(lab.page*9,lab.page*9+9);
 for(let [j,i] of visible.entries()){let x=1177+(j%3)*146,y=117+Math.floor(j/3)*188;rounded(c,x,y,138,174,20,recipe?.need.includes(i.id)?'#fff4e1':'#f3e1f6','#d6b6e4',3);E.contain(i.key,x+12,y+6,114,129);txt(c,i.name,x+69,y+151,17);
 E.hit('magic-ingredient-'+i.id,x,y,138,174,()=>addIngredient(i.id,x+69,y+70),{start:()=>{},move:(p,a)=>{if(a.moved)lab.drag={i,p}},end:(p,a)=>{if(a.moved&&p.x>455&&p.x<1135&&p.y>315&&p.y<810)addIngredient(i.id,p.x,p.y);lab.drag=null},cancel:()=>lab.drag=null})}
 rounded(c,1192,694,403,63,25,'#f8e9fb','#c59fdb',3);txt(c,lab.page===0?'More ingredients ›':'‹ Back to shelf',1395,725,26);E.hit('magic-page',1192,694,403,63,()=>{lab.page=1-lab.page});
 // Bottles are keepsakes, not rewards for compliance. Tap one to see its effect again.
 txt(c,'My bottles',1395,781,23);for(let [j,v] of lab.shelf.slice(-5).entries()){let x=1175+j*89;E.contain(v.key&&ASSET_MANIFEST[v.key]?v.key:'lab_recipe_free',x,794,85,70);E.hit('magic-bottle'+j,x,794,85,70,()=>{lab.fx={...v,at:E.time}})}
 if(lab.fx){let age=E.time-lab.fx.at;if(age<2400){drawFx(c,lab.fx,795,300,age);E.contain(lab.fx.key||'lab_recipe_free',711,103,168,191);rounded(c,554,299,482,48,20,'#fff8f1ed','#d5b6e4',2);txt(c,lab.fx.name,795,324,28)}else lab.fx=null}
 if(lab.drag)E.contain(lab.drag.i.key,lab.drag.p.x-61,lab.drag.p.y-75,122,138);
};
const ptrEnd=cloud.pointerEnd,ptrCancel=cloud.pointerCancel;
cloud.pointerEnd=function(...a){lab.drag=null;return ptrEnd?.apply(this,a)};cloud.pointerCancel=function(...a){lab.drag=null;return ptrCancel?.apply(this,a)};
window.BobaBay.magicLab={state:lab,recipes,ingredients:ing,choose:chooseRecipe,add:addIngredient,stir:stirLab,bottle:bottleLab,reset:resetLab,missing,resultFor};
if(E.scene===cloud&&cloud.mode==='Potions')cloud.refresh();
})();
