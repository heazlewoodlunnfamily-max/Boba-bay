/* Keep the original illustrated animal sprites before earlier gameplay modules replace them. */
window.__bbIllustratedPets={};
for(const key of Object.keys(window.BAY_EMBED)){if(/^(classic_(capy|axo_pink|axo_lilac|cat|bunny)|swim_(capy|axo|plum)_[0-3])$/.test(key)){window.__bbIllustratedPets[key]={url:window.BAY_EMBED[key],manifest:{...window.ASSET_MANIFEST[key]}}}}
/* Preserve original illustrated sprite art before any gameplay module replaces it. */
window.__bbIllustratedPetSource=Object.fromEntries(Object.keys(window.BAY_EMBED).filter(k=>/^(classic_(axo_pink|axo_lilac|cat|bunny)|swim_(capy|axo|plum)_\d)$/.test(k)).map(k=>[k,{uri:window.BAY_EMBED[k],meta:{...ASSET_MANIFEST[k]}}]));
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
drawCup=function(c,x,y,d,scale=1,opts={}){c.save();c.translate(x,y);c.scale(scale,scale);const p=new Path2D('M -95 -235 L -72 -18 Q -70 0 -52 1 L 52 1 Q 70 0 72 -18 L 95 -235 Z');let l=d.layers||[],f=clamp((l.length+(opts.pour||0))/3,0,1)*clamp(opts.remaining??1,0,1),fill=f*221;
oval(c,0,7,90,14,'#55304b32');c.fillStyle='#fff8edbb';c.fill(p);c.strokeStyle='#9c729d';c.lineWidth=4;c.stroke(p);
c.save();c.clip(p);let colors=l.map(v=>v[1]);if(opts.pour)colors.push(opts.color||'#f4c8d9');if(d.mixed&&colors.length)colors=[mixHex(colors)];if(colors.length){let hh=fill/colors.length;colors.forEach((col,i)=>{c.fillStyle=grad(c,-90,-fill,180,fill,[col,col+'cf',col]);c.fillRect(-100,-6-(i+1)*hh,200,hh+1)});oval(c,0,-6-fill,93,11,colors[colors.length-1])}for(let i=0;i<(d.pearls||[]).length*9;i++){let xx=-54+i*41%108,yy=-16-i*21%54;oval(c,xx,yy,9,9,d.pearls[i%d.pearls.length],'#79566a',1.4);oval(c,xx-3,yy-3,3,2,'#ffffffaa')}for(let i=0;i<(d.fruit||[]).length*3;i++){let xx=-48+i*37%96,yy=-18-Math.min(fill*.75,40+i*29%90);rounded(c,xx-10,yy-10,20,20,5,d.fruit[i%d.fruit.length],'#ad729044',1.5)}for(let i=0;i<(d.ice||0)*3;i++){let xx=-60+i*43%120,yy=-Math.max(20,fill-12)+i%3*14;rounded(c,xx,yy,24,25,5,'#eaf9ffbb','#fff',2)}c.fillStyle=grad(c,-95,0,190,0,['#ffffff0a','#ffffff55','#ffffff08','#ffffff40']);c.fillRect(-100,-244,200,250);c.restore();
oval(c,0,-235,96,15,'#fff7f5ce','#9c729d',3.5);if(f>.96&&colors.length)oval(c,0,-234,85,10,colors.at(-1),'#fff5',1);
if(d.cream&&(opts.remaining??1)>.72){for(let i=0;i<4;i++)oval(c,0,-240-i*12,67-i*12,15,'#fff4d9','#c5a4bc',2);oval(c,0,-289,11,12,'#ef88b7','#af6595',2)}
if(d.straw){c.save();c.translate(38,-218);c.rotate(.23);rounded(c,-9,-119,18,157,8,d.straw,'#986d98',2.5);for(let j=0;j<6;j++)rounded(c,-7,-112+j*23,14,6,2,'#ffffff88',null);c.restore()}
if(d.sealed)oval(c,0,-236,99,17,grad(c,0,-255,0,40,['#fff9ff','#d9b9ec']),'#a981b6',3);
if(d.sticker){rounded(c,-36,-132,72,66,18,'#fff8ef','#d4abd5',2.5);if(d.sticker==='axo')E.contain('axo_pink',-31,-127,62,55);else txt(c,d.sticker,0,-100,40,'#b771b3')}
c.restore();};
const oldPour=cafe.pour.bind(cafe),oldServe=cafe.serve.bind(cafe),oldCafeDraw=cafe.draw.bind(cafe);
cafe.pour=function(v,x=410,y=370){if(this.drink?.layers.length>=3){notice('A full cup! Add toppings or serve.');return}oldPour(v,x,y)};
function orderFor(g,i){return {flavour:g[2],pearl:pearlOptions[i%pearlOptions.length],fruit:fruitOptions[(i+1)%fruitOptions.length],ice:i%3!==0,straw:['#ee83bf','#a6c3ef','#a4cf9f','#edc360'][i%4],snack:g[3],cream:i%3===0}}
cafe.order=function(){return orderFor(this.customer,this.guest%guests.length)};
cafe.serve=function(){if(this.mode!=='drink'){oldServe();return}if(this.busy||this.served)return;if(!this.drink.layers.length){notice('Choose a flavour to make a drink.');return}let g=this.customer,o=this.order(),d=this.drink,missing=[];if(!d.layers.some(v=>v[0]===o.flavour))missing.push(o.flavour);if(!d.pearls.includes(o.pearl[1]))missing.push(o.pearl[0]+' pearls');if(!d.fruit.includes(o.fruit[1]))missing.push(o.fruit[0]);if(o.ice&&!d.ice)missing.push('ice');if(o.cream&&!d.cream)missing.push('cream');if(d.straw!==o.straw)missing.push('my straw colour');this.busy=true;this.anim={type:'serve',p:0};E.tween(800,p=>{if(this.anim)this.anim.p=p},()=>{this.anim=null;this.busy=false;this.served=true;this.refresh();notice(this.freePlay?g[1]+': “Thank you!”':missing.length?g[1]+': “Thanks! I was thinking of '+missing[0]+'. Could we try that next time?”':g[1]+': “That is just what I wanted! Thank you.”')})};
const oldCafeRefresh=cafe.refresh.bind(cafe);
cafe.refresh=function(){oldCafeRefresh();let d=$('dock');d.replaceChildren(button('Boba',()=>this.switchMode('drink'),{icon:'🧋',active:this.mode==='drink'}),button('Bakery',()=>this.switchMode('snack'),{icon:'🍩',active:this.mode==='snack'}),...((this.mode==='drink'?['Flavours','Pearls & fruit','Decorate']:['Pastries','Frosting','Sprinkles']).map(k=>button(k,()=>{this.tab=k;this.refresh()},{active:this.tab===k,icon:k==='Decorate'?'♡':k==='Flavours'?'◉':''}))),button(this.mode==='drink'?'Mix':'Bake',()=>this.mode==='drink'?this.mix():this.bake(),{icon:'↻'}),...(this.mode==='drink'?[button('Seal',()=>this.seal(),{icon:'♡'})]:[]),button(this.served?'Next visitor':'Serve',()=>this.served?this.next():this.serve(),{icon:'➜'}),button('New cup',()=>{if(!this.busy){this.mode==='drink'?this.newDrink():this.newSnack();this.refresh()}},{icon:'+'}));
if(this.mode==='drink'&&this.tab==='Flavours'){let t=$('tray');t.replaceChildren(...teaFlavours.map(v=>{let b=tile(v[0],drinkArt[v[0]],()=>this.pour(v), '🧋');b.style.background=v[2];return b}),button('More jars',()=>{this.jarPage=1-(this.jarPage||0);notice('More flavours on the bench.')},{icon:'➜'}))}
};
function orderCard(c,scene){let g=scene.customer;if(scene.freePlay){rounded(c,1215,105,380,102,28,'#fffaf5e8','#cfacd9',3);txt(c,g[1]+' ♡',1405,156,31,'#80518e');return}let o=scene.order();rounded(c,1164,94,484,256,25,'#fffbf5f6','#c693d5',4);txt(c,g[1]+'’s order',1406,125,31,'#734080');if(scene.mode==='snack'){E.contain(foodArt[g[3]]||'art_macarons',1200,150,122,95);txt(c,g[3],1450,194,35);return}let cols=[['Milk tea',o.flavour,drinkArt[o.flavour]],['Pearls',o.pearl[0],o.pearl[2]],['Fruit',o.fruit[0],o.fruit[2]]];for(let i=0;i<3;i++){let x=1245+i*160;E.contain(cols[i][2]||'art_cup_clear',x-42,145,84,69);txt(c,cols[i][1],x,229,21)}txt(c,o.ice?'Ice ✓':'No ice',1245,274,22);txt(c,o.cream?'Cream ✓':'No cream',1400,274,22);rounded(c,1512,247,19,43,8,o.straw,'#bd96c9',2);txt(c,'Straw',1542,305,21);txt(c,'Snack: '+o.snack,1404,325,22);}
cafe.draw=function(c){if(this.mode!=='drink'){oldCafeDraw(c);orderCard(c,this);return}E.cover('cafe_master');let a=this.anim,g=this.customer;
drawRig(E,ruby,808,510,390,{...rigLook(ruby),style:'apron'},{pose:a&&['pour','mix','seal','serve'].includes(a.type)?(a.type==='serve'?'carry':'reach'):'idle'});BobaCafeFront37(c);
let opts=this.tab==='Pearls & fruit'?[...pearlOptions.map(v=>[v[0],v[1],v[2],'pearls']),...fruitOptions.map(v=>[v[0],v[1],v[2],'fruit'])]:teaFlavours.map(v=>[v[0],v[1],v[2],'flavour',v]);let pg=this.jarPage||0;let count=this.tab==='Pearls & fruit'?5:4;let shown=opts.slice(pg*count,pg*count+count);if(!shown.length)shown=opts.slice(0,count);
rounded(c,242,391,465,184,22,'#ffeaf4d4','#c896ce',3);shown.forEach((v,i)=>{let ww=440/count,x=255+i*ww,y=405;if(v[3]==='flavour')drawJar(c,x,y,ww-14,118,v[1],v[0]);else {E.contain(v[2],x+3,y,ww-16,110);txt(c,v[0],x+(ww-14)/2,y+118,17)}let apply=()=>v[3]==='flavour'?this.pour(v[4],x+ww/2,y+34):this.topping(v[3],v[1]);E.hit('big-jar-'+i,x,y,ww-6,144,apply,{start:()=>{},move:(p,b)=>{if(b.moved)this.drag={v:v[4],p,ingredient:v[3]!=='flavour'?v:null}},end:(p,b)=>{if(b.moved&&p.x>850&&p.x<1280)apply();this.drag=null},cancel:()=>this.drag=null})});
if(opts.length>count){rounded(c,251,550,58,35,12,'#fff7ef','#b58ecb',2);txt(c,'‹',280,566,35);E.hit('prev-jars',240,535,80,58,()=>{this.jarPage=0});rounded(c,636,550,58,35,12,'#fff7ef','#b58ecb',2);txt(c,'›',665,566,35);E.hit('next-jars',621,535,90,58,()=>{this.jarPage=1})}
let x=1045,y=540;if(a?.type==='mix')x+=Math.sin(a.p*10*Math.PI)*24;if(a?.type==='serve'){x+=(1350-x)*ease(a.p);y+=(535-y)*ease(a.p)}if(this.served){x=1350;y=535}if(this.drag?.cup){x=this.drag.p.x;y=this.drag.p.y}if(!this.served)drawCup(c,x,y,this.drink,a?.type==='serve'?.45-.15*ease(a.p):.45,{pour:a?.type==='pour'?a.p:0,color:a?.col});
E.hit('big-cup',x-79,y-205,158,215,()=>{if(this.drink.layers.length)this.mix()},{start:()=>{},move:(p,b)=>{if(b.moved&&!this.busy&&!this.served)this.drag={cup:true,p}},end:(p,b)=>{if(b.moved&&p.x>1170&&p.y>430)this.serve();this.drag=null},cancel:()=>this.drag=null});
if(a?.type==='pour'){c.save();c.lineWidth=17;c.strokeStyle=a.col;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+1045)/2,330,1045,440);c.stroke();c.lineWidth=4;c.strokeStyle='#fff9';c.stroke();c.restore()}
rounded(c,1210,382,160,176,22,grad(c,1210,380,160,176,['#ffe8f4','#bf92dd']),'#9966a9',4);rounded(c,1227,397,127,57,12,'#7d4d93','#fff3e7',3);txt(c,'♡ SEAL',1290,425,23,'#fff8f3');rounded(c,1232,466,115,74,12,'#fff0f8','#a478ac',3);rounded(c,1232,466+(a?.type==='seal'?Math.sin(a.p*Math.PI)*34:0),115,16,5,'#dda7ee','#a478ac',2);E.hit('seal',1200,376,180,186,()=>this.seal());
let shift=a?.type==='arrive'?(1-ease(a.p))*180:0,gh=isPerson({key:g[0]})?330:265;shift+=this.guestDeparture?.()||0;oval(c,1450+shift,775,83,13,'#84537525');hasRig(g[0])?drawRig(E,g[0],1450+shift,775,gh,rigLook(g[0]),{flip:true,pose:this.served?(shift>0?'walk':'cafe_guest_sip'):a?.type==='arrive'?'walk':'idle'}):E.sprite(g[0],1450+shift,775,gh,{flip:true,angle:this.served&&!E.quiet?Math.sin(E.time*.003)*.035:0});if(this.served)this.drawGuestDrink?.(c,g,shift,gh);E.hit('customer',1350,445,290,340,()=>this.serve());if(!this.served)orderCard(c,this);
if(this.drag?.v)drawJar(c,this.drag.p.x-55,this.drag.p.y-90,110,158,this.drag.v[1],this.drag.v[0]);else if(this.drag?.ingredient)E.contain(this.drag.ingredient[2],this.drag.p.x-55,this.drag.p.y-55,110,110);
};
const switchCafe=cafe.switchMode.bind(cafe);cafe.switchMode=function(m){this.jarPage=0;switchCafe(m)};
// Wearable pet accessories. The same selection appears in the nursery, spa and play areas.
saveData.petLooks=saveData.petLooks||{};
const petLooks=['None','Bow','Flower','Crown','Sun hat','Scarf'];
function petAccessory(c,key,x,y,h,look){if(!look||look==='None'||ASSET_MANIFEST[key]?.approved34)return;let cap=key.startsWith('capy'),xx=x+(cap?h*.29:0),yy=y-h*.76,sz=h*.23;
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
if(k==='picnic'||k==='quiet'){this.moveActor(o,k==='picnic'?{x:330,y:830}:{x:1040,y:670},()=>{});return}
let start=k==='slide'?{x:1530,y:385}:k==='carousel'?{x:640,y:465}:{x:250,y:561};this.activity=k;let run=()=>{this.activity=k;let pts=k==='slide'?[[1530,385],[1550,435],[1485,505],[1400,590],[1355,640]]:null;E.tween(k==='slide'?1250:2200,t=>{if(pts){let a=Math.min(3,Math.floor(t*4)),u=t*4-a;o.x=pts[a][0]+(pts[a+1][0]-pts[a][0])*u;o.y=pts[a][1]+(pts[a+1][1]-pts[a][1])*u;o.tilt=.26}else if(k==='carousel'){o.x=640+105*Math.sin(t*6.283);o.y=470+24*Math.cos(t*6.283);o.tilt=.07*Math.sin(t*6.283)}else{o.x=250+Math.sin(t*4*Math.PI)*24;o.y=560-Math.abs(Math.sin(t*4*Math.PI))*28;o.tilt=Math.sin(t*4*Math.PI)*.15}},()=>{o.tilt=0;o.walk=false;this.activity=null;o.y=Math.max(565,o.y)})};
this.moveActor(o,start,run);};
function popup(title,body,actions){let p=document.createElement('div');p.className='bay-card';p.append(button('×',()=>p.remove(),{type:'pill',aria:'Close'}));p.firstChild.classList.add('close');let h=document.createElement('h2');h.textContent=title;p.append(h);let t=document.createElement('p');t.textContent=body;p.append(t);let r=document.createElement('div');r.className='row';r.append(...actions);p.append(r);$('overlay').replaceChildren(p);return p}
park.social=function(kind){let o=this.actors[this.selected],f=this.actors.find(a=>a!==o&&isPerson(a));if(!f)return;let n=defs.get(f.key)?.name||'Friend';if(kind==='picnic'){popup('Picnic together',n+' would love a mango drink, but you like strawberry.',[tile('Give mango','art_drink_mango',()=>{this.moveActor(f,{x:500,y:825});popup('A picnic for two',n+': “Thank you! We can like different things.”',[button('Keep playing',()=>this.refresh())])}),tile('Keep strawberry','art_drink_strawberry',()=>{popup('Your own choice',n+': “That is okay. I can choose mango for myself.”',[button('Keep playing',()=>this.refresh())])}),button('Maybe later',()=>this.refresh(),{icon:'☁'})])}else if(kind==='turn'){popup('Two friends, one swing',n+' is having a turn. What could happen next?',[button('Ask for a turn',()=>{popup('Taking turns',n+': “Yes, after this turn.”',[button('Play nearby',()=>this.refresh())])},{icon:'♡'}),button('Try the slide',()=>{this.refresh();this.act('slide')},{icon:'↘'}),button('A quiet break',()=>{this.refresh();this.act('quiet')},{icon:'☁'})])}else{let beads=[],p=popup('Friendship bracelets',n+' likes green. Make a bracelet in any colours you like.',[]);let row=p.querySelector('.row'),preview=document.createElement('div');preview.style.cssText='font-size:32px;min-height:54px;letter-spacing:4px';p.insertBefore(preview,row);for(let col of ['#f2a1ce','#b49be9','#8ad6af','#f4d278','#8acde8','#fff3e4']){let b=button('',()=>{if(beads.length<12){beads.push(col);let s=document.createElement('span');s.style.color=col;s.textContent='●';preview.append(s)}},{type:'swatch',aria:'Add bead'});b.style.background=col;row.append(b)}row.append(button('Give to friend',()=>{popup('A little gift',beads.includes('#8ad6af')?n+': “Green is my favourite! Thank you.”':n+': “Pretty colours! I might make a green one too.”',[button('Play again',()=>this.refresh())])},{icon:'♡'}),button('Undo',()=>{beads.pop();preview.lastChild?.remove()},{icon:'↶'}))}};
park.refresh=function(){oldParkRefresh();if(!this.current){$('dock').replaceChildren(button('Playground',()=>{this.current=null;this.refresh()},{icon:'✿'}),button('Stories',()=>this.open(this.storyIndex),{icon:'▤'}),button('Picnic story',()=>this.social('picnic'),{icon:'🧺'}),button('Take turns',()=>this.social('turn'),{icon:'♡'}),button('Bracelets',()=>this.social('bracelet'),{icon:'✧'}),button('Nursery',()=>go('nursery'),{icon:'🍼'}));$('tray').append(button('Carousel',()=>this.act('carousel'),{icon:'✿'}))}};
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
function removeItem(s,o,already=false){if(s===house&&window.BobaBay.home41)return window.BobaBay.home41.remove(o,already);if(!o||!s.list().includes(o))return;if(!already)s.snapshot();s.list().splice(s.list().indexOf(o),1);s.motion.delete(o.id);s.poses.delete(o.id);s.selected=null;save();s.refresh()}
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
E.up=function(e){let s=this.scene,a=this.pointer;if(hold?.fired&&a===hold.p)a.moved=true;endHold();basket.classList.remove('hot');if(a&&editable()&&a.moved&&s.drag?.o&&rectHas(e,(s===house?document.querySelector('#bb-home41-actions [aria-label="Put selected item away"]')||basket:basket).getBoundingClientRect())){let o=s.drag.o,recorded=s.drag.recorded;this.pointer=null;s.drag=null;removeItem(s,o,recorded);return}if(a&&!a.moved&&s===house&&paint?.scene===s&&paint.room===s.room&&s.category==='Paint'){let p=worldPoint(e);if(p){this.pointer=null;s.drag=null;if(correctSurface(s,p,paint.field)){s.snapshot();s.roomState()[paint.field]=paint.col;paint=null;save();s.refresh()}else notice(paint.field==='wall'?'Touch a wall.':'Touch the floor.');return}}up0(e)};
E.cancel=function(){endHold();ghost.hidden=true;basket.classList.remove('hot');cancel0()};
const nursery=window.BobaBay.nursery;
if(nursery){let r0=nursery.refresh;nursery.refresh=function(){r0.call(this);const actions={Bottle:'feed',Rock:'rock',Nap:'sleep',Play:'play','Wake up':'wake'};for(let b of dock.children){let k=actions[b.getAttribute('aria-label')];if(!k)continue;wire(b,p=>{let idx=this.babies.findIndex(o=>Math.abs(p.x-o.x)<185&&p.y>=o.y-284&&p.y<=o.y+70);if(idx>=0){this.selected=idx;this.care(k);this.refresh();save()}})}sync()}}
const c0=cloud.refresh;cloud.refresh=function(){c0.call(this);if(this.mode==='Pet spa'){for(let b of tray.children){let n=b.getAttribute('aria-label');if(!['None','Bow','Flower','Crown','Sun hat','Scarf'].includes(n))continue;wire(b,p=>{if(p.x>480&&p.x<1200&&p.y>250&&p.y<800){saveData.petLooks[this.pet]=n;save();this.refresh()}})}}sync()};
sync();
})();


/* Boba Bay: illustrated animals and Magic Potion Workshop. */
(function(){
'use strict';
if(window.__bbMagicWorkshop)return;window.__bbMagicWorkshop=true;
const originalArt=window.__bbIllustratedPets||{},petKeys=['capy','capy_baby','capy_cream','axo_pink','axo_lilac','cat','bunny'];
const asset=(key,url,size)=>{BAY_EMBED[key]=url;ASSET_MANIFEST[key]={file:key+'.png',size};E.images.delete(key)};
function alias(key,source){const a=originalArt[source];if(a){BAY_EMBED[key]=a.url;ASSET_MANIFEST[key]={...a.manifest};E.images.delete(key)}}
const sources={capy:'classic_capy',capy_baby:'classic_capy',capy_cream:'classic_capy',axo_pink:'classic_axo_pink',axo_lilac:'classic_axo_lilac',cat:'classic_cat',bunny:'classic_bunny'};
for(const k of petKeys){
 alias(k,sources[k]);alias('pet_'+k+'_rest',sources[k]);
 for(let i=0;i<4;i++){
  alias('pet_'+k+'_walk_'+i,sources[k]);
  let a=k.startsWith('capy')?'capy':k==='axo_pink'?'axo':k==='axo_lilac'?'plum':null;
  if(a){alias('pet_'+k+'_swim_'+i,'swim_'+a+'_'+i);alias('pet_'+k+'_slide_'+i,'swim_'+a+'_'+i)}
  else alias('pet_'+k+'_swim_'+i,sources[k]);
 }
}
for(let [k,n,w] of [['capy','Moochi',225],['capy_baby','Pip',155],['capy_cream','Honey',220],['axo_pink','Pink axolotl',210],['axo_lilac','Lavender axolotl',210],['cat','Kitten',160],['bunny','Bunny',160]])addDef(k,n,'Pets',w);
alias('classic_capy','classic_capy');
// Real painted frames extracted from the approved capybara art sheet.
// This source atlas has four 120 x 112 cells. The transparent pixels are preserved.
// The clean, independently drawn pet poses are installed by Recovery 31 below.
// Gentle movement and action reactions across the existing scenes.
const actionMap=new WeakMap();let spaAction=null,cosmetic=null;
function actPet(o,kind,ms=2100){if(o)actionMap.set(o,{kind,start:E.time,end:E.time+ms})}
function currentAction(o){const a=o&&actionMap.get(o);return a&&a.end>E.time?a:null}
function keyPet(key){if(petKeys.includes(key))return key;let m=/^pet_(capy_baby|capy_cream|capy|axo_pink|axo_lilac|cat|bunny)_(?:walk|swim|slide|rest)/.exec(key);return m?.[1]||null}
function actorAt(k,x,y,w,h){let s=E.scene,center=x+w/2,foot=y+h;if(s===house||s===lagoon)return s.list().find(o=>o.key===k&&Math.abs(o.x-center)<30&&Math.abs(o.y-foot)<80);if(s===park)return s.actors.find(o=>o.key===k&&Math.abs(o.x-center)<35&&Math.abs(o.y-foot)<80);if(s===window.BobaBay.nursery)return s.babies.find(o=>o.key===k&&Math.abs(o.x-center)<80&&Math.abs(o.y-23-foot)<70);return null}
const img0=E.img.bind(E);
E.img=function(key,x,y,w,h,opts={}){
 const k=keyPet(key);if(!k||E.quiet)return img0(key,x,y,w,h,opts);
 const o=actorAt(k,x,y,w,h),s=E.scene;let spa=s===cloud&&cloud.mode==='Pet spa'&&k===cloud.pet&&h>300;let guest=s===cafe&&h>100&&cafe.customer?.[0]===k;
 if(!o&&!spa&&!guest)return img0(key,x,y,w,h,opts);
 const m=(s===house||s===lagoon)&&o?s.motion.get(o.id):null;
 let kind=m?.kind||(key.includes('_walk_')?'walk':key.includes('_swim_')?'swim':key.includes('_slide_')?'slide':key.includes('_rest')||o?.sleep?'rest':'idle');
 if(o?.walk)kind='walk';if(o?.sleep)kind='rest';let a=currentAction(o);
 if(s===window.BobaBay.nursery&&o&&E.time-(o.at||0)<3000&&o.action)a={kind:o.action,start:o.at,end:o.at+3000};
 if(spa&&spaAction&&E.time<spaAction.end)a=spaAction;
 let t=E.time/1000+(o?.x||100)*.004,dy=0,sy=1,sx=1,tilt=opts.angle||0,alpha=opts.alpha??1;
 if(kind==='walk'){dy=-Math.abs(Math.sin(t*12))*h*.034;tilt+=Math.sin(t*12)*.023;if(k==='cat'||k==='bunny'){dy=-Math.abs(Math.sin(t*9))*h*.07;sy=1+.034*Math.sin(t*9)}}
 else if(kind==='swim'){dy=Math.sin(t*4)*h*.023;tilt+=Math.sin(t*3)*.028}
 else if(kind==='slide')tilt+=.20;
 else if(kind==='climb'){dy=-Math.abs(Math.sin(t*8))*h*.025;tilt-=.10}
 else{sy=1+Math.sin(t*(kind==='rest'?1.65:2.8))*.022;sx=1-Math.sin(t*2.8)*.007}
 if(a){let u=clamp((E.time-a.start)/(a.end-a.start),0,1);
  if(['feed','eat'].includes(a.kind)){tilt+=Math.sin(u*Math.PI*10)*.055*(1-u);sy+=Math.sin(u*Math.PI*12)*.018}
  else if(['cuddle','rock'].includes(a.kind)){tilt+=Math.sin(u*Math.PI*3)*.095;dy=-Math.sin(u*Math.PI)*h*.025}
  else if(a.kind==='dive'){let d=Math.sin(Math.PI*u);dy+=h*.42*d;alpha*=1-.74*d;sy*=1-.12*d}
  else if(['wash','brush','dry'].includes(a.kind)){tilt+=Math.sin(u*Math.PI*4)*.035;dy=-Math.sin(u*Math.PI)*h*.025}
 }
 const nw=w*sx,nh=h*sy;return img0(key,x+(w-nw)/2,y+h-nh+dy,nw,nh,{...opts,angle:tilt,alpha});
};
function hearts(c,x,y,h,t,col='#f18cc8'){for(let j=0;j<4;j++){let z=clamp(t*1.3-j*.10,0,1);if(z<=0||z>=1)continue;c.save();c.globalAlpha=Math.sin(z*Math.PI);txt(c,'♥',x+Math.sin(j*2.6+t*3)*h*.25,y-h*.70-z*h*.55,20+j%2*7,col);c.restore()}}
function ripples(c,x,y,w,t){c.save();c.globalAlpha=.65*(1-t);for(let j=0;j<3;j++)oval(c,x,y,w*(.4+t*.65)+j*12,(w*(.4+t*.65)+j*12)*.20,null,'#e9fcff',3);c.restore()}
const oldFeed=DollScene.prototype.feed;
DollScene.prototype.feed=function(o){if(isPet(o))actPet(o,'feed',2300);oldFeed.call(this,o)};
// Approach and climb to the actual slide before descending; no jump to its top.
DollScene.prototype.slide=function(o){
 if(!o||this.motion.has(o.id))return;this.snapshot();this.poses.delete(o.id);let s=this;
 let m={kind:'walk',start:E.time};this.motion.set(o.id,m);
 const alive=()=>E.scene===s&&s.motion.get(o.id)===m;
 const segment=(kind,x,y,ms,done)=>{let sx=o.x,sy=o.y;m.kind=kind;m.start=E.time;o.flip=x<sx;E.tween(ms,t=>{if(alive()){o.x=sx+(x-sx)*ease(t);o.y=sy+(y-sy)*ease(t)}},()=>{if(alive())done?.()})};
 segment('walk',325,555,clamp(Math.hypot(o.x-325,o.y-555)*1.8,360,1300),()=>segment('climb',405,280,920,()=>{
  m.kind='slide';m.start=E.time;o.flip=false;const pts=[[405,280],[468,340],[519,414],[591,475],[625,515]];
  E.tween(1250,t=>{if(!alive())return;let v=t*t*(3-2*t)*4,i=Math.min(3,Math.floor(v)),u=v-i;let a=pts[i],b=pts[i+1];o.x=a[0]+(b[0]-a[0])*u;o.y=a[1]+(b[1]-a[1])*u},()=>{
   if(!alive())return;s.splash(o.x,o.y);segment('swim',700,605,650,()=>{s.motion.delete(o.id);s.splash(o.x,o.y);save()})
  })
 }))
};
const dollDraw0=DollScene.prototype.draw;
DollScene.prototype.draw=function(c){
 dollDraw0.call(this,c);for(let o of this.list()){if(!isPet(o))continue;let a=currentAction(o),h=objectHeight(o);
  if(a){let t=clamp((E.time-a.start)/(a.end-a.start),0,1);
   if(a.kind==='feed'){let k=o.key.startsWith('capy')?'art_fruit_strawberry':'art_fruit_kiwi';if(t<.72)E.contain(k,o.x+(o.flip?-1:1)*o.w*.30-26,o.y-h*.56-22,52,50);hearts(c,o.x,o.y,h,t)}
   if(a.kind==='cuddle')hearts(c,o.x,o.y,h,t);
   if(a.kind==='dive'){ripples(c,o.x,o.y-6,o.w,t);for(let j=0;j<5;j++)oval(c,o.x+Math.sin(j*2.5)*o.w*.28,o.y-20-(t*80+j*13)%95,5+j%2*3,5+j%2*3,'#e8fcffaa','#fff',1.5)}
  }
  if(this.poses.get(o.id)==='rest'){let u=E.quiet?0:Math.sin(E.time*.002)*6;txt(c,'z z',o.x+o.w*.28,o.y-h-16+u,27,'#9476bc')}
 }
};
const tiny=(icon,label,fn)=>{let b=button('',fn,{aria:label,type:'tool'});b.textContent=icon;b.title=label;return b};
for(let scene of [house,lagoon]){let r=scene.refresh;scene.refresh=function(...args){r.apply(this,args);let o=this.selectedObj;if(!o||!isPet(o))return;let bar=$('overlay').querySelector('.bb-tools');if(!bar)return;bar.append(tiny('♡','Cuddle pet',()=>actPet(o,'cuddle')),tiny(this.poses.get(o.id)==='rest'?'☀':'☾',this.poses.get(o.id)==='rest'?'Wake pet':'Let pet nap',()=>{if(this.poses.get(o.id)==='rest')this.poses.delete(o.id);else{this.motion.delete(o.id);this.poses.set(o.id,'rest')}this.refresh()}));if(this===lagoon&&o.key.startsWith('axo'))bar.append(tiny('↓','Dive and surface',()=>{if(!this.motion.has(o.id)){actPet(o,'dive',2300);this.splash(o.x,o.y)}}));if(this===house)bar.append(tiny('🍓','Feed pet',()=>this.feed(o)))}}
// Potion artwork: large, illustrated glass jars and bottle cards, separate from the playfield.
function svgAsset(key,body,w=140,h=150){let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';asset(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),[w,h])}
const colors={pink:'#ff96d5',lilac:'#c2a1f5',blue:'#87ccf9',gold:'#ffcf74',mint:'#a4dfc5',white:'#fdf4ff'};
const ingredients=[
 ['glitter','Pink glitter','#f6a9e4','glitter'],['stars','Gold stars','#ffd66b','star'],['cloud','Cloud fluff','#e4d4ff','cloud'],['moon','Moon dust','#f7d889','moon'],
 ['hearts','Heart petals','#f58bbf','heart'],['rainbow','Rainbow syrup','#d6a7fa','rainbow'],['pearls','Berry pearls','#f7a0c9','pearl'],['sleep','Sleepy sparkle','#aa8ce4','sleep'],
 ['foam','Bubble foam','#a8e3f6','bubble'],['crystal','Crystal dust','#77c9fc','crystal'],['confetti','Confetti','#e9b0ec','confetti'],['lavender','Lavender drops','#bea0f0','drop'],
 ['honey','Sunshine honey','#ffbf60','honey'],['mint','Mint mist','#a8e3c5','leaf'],['flowers','Flower petals','#f5b6ce','flower'],
 ['gold_glitter','Gold glitter','#f6d184','glitter'],['silver_glitter','Silver glitter','#cbd9eb','glitter'],['lilac_glitter','Lilac glitter','#c9a4ed','glitter'],['aqua_glitter','Aqua glitter','#91deeb','glitter'],['rainbow_glitter','Rainbow glitter','#f3b9d9','confetti'],
 ['star_charm','Star charms','#ffe29a','star'],['heart_charm','Heart charms','#f29bc0','heart'],['moon_charm','Moon charms','#e7c4f5','moon'],['crystal_charm','Crystal gems','#a9d3ef','crystal'],['flower_charm','Blossom charms','#f1b9d3','flower'],['pearl_charm','Pearl beads','#fff0dc','pearl'],
 ['rosewater','Rose water','#f3b2cc','drop'],['blueberry','Blueberry syrup','#aaa6e6','drop'],['coconut','Coconut milk','#fff1d9','drop'],['peach','Peach nectar','#ffc4a0','honey'],['stardust','Fairy dust','#f5e4ae','glitter'],['jelly','Rainbow jelly','#d7b9eb','rainbow'],['bubbles','Magic bubbles','#c1e8ea','bubble']
].map(([id,name,color,shape])=>({id,name,color,shape,key:'magic_ingredient_'+id}));
/* MAGIC ART 44 — the user's original 30 bottle designs and 20 ingredient illustrations. */
const supplied44=window.__bbMagic44Pack?.items||[];
const addOn44=[
 ['stardust','Stardust','#f5cd75','glitter'],['fairy_glitter','Fairy glitter','#b6afea','glitter'],['dragon_tears','Dragon tears','#7bcdf4','drop'],['moon_shards','Moon shards','#f7d197','moon'],['crystal_shards','Crystal shards','#b99bed','crystal'],
 ['butterfly_wings','Butterfly wings','#c7a9ef','butterfly'],['enchanted_petals','Enchanted petals','#ef9bc8','flower'],['cloud_essence','Cloud essence','#cbd5f8','cloud'],['rainbow_bubbles','Rainbow bubbles','#9fddec','bubble'],['honey_nectar','Honey nectar','#f5b85b','honey'],
 ['phoenix_feather','Phoenix feather','#8dd4f4','leaf'],['glow_mushrooms','Glow mushrooms','#c6a9e7','flower'],['frost_crystals','Frost crystals','#82c7f1','crystal'],['love_crystals','Love crystals','#f69bc6','heart'],['forest_essence','Forest essence','#9bc47b','leaf'],
 ['mermaid_pearls','Mermaid pearls','#c6d9ed','pearl'],['galaxy_swirl','Galaxy swirl','#8b77d7','rainbow'],['wish_fragments','Wish fragments','#c4b4ef','crystal'],['firefly_lights','Firefly lights','#f4db88','glitter'],['sunburst_bloom','Sunburst bloom','#f2abbe','flower']
];
for(let i=0;i<addOn44.length;i++){let [id,name,color,shape]=addOn44[i];ingredients.push({id:'art44_'+id,name,color,shape,key:'magic43_addon_'+String(i+1).padStart(2,'0'),supplied44:true})}
/* MAGIC 50 — all thirty illustrated bottles are real, mixable ingredients. */
const base50=[["calm_cloud","Calm Cloud Essence","#b7adf1","cloud"],["heartwish","Heartwish Syrup","#ee8fc7","heart"],["twinkle_star","Twinkle Star Nectar","#f5bd57","star"],["moonbeam","Moonbeam Elixir","#a187dc","moon"],["cherry_blossom","Cherry Blossom Brew","#efa2cc","flower"],["crystal_sky","Crystal Sky Tonic","#8ac1ed","crystal"],["honey_glow","Honey Glow","#edb354","honey"],["ocean_wave","Ocean Wave Essence","#77c9db","drop"],["sunshine","Sunshine Syrup","#f2c36c","star"],["berry_burst","Berry Burst Blend","#b780cf","pearl"],["dream_cloud","Dream Cloud Mist","#b9a7e6","cloud"],["rainbow_wish","Rainbow Wish Elixir","#cfafea","rainbow"],["dewdrop","Dewdrop Splash","#81d4ec","drop"],["lucky_clover","Lucky Clover Tonic","#b3d284","leaf"],["rose_quartz","Rose Quartz Extract","#db92d8","crystal"],["galaxy_swirl","Galaxy Swirl Serum","#9282dc","rainbow"],["butterfly_bloom","Butterfly Bloom Essence","#cfafea","butterfly"],["forest_leaf","Forest Leaf Infusion","#a5cb94","leaf"],["petal_charm","Petal Charm Essence","#ef8fbd","flower"],["prism_stardust","Prism Stardust","#c6afe9","crystal"],["rainbow_dream","Rainbow Dream Drops","#c2aff1","rainbow"],["winged_heart","Winged Heart Potion","#e994c5","heart"],["bubble_spring","Bubble Spring Water","#81bfe4","bubble"],["lavender_lullaby","Lavender Lullaby","#b5a1dc","flower"],["firefly_glow","Firefly Glow","#e9b884","glitter"],["hibiscus_kiss","Hibiscus Kiss","#ef91a9","flower"],["boba_pearl","Boba Pearl Magic","#c5a0de","pearl"],["cotton_cloud","Cotton Cloud Cream","#c7b4eb","cloud"],["lotus_lagoon","Lotus Lagoon Essence","#91ced4","flower"],["breezy_whisper","Breezy Whisper Mist","#93d6d5","drop"]];
for(let i=0;i<base50.length;i++){let [id,name,color,shape]=base50[i];ingredients.push({id:'essence50_'+id,name,color,shape,key:'magic43_bottle_'+String(i+1).padStart(2,'0'),supplied50:true})}
const needs50={"calm":["essence50_calm_cloud","essence50_lavender_lullaby","art44_cloud_essence"],"friends":["essence50_heartwish","essence50_berry_burst","art44_love_crystals","art44_stardust"],"brave":["essence50_twinkle_star","essence50_crystal_sky","art44_rainbow_bubbles"],"sleepy":["essence50_moonbeam","essence50_dream_cloud","art44_moon_shards"],"rainbow":["essence50_rainbow_wish","essence50_prism_stardust","art44_fairy_glitter","art44_wish_fragments"],"spa":["essence50_lotus_lagoon","essence50_breezy_whisper","art44_enchanted_petals"],"strawberry":["essence50_berry_burst","essence50_heartwish","art44_love_crystals"],"moonbeam":["essence50_moonbeam","essence50_galaxy_swirl","art44_moon_shards","art44_stardust"],"ocean":["essence50_ocean_wave","essence50_bubble_spring","art44_mermaid_pearls"],"blossom":["essence50_cherry_blossom","essence50_petal_charm","art44_enchanted_petals"],"sunshine":["essence50_sunshine","essence50_honey_glow","art44_sunburst_bloom"],"garden":["essence50_forest_leaf","essence50_lucky_clover","art44_glow_mushrooms","art44_forest_essence"]};
const recipes=[
 {id:'calm',name:'Calm Cloud',subtitle:'Potion',color:'#c5b1f4',icon:'cloud',need:['cloud','lavender','glitter'],effect:'cloud'},
 {id:'friends',name:'Friendship',subtitle:'Fizz',color:'#f6a0d1',icon:'heart',need:['hearts','pearls','rainbow','stars'],effect:'heart'},
 {id:'brave',name:'Brave Bubble',subtitle:'Potion',color:'#ffcb68',icon:'star',need:['honey','crystal','foam'],effect:'bubble'},
 {id:'sleepy',name:'Sleepy Star',subtitle:'Potion',color:'#a18add',icon:'moon',need:['moon','sleep','lavender'],effect:'moon'},
 {id:'rainbow',name:'Rainbow',subtitle:'Magic',color:'#e9a5ee',icon:'rainbow',need:['rainbow','glitter','stars','crystal'],effect:'rainbow'},
 {id:'spa',name:'Capybara Spa',subtitle:'Potion',color:'#9fdcc7',icon:'flower',need:['mint','flowers','foam'],effect:'spa'},
 {id:'strawberry',name:'Strawberry',subtitle:'Dream',color:'#f1a1b9',icon:'heart',need:['pearls','hearts','flowers'],effect:'heart'},
 {id:'moonbeam',name:'Moonbeam',subtitle:'Elixir',color:'#c5c6f0',icon:'moon',need:['moon','crystal','cloud','glitter'],effect:'moon'},
 {id:'ocean',name:'Ocean Pearl',subtitle:'Potion',color:'#94cfe6',icon:'bubble',need:['crystal','foam','pearls'],effect:'bubble'},
 {id:'blossom',name:'Blossom',subtitle:'Wish',color:'#f2b3d0',icon:'flower',need:['flowers','hearts','glitter'],effect:'heart'},
 {id:'sunshine',name:'Sunshine',subtitle:'Sparkle',color:'#f3d38a',icon:'star',need:['honey','stars','confetti'],effect:'glitter'},
 {id:'garden',name:'Fairy Garden',subtitle:'Potion',color:'#b6dcbc',icon:'leaf',need:['mint','flowers','crystal','lavender'],effect:'spa'}
].map(r=>({...r,legacyNeed:r.need,need:needs50[r.id]||r.need,key:'magic_recipe_'+r.id}));
const lookup=new Map(ingredients.map(i=>[i.id,i]));
const free={id:'free',name:'My own',subtitle:'recipe',color:'#d8b4ee',icon:'glitter',effect:'glitter',need:[],key:'magic_recipe_free'};
const allRecipes=[free,...recipes],byId=id=>allRecipes.find(r=>r.id===id)||free;
function iconShape(kind,x,y,scale=1,fill='#ffd77a',stroke='#a477a6'){
 let body='',star='M0 -15 L5 -5 L16 -4 L8 4 L10 15 L0 10 L-10 15 L-8 4 L-16 -4 L-5 -5 Z';
 if(kind==='heart')body='<path d="M0 14 C-8 7 -20 -2 -15 -11 C-11 -18 -4 -15 0 -9 C4 -15 11 -18 15 -11 C20 -2 8 7 0 14Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 else if(kind==='star'||kind==='glitter'||kind==='confetti')body='<path d="'+star+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2" stroke-linejoin="round"/>';
 else if(kind==='moon'||kind==='sleep')body='<path d="M6 -17 C-15 -15 -21 4 -9 14 C3 23 16 15 17 4 C3 10 -6 -3 6 -17Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 else if(kind==='cloud'||kind==='foam')body='<path d="M-17 12 C-27 12 -28 -5 -17 -8 C-17 -23 1 -26 8 -14 C22 -19 29 -1 19 5 C23 15 8 17 -17 12Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 else if(kind==='crystal')body='<path d="M0 -20 L14 -9 L11 12 L0 20 L-11 12 L-14 -9Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/><path d="M0 -20L0 20M-14 -9L0 -3L14 -9" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>';
 else if(kind==='flower'){body=Array.from({length:5},(_,i)=>'<ellipse cx="'+Math.cos(i*6.283/5)*10+'" cy="'+Math.sin(i*6.283/5)*10+'" rx="9" ry="9" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>').join('')+'<circle r="7" fill="#ffda7e" stroke="#ca9a5e" stroke-width="1.5"/>'}
 else if(kind==='leaf')body='<path d="M-13 14 Q-22 -17 15 -17 Q20 15 -13 14Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/><path d="M-13 14 L12 -12" stroke="#f7fff2" stroke-width="2"/>';
 else if(kind==='drop'||kind==='honey')body='<path d="M0 -19 C-5 -8 -16 1 -16 8 A16 16 0 1 0 16 8 C16 1 5 -8 0 -19Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/><ellipse cx="-6" cy="4" rx="4" ry="7" fill="#fff" opacity=".65"/>';
 else if(kind==='rainbow')body=['#ee87be','#f3bf73','#f5df87','#9bd9ba','#93d5f3','#b7a2eb'].map((co,i)=>'<path d="M'+(-19+i*3)+' 11 A'+(19-i*3)+' '+(19-i*3)+' 0 0 1 '+(19-i*3)+' 11" fill="none" stroke="'+co+'" stroke-width="4"/>').join('');
 else body='<circle r="14" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/><ellipse cx="-5" cy="-6" rx="4.5" ry="3" fill="#fff" opacity=".85"/>';
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
}
function jarArt(i){
 let body='<defs><linearGradient id="glass" x1="0" x2="1" y2=".9"><stop stop-color="#fff9ff"/><stop offset=".38" stop-color="'+i.color+'"/><stop offset="1" stop-color="#b27cc9"/></linearGradient><linearGradient id="cork" x2=".3" y2="1"><stop stop-color="#ffe2a5"/><stop offset="1" stop-color="#c58b57"/></linearGradient><clipPath id="jarclip"><path d="M47 28 H93 V49 C119 59 130 78 128 109 Q126 137 70 137 Q14 137 12 109 C10 78 21 59 47 49Z"/></clipPath></defs>';
 body+='<ellipse cx="70" cy="139" rx="55" ry="7" fill="#71508b25"/><path d="M47 28H93V49C119 59 130 78 128 109Q126 137 70 137Q14 137 12 109C10 78 21 59 47 49Z" fill="url(#glass)" stroke="#9466ae" stroke-width="3.5"/><g clip-path="url(#jarclip)">';
 if(i.shape==='rainbow')for(let j=0;j<6;j++)body+='<path d="M-10 '+(48+j*16)+' Q65 '+(85+j*14)+' 150 '+(30+j*16)+' L150 '+(48+j*16)+' Q65 '+(103+j*14)+' -10 '+(66+j*16)+'Z" fill="'+['#f58ab9','#ffd17e','#f9eaa5','#9cdbc3','#8bd4f5','#c29ded'][j]+'"/>';
 else for(let j=0;j<12;j++){let x=28+(j*29%85),y=66+(j*19%63),co=i.shape==='confetti'||i.shape==='glitter'?['#fff4ab','#f4a4d8','#97dcff','#f7d0ff'][j%4]:i.color;body+=iconShape(i.shape,x,y,.45+(j%3)*.13,co,'#946bae')}
 body+='</g><path d="M32 68 Q17 84 24 109" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".76"/><ellipse cx="70" cy="132" rx="43" ry="4" fill="#fff" opacity=".42"/><rect x="41" y="20" width="58" height="17" rx="6" fill="#edd0f6" stroke="#9665aa" stroke-width="2.6"/><path d="M45 8 H95 L91 25 H49Z" fill="url(#cork)" stroke="#a7734e" stroke-width="2.5"/><path d="M47 12Q68 18 93 12" fill="none" stroke="#fff0c9" stroke-width="3"/><path d="M97 26Q114 29 109 45" fill="none" stroke="#c39a63" stroke-width="3"/><g transform="translate(111 47) rotate(15)"><rect x="-16" y="-13" width="33" height="27" rx="7" fill="#fff7e4" stroke="#d5a579" stroke-width="2"/>'+iconShape(i.shape,0,1,.48,i.color,'#b47ab4')+'</g>';
 return body;
}
for(let i of ingredients)if(!i.supplied44&&!i.supplied50)svgAsset(i.key,jarArt(i));
function bottleArt(r){
 let body='<defs><linearGradient id="elixir" x2=".7" y2="1"><stop stop-color="#fff3ff"/><stop offset=".38" stop-color="'+r.color+'"/><stop offset="1" stop-color="#9c70c8"/></linearGradient><radialGradient id="shine"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
 body+='<ellipse cx="70" cy="143" rx="51" ry="6" fill="#63418a24"/><path d="M48 28 H92 V50 C119 56 135 83 125 116 Q114 140 70 141 Q26 140 15 116 C5 83 21 56 48 50 Z" fill="url(#elixir)" stroke="#9760b5" stroke-width="4"/><ellipse cx="70" cy="113" rx="44" ry="21" fill="#fff0ff" opacity=".15"/>';
 for(let i=0;i<9;i++)body+=iconShape(i%2?'star':'glitter',30+i*19%84,70+i*21%58,.18+(i%3)*.05,['#fff7be','#fff','#f8c6f1'][i%3],'none');
 body+='<circle cx="70" cy="91" r="33" fill="#fff7ff" fill-opacity=".74" stroke="#fff" stroke-width="3"/>'+iconShape(r.icon,70,91,1.43,r.color,'#a774b1');
 body+='<path d="M31 69 Q20 83 25 104" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/><rect x="41" y="20" width="58" height="15" rx="6" fill="#e4c3f5" stroke="#9365aa" stroke-width="2.5"/><path d="M46 6 H94 L90 25 H50Z" fill="#edbd82" stroke="#aa7951" stroke-width="2.5"/><path d="M48 10Q69 17 92 10" fill="none" stroke="#fff0ca" stroke-width="3"/><g transform="translate(70 46)"><path d="M-5 0 Q-37 -23 -32 7 Q-30 21 -5 4 M5 0 Q37 -23 32 7 Q30 21 5 4" fill="'+r.color+'" stroke="#a475b4" stroke-width="2.7"/><circle r="7.5" fill="#fff1fb" stroke="#a475b4" stroke-width="2"/></g>';
 return body
}
for(let r of allRecipes)svgAsset(r.key,bottleArt(r));
const map44={calm:1,friends:2,brave:3,sleepy:4,rainbow:12,spa:29,strawberry:10,moonbeam:4,ocean:23,blossom:19,sunshine:9,garden:14,free:16};
const bottleKey44=n=>'magic43_bottle_'+String(n).padStart(2,'0');
const legacy44={glitter:2,stars:1,cloud:8,moon:4,hearts:14,rainbow:9,pearls:16,sleep:4,foam:9,crystal:5,confetti:2,lavender:8,honey:10,mint:15,flowers:7,gold_glitter:1,silver_glitter:13,lilac_glitter:2,aqua_glitter:3,rainbow_glitter:2,star_charm:1,heart_charm:14,moon_charm:4,crystal_charm:5,flower_charm:7,pearl_charm:16,rosewater:7,blueberry:17,coconut:8,peach:10,stardust:1,jelly:9,bubbles:9};
function load44(key,art){if(!art)return;ASSET_MANIFEST[key]={file:key+'.webp',size:art.size};BAY_EMBED[key]=art.url;E.images.delete(key)}
for(let art of supplied44)load44(art.key,art);
for(let r of allRecipes)load44(r.key,supplied44.find(a=>a.key===bottleKey44(map44[r.id]||16)));
for(let [id,n] of Object.entries(legacy44))load44('magic_ingredient_'+id,supplied44.find(a=>a.key==='magic43_addon_'+String(n).padStart(2,'0')));
svgAsset('magic_spoon','<path d="M45 126 L97 24" stroke="#af8062" stroke-width="16" stroke-linecap="round"/><path d="M45 124L97 24" stroke="#ffd89b" stroke-width="10" stroke-linecap="round"/><ellipse cx="42" cy="118" rx="23" ry="16" transform="rotate(-48 42 118)" fill="#dba575" stroke="#986644" stroke-width="3"/>'+iconShape('star',99,23,1.25,'#ffd674','#c99a56'));
svgAsset('magic_undo','<path d="M37 41 Q22 45 18 65 L18 95 Q36 56 72 63 Q103 68 94 101" stroke="#9e69c9" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M18 95 L4 67 L42 75Z" fill="#9e69c9"/>',140,150);
svgAsset('magic_clear','<rect x="35" y="44" width="70" height="87" rx="13" fill="#e2c7f6" stroke="#a778c2" stroke-width="4"/><rect x="25" y="28" width="90" height="19" rx="8" fill="#f6dbf4" stroke="#a778c2" stroke-width="4"/><path d="M57 26V16H83V26" stroke="#a778c2" stroke-width="6" fill="none"/><path d="M54 69V108M70 69V108M86 69V108" stroke="#a778c2" stroke-width="5" stroke-linecap="round"/>');
let st=saveData.magicWorkshop;if(!st||typeof st!=='object')st={};
let lab={recipe:byId(st.recipe).id,mix:Array.isArray(st.mix)?st.mix.filter(k=>lookup.has(k)).slice(0,18):[],stirred:!!st.stirred,collection:Array.isArray(st.collection)?st.collection.filter(q=>q&&typeof q==='object'&&typeof q.id==='string').slice(-18):[],selected:-1,drag:null,burst:null,stirAt:-99999,fx:null};
lab.selected=clamp(Number(st.selected)||0,0,Math.max(0,lab.collection.length-1));
function store(){saveData.magicWorkshop={recipe:lab.recipe,mix:lab.mix.slice(),stirred:lab.stirred,collection:lab.collection.slice(-18),selected:lab.selected};save()}
function recognized(mix=lab.mix,chosen=lab.recipe){let set=new Set(mix),selected=byId(chosen),matches=r=>[r.need,r.legacyNeed].some(a=>Array.isArray(a)&&a.length&&a.every(k=>set.has(k)));if(matches(selected))return selected;return [...recipes].sort((a,b)=>b.need.length-a.need.length).find(matches)||free}
function mixedColor(){if(!lab.mix.length)return '#e4c9f3';let sums=[0,0,0];for(let k of lab.mix){let n=parseInt(lookup.get(k).color.slice(1),16);sums[0]+=n>>16;sums[1]+=(n>>8)&255;sums[2]+=n&255}return '#'+sums.map(n=>Math.round(n/lab.mix.length).toString(16).padStart(2,'0')).join('')}
function addIngredient(k,from=null){if(!lookup.has(k)||lab.mix.length>=18)return;lab.mix.push(k);lab.stirred=false;lab.burst={k,at:E.time,from};store()}
function chooseRecipe(k){if(!allRecipes.some(r=>r.id===k))return;lab.recipe=k;store()}
function stir(){if(!lab.mix.length)return;lab.stirred=true;lab.stirAt=E.time;store()}
function bottle(){if(!lab.mix.length)return;let r=recognized(),q={id:r.id,color:r.id==='free'?mixedColor():r.color,ingredients:lab.mix.slice()};lab.collection.push(q);if(lab.collection.length>18)lab.collection.shift();lab.selected=lab.collection.length-1;lab.fx={effect:r.effect,color:q.color,at:E.time};lab.mix=[];lab.stirred=false;store()}
function undo(){if(!lab.mix.length)return;lab.mix.pop();lab.stirred=false;store()}
function empty(){lab.mix=[];lab.stirred=false;store()}
function replay(i){let q=lab.collection[i];if(!q)return;lab.selected=i;lab.fx={effect:byId(q.id).effect,color:q.color,at:E.time};store()}
function selectedPotion(){return lab.collection[lab.selected]||null}
function usePotion(){let q=selectedPotion();if(!q)return;cosmetic={effect:byId(q.id).effect,color:q.color,at:E.time};cloud.switch('Pet spa')}
const oldCloudRefresh=cloud.refresh,oldCloudDraw=cloud.draw,oldCloudTap=cloud.tap,oldCloudExit=cloud.exit;
cloud.refresh=function(){if(this.mode!=='Potions'){oldCloudRefresh.call(this);if(this.mode==='Pet spa')addSpaTools();return}controls('Magic Potions',[button('Cloud Cove',()=>this.switch('Islands'),{icon:'☁'})],[tile('Stir','magic_spoon',stir),tile('Bottle it','magic_recipe_free',bottle),tile('Undo','magic_undo',undo),tile('Empty','magic_clear',empty),tile('Pet spa','capy',()=>{if(selectedPotion())usePotion();else this.switch('Pet spa')})])};
cloud.tap=function(p){if(this.mode==='Potions'){if(p.x>680&&p.x<1250&&p.y>370&&p.y<820)stir();return}oldCloudTap.call(this,p)};
cloud.exit=function(){lab.drag=null;oldCloudExit.call(this)};
function drawCloud(c,x,y,r,color){oval(c,x-r*.45,y+2,r*.46,r*.32,color);oval(c,x,y-r*.20,r*.48,r*.45,color);oval(c,x+r*.41,y,r*.42,r*.34,color);oval(c,x,y+r*.13,r*.80,r*.22,color)}
function star5(c,x,y,r,color){c.save();c.translate(x,y);c.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,z=i%2?r*.45:r;i?c.lineTo(Math.cos(a)*z,Math.sin(a)*z):c.moveTo(Math.cos(a)*z,Math.sin(a)*z)}c.closePath();c.fillStyle=color;c.fill();c.restore()}
function effectDraw(c,fx,cx,cy,scale=1){if(!fx)return;let t=clamp((E.time-fx.at)/3300,0,1);if(t>=1)return;let n=fx.effect==='rainbow'?14:12;
 c.save();c.globalAlpha=(E.quiet?.74:Math.sin(Math.PI*clamp(t*1.15,0,1)))*.95;
 if(fx.effect==='rainbow'){for(let i=0;i<6;i++){c.beginPath();c.strokeStyle=['#f792c8','#ffd193','#fff0a3','#a9e7c1','#93d9ff','#c4a6ff'][i];c.lineWidth=12*scale;c.arc(cx,cy+32*scale,(150-i*14)*scale,Math.PI,0);c.stroke()}}
 for(let i=0;i<n;i++){let u=E.quiet?.5:t,a=i*2.39996,x=cx+Math.cos(a)*(55+u*(110+i%4*22))*scale,y=cy-Math.abs(Math.sin(a))*(70+u*210)*scale+12*Math.cos(a)*scale;
  if(fx.effect==='cloud')drawCloud(c,x,y,26*scale,'#fff8ff');
  else if(fx.effect==='heart')txt(c,'♥',x,y,(25+i%3*8)*scale,'#f57ebc');
  else if(fx.effect==='bubble'||fx.effect==='spa'){oval(c,x,y,(12+i%4*6)*scale,(12+i%4*6)*scale,'#d6f6ff99','#fff',2);oval(c,x-5*scale,y-6*scale,4*scale,3*scale,'#fff')}
  else if(fx.effect==='moon'){i%3?star5(c,x,y,14*scale,'#ffe7a0'):txt(c,'☾',x,y,32*scale,'#ffecba')}
  else{star5(c,x,y,(8+i%3*5)*scale,['#ffed92','#fff9ff','#ed9bf4'][i%3]);sparkle(c,x+9*scale,y-10*scale,6*scale,'#fff')}
 }c.restore();
}
function labDraw(c){
 E.cover('world_cloud');c.fillStyle='#e7caf344';c.fillRect(0,0,W,H);
 // One picture-first recipe strip, no compulsory sequence.
 allRecipes.forEach((r,i)=>{let x=17+i*234,y=20,w=222,h=144,sel=lab.recipe===r.id;rounded(c,x,y,w,h,25,grad(c,x,y,w,h,[sel?'#ffe9f6':'#fff9f5',sel?'#e9c9fb':'#f1e1f7']),sel?'#ab6ccf':'#ddb2e2',sel?6:3);E.contain(r.key,x+8,y+7,85,105);txt(c,r.name,x+150,y+51,r.name.length>12?20:23,'#70417d');txt(c,r.subtitle,x+150,y+80,20,'#8b6199');if(sel){oval(c,x+w-20,y+19,11,11,'#a66acb');txt(c,'✓',x+w-20,y+19,16,'#fff')}E.hit('magic-recipe-'+i,x,y,w,h,()=>chooseRecipe(r.id))});
 rounded(c,25,187,618,724,35,'#fff3f8e9','#d4a2e4',4);
 // Shelves with large jars: each illustration can be tapped or dragged into the pot.
 for(let row=0;row<4;row++){let y=204+row*174;rounded(c,40,y+132,588,15,6,'#dfb493','#b58a82',2);rounded(c,40,y+145,588,8,4,'#b1848b',null)}
 ingredients.forEach((i,n)=>{let col=n%4,row=Math.floor(n/4),x=46+col*146,y=201+row*174;rounded(c,x,y,137,143,19,'#fffaf5b9','#e0bce6',2.4);E.contain(i.key,x+14,y+3,109,116);txt(c,i.name,x+68.5,y+129,i.name.length>13?17:19,'#704b87');
 let count=lab.mix.filter(k=>k===i.id).length;if(count){oval(c,x+119,y+17,12,12,'#a974cf','#fff',2);txt(c,String(count),x+119,y+17,17,'#fff')}
 let apply=()=>addIngredient(i.id,{x:x+68,y:y+58});
 E.hit('magic-ing-'+i.id,x,y,137,143,apply,{start:p=>{lab.drag={i,p}},move:(p,a)=>{if(a.moved)lab.drag={i,p}},end:(p,a)=>{if(a.moved&&p.x>=660&&p.x<=1230&&p.y>=365&&p.y<=860)addIngredient(i.id,{x:p.x,y:p.y});lab.drag=null},cancel:()=>{lab.drag=null}})
 });
 // Selected recipe shows ingredient pictures and soft progress marks, never failure marks.
 let r=byId(lab.recipe),recipeReady=!!r.need.length&&r.need.every(k=>lab.mix.includes(k));
 rounded(c,661,187,565,171,28,'#fffaf5ec','#d5a6e4',3);
 if(!r.need.length){E.contain(free.key,672,198,117,145);txt(c,'Mix your own magic',991,244,34);txt(c,'Any ingredients you like',991,297,23,'#96729e')}
 else{txt(c,r.name+' '+r.subtitle,943,216,29);let n=r.need.length,ww=510/n;r.need.forEach((k,i)=>{let x=684+i*ww;rounded(c,x,240,ww-10,102,17,lab.mix.includes(k)?'#ebf8eb':'#fff3fc','#dfc3e7',2);E.contain(lookup.get(k).key,x+6,240,ww-22,92);if(lab.mix.includes(k)){oval(c,x+ww-27,253,13,13,'#82bf91','#fff',2);txt(c,'✓',x+ww-27,253,19,'#fff')}})}
 // A real filling cauldron, gold trim, painted glass, and swirling contents.
 rounded(c,658,738,568,149,37,grad(c,658,738,568,149,['#f8d4eb','#cf9ccf']),'#b78cba',4);oval(c,943,810,262,43,'#7d4d9440');
 let liquid=mixedColor(),full=lab.mix.length>0,stirred=E.time-lab.stirAt<1700,spin=E.quiet?0:Math.min(1,(E.time-lab.stirAt)/1700);
 c.save();let body=new Path2D('M705 477 C665 541 689 719 759 764 Q943 828 1127 764 C1197 719 1221 541 1181 477 Z');c.fillStyle=grad(c,705,480,470,290,['#ecd0ff','#bb87e3','#8e63bb']);c.fill(body);c.strokeStyle='#885bac';c.lineWidth=7;c.stroke(body);
 c.clip(body);c.fillStyle='#fff4f88a';c.beginPath();c.ellipse(764,585,20,110,-.25,0,Math.PI*2);c.fill();c.restore();
 // Gold band and star clasp.
 oval(c,943,744,198,22,'#f5c976','#c19659',5);oval(c,943,478,247,76,'#b884db','#8156ab',7);
 oval(c,943,478,224,61,full?liquid:'#eee0f9','#fff4f7',5);
 if(full){c.save();c.beginPath();c.ellipse(943,478,215,56,0,0,Math.PI*2);c.clip();
  for(let j=0;j<Math.min(lab.mix.length*3,39);j++){let k=lookup.get(lab.mix[j%lab.mix.length]),a=j*2.4+(stirred?spin*6.28:0),rad=45+(j*29%153),x=943+Math.cos(a)*rad,y=478+Math.sin(a)*rad*.23;oval(c,x,y,7+j%4*2,4+j%3,k.color+'b0','#fff8',1.5)}
  if(lab.mix.includes('rainbow'))for(let j=0;j<6;j++){c.beginPath();c.strokeStyle=['#f794c7','#ffd19a','#fff39e','#a6e5c9','#91d7f7','#c9acf5'][j];c.lineWidth=9;c.ellipse(943,478,175-j*20,41-j*4,0,spin*6.28+j*.4,spin*6.28+j*.4+3.3);c.stroke()}
  if(lab.mix.includes('glitter')||lab.mix.includes('confetti')||lab.mix.includes('stars'))for(let j=0;j<18;j++){let a=j*2.4+spin*5;star5(c,943+Math.cos(a)*(40+j*9),478+Math.sin(a)*45,5+j%3*3,j%2?'#fff9f4':'#ffe9a7')}
  c.restore();
  for(let j=0;j<9;j++){let z=E.quiet?(.3+j*.11)%1:((E.time/2300+j*.13)%1);let xx=943+Math.sin(j*2.4+z*2)*177,yy=458-z*117;c.save();c.globalAlpha=(1-z)*.8;oval(c,xx,yy,7+j%3*6,7+j%3*6,'#f2eaffaa','#fff',2);c.restore()}
 }
 oval(c,943,478,247,76,null,'#ffe1a3',9);oval(c,943,478,231,64,null,'#fff4f8',4);
 star5(c,943,630,62,'#ffde82');star5(c,943,630,43,'#fff1b2');oval(c,835,650,25,12,'#ffceea88');oval(c,1051,650,25,12,'#ffceea88');txt(c,'♡',943,701,42,'#f8defb');
 if(stirred){c.save();c.translate(957+Math.sin(spin*6.28)*105,478);c.rotate(Math.sin(spin*6.28)*.45);E.contain('magic_spoon',-45,-170,100,185);c.restore()}
 if(recipeReady)effectDraw(c,{effect:r.effect,color:r.color,at:E.time-1450},943,428,.52);
 if(lab.burst){let b=lab.burst,t=clamp((E.time-b.at)/670,0,1);if(t<1){let f=b.from||{x:943,y:390};let x=f.x+(943-f.x)*ease(t),y=f.y+(461-f.y)*ease(t)-Math.sin(t*Math.PI)*90;E.contain(lookup.get(b.k).key,x-40,y-45,80,90);for(let j=0;j<5;j++)sparkle(c,943+(j-2)*22,456-Math.sin(t*Math.PI)*70,10,'#fff1bb')}else lab.burst=null}
 E.hit('magic-cauldron',660,365,565,457,stir,{start:()=>{},move:(p,a)=>{if(a.moved&&lab.mix.length&&E.time-lab.stirAt>600)stir()},end:()=>{},cancel:()=>{}});
 // Bottle output and personal collection. All recipes can be made again or played freely.
 rounded(c,1242,187,407,724,35,'#fff4f8eb','#d4a2e4',4);
 txt(c,'Potion bottles',1445,219,27,'#714783');let match=recognized(),preview=lab.mix.length?match:free;
 E.contain(preview.key,1333,245,223,242);if(lab.mix.length&&preview.id==='free')oval(c,1445,384,37,25,mixedColor()+'66');
 rounded(c,1300,478,290,62,27,full?'#deb9f3':'#f0e5f6','#c89ddd',3);txt(c,full?'Bottle it ♡':'Choose a recipe',1445,509,26,full?'#6a3c85':'#a18aa9');if(full)E.hit('magic-bottle',1300,244,290,296,bottle);
 rounded(c,1261,552,369,38,15,'#f0d8f4','#d9b6e6',2);txt(c,'My collection',1445,571,24,'#795188');
 const visible=lab.collection.slice(-6),off=lab.collection.length-visible.length;
 for(let i=0;i<6;i++){let x=1262+i%3*122,y=601+Math.floor(i/3)*143,q=visible[i];rounded(c,x,y,114,133,19,q&&lab.selected===off+i?'#eed3fa':'#fffaf5','#d7b6e3',q&&lab.selected===off+i?4:2);if(q){E.contain(byId(q.id).key,x+9,y+3,96,99);txt(c,byId(q.id).id==='free'?'My magic':byId(q.id).name,x+57,y+113,14,'#80538f');E.hit('magic-saved-'+i,x,y,114,133,()=>replay(off+i))}else{c.save();c.globalAlpha=.22;E.contain(free.key,x+19,y+12,76,87);c.restore()}}
 effectDraw(c,lab.fx,943,406,1.05);
 if(lab.drag&&E.pointer?.moved)E.contain(lab.drag.i.key,lab.drag.p.x-62,lab.drag.p.y-75,124,134);
}
cloud.draw=function(c){if(this.mode==='Potions'){labDraw(c);return}oldCloudDraw.call(this,c);if(this.mode==='Pet spa'){drawSpaWear(c);if(cosmetic)effectDraw(c,cosmetic,835,540,1.2)}};
saveData.petSpaWear=saveData.petSpaWear||{};
function wear(name){saveData.petSpaWear[cloud.pet]=name;spaAction={kind:'cuddle',start:E.time,end:E.time+1600};save();cloud.refresh()}
function addSpaTools(){let t=$('tray');for(let [n,ico] of [['Robe','🎀'],['Towel','☁'],['No outfit','×']])t.append(tile(n,null,()=>wear(n),ico));t.append(tile('Dry',null,()=>{cloud.bath=[];spaAction={kind:'dry',start:E.time,end:E.time+1800}},'☀'));if(selectedPotion())t.append(tile('Magic bubbles',byId(selectedPotion().id).key,()=>{let q=selectedPotion();cosmetic={effect:byId(q.id).effect,color:q.color,at:E.time}}))}
function drawSpaWear(c){let kind=saveData.petSpaWear[cloud.pet];if(!kind||kind==='No outfit')return;if(kind==='Towel'){rounded(c,745,313,185,58,26,'#c9a2ef','#a478cb',4);rounded(c,815,294,72,62,25,'#dfbcfa','#a478cb',3);return}
 let p=new Path2D('M655 568 Q735 594 835 584 Q935 594 1015 568 L1034 717 Q835 769 636 717Z');c.fillStyle=grad(c,636,568,390,170,['#ead4fa','#c39aef','#aa7ecf']);c.fill(p);c.strokeStyle='#9e6cc4';c.lineWidth=5;c.stroke(p);rounded(c,650,650,370,29,12,'#e7b7f3','#ae7acb',3);oval(c,835,664,16,14,'#fff2fa','#a572c0',3)}
const tap0=cloud.tap;cloud.tap=function(p){tap0.call(this,p);if(this.mode==='Pet spa'&&p.x>410&&p.x<1260&&p.y>230&&p.y<820)spaAction={kind:this.brush==='brush'?'brush':'wash',start:E.time,end:E.time+1000}};
window.BobaBay.magic={recipes,ingredients,lab,chooseRecipe,addIngredient,stir,bottle,undo,empty,recognized,replay,selectedPotion};
if(E.scene===cloud)cloud.refresh();
})();


/* My Cosy Home — curated Decor Studio. All items are optional and saved locally. */
(function(){
'use strict';
if(window.__bbDecorStudio)return;window.__bbDecorStudio=true;
const palette={pink:'#f6add3',rose:'#db76b5',lilac:'#cfb4f2',purple:'#9871c6',cream:'#fff1d8',mint:'#a6dcb9',aqua:'#9de1f2',wood:'#dfa773',gold:'#f3c96e',ink:'#85507f',dark:'#613f81'};
const p=(d,f='none',s=palette.ink,w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const r=(x,y,w,h,rx,f,s=palette.ink,sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
const e=(x,y,rx,ry,f,s='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const c=(x,y,z,f,s='none',w=2)=>e(x,y,z,z,f,s,w);
const g=(id,stops,x1='0',y1='0',x2='.25',y2='1')=>'<linearGradient id="'+id+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+stops.map((v,i)=>'<stop offset="'+(i/(stops.length-1))+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
const defsArt='<defs>'+g('pink',['#fff1fa','#f7b8db','#d781bc'])+g('purple',['#f5e8ff','#d5b8f3','#a481cf'])+g('cream',['#fffef1','#f6e1bf','#d8b191'])+g('gold',['#fff6ca','#f4cd78','#c99848'])+g('wood',['#ffe1b2','#e8b384','#c28d66'])+g('mint',['#eafbed','#a7dcb5','#80b696'])+g('glass',['#f4fbff','#bde9f7','#7cbdde'])+g('screen',['#493a76','#7762b1','#c1a6e6'])+g('water',['#d4faff','#9fe2f5','#61badc'])+g('lava',['#e4d1ff','#b78cf0','#7757b2'])+'<filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
const hrt=(x,y,s,col='#f6a2ce',stroke=palette.ink)=>'<g transform="translate('+x+' '+y+') scale('+s/20+')">'+p('M0 16C-33 -4 -20 -26 0 -11C20 -26 33 -4 0 16Z',col,stroke,2.2)+'</g>';
const star=(x,y,s,col='#ffe59a')=>{let d='';for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,z=i%2?s*.46:s;d+=(i?'L':'M')+(x+Math.cos(a)*z).toFixed(1)+' '+(y+Math.sin(a)*z).toFixed(1)+' '}return p(d+'Z',col,'#b98a56',1.6)};
const flower=(x,y,s,col='#f6b4d8')=>Array.from({length:5},(_,i)=>{let a=i*Math.PI*2/5;return e(x+Math.cos(a)*s*.72,y+Math.sin(a)*s*.72,s*.58,s*.64,col,'#b07ba3',1.7)}).join('')+c(x,y,s*.42,'#ffe09a','#cc9b60',1.6);
const shine=(d,w=3)=>p(d,'none','#fff9ffb8',w);
const dot=(x,y,col)=>c(x,y,3,col,'#8b6395',.9);
const led=(d,col,w=4)=>'<g fill="none" stroke-linejoin="round" stroke-linecap="round">'+p(d,'none',col,w*3).replace('/>',' filter="url(#glow)"/>')+p(d,'none',col,w*1.6)+p(d,'none','#fffaff',w*.55)+'</g>';
const sweet=(x,y,w,h,flavour='#e9b3e9')=>'<g transform="translate('+x+' '+y+') scale('+w/70+' '+h/105+')">'+p('M8 24L14 93Q15 101 24 101H46Q55 101 56 93L62 24Z',flavour,'#976485',2.6)+r(5,18,60,10,5,'#fff6ed','#ac7e9e',2.1)+p('M43 18L51 2L59 5','none','#b78acb',5)+[18,29,40,50,24,36,46].map((x,i)=>c(x,80+i%3*6,4.2,'#76516d')).join('')+e(22,48,3,4,'#60436d')+e(47,48,3,4,'#60436d')+p('M29 58Q35 63 41 58','none','#76516d',2)+e(15,57,5,3,'#f39bc6')+shine('M16 31L19 66',3)+'</g>';
const book=(x,y,w,h,col)=>r(x,y,w,h,3,col,'#936889',1.5)+r(x+4,y+4,w-8,3,1,'#fff2df','none',0)+star(x+w*.5,y+h*.58,Math.min(6,w*.22),'#fff1c4');
function make(key,name,cat,width,sw,sh,body,extra=''){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+sw+'" height="'+sh+'" viewBox="0 0 '+sw+' '+sh+'">'+defsArt+extra+body+'</svg>';
 BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);ASSET_MANIFEST[key]={file:key+'.svg',size:[sw,sh]};E.images.delete(key);addDef(key,name,cat,width);
}
const pieces=[];
function item(id,name,cat,w,sw,sh,body,extra=''){let key='decor21_'+id;make(key,name,cat,w,sw,sh,body,extra);pieces.push(key);return key}
const floor=(x,y,rx)=>e(x,y,rx,8,'#68456b25');
const foot=(x,y)=>p('M'+x+' '+y+'l4 25h12l3 -25Z','url(#wood)','#ae795b',2);
const gaming=item('gaming','Boba gaming desk','Furniture',475,460,320,
 floor(229,309,207)+foot(31,278)+foot(390,278)+r(23,183,416,91,16,'url(#purple)')+r(16,171,429,22,11,'url(#cream)')+shine('M35 180H425',3)+r(32,202,103,59,10,'url(#pink)')+r(324,203,96,59,10,'url(#pink)')+hrt(83,231,11,'#ffe3f5')+hrt(371,231,11,'#ffe3f5')+
 r(103,13,259,154,16,'url(#pink)')+r(116,27,233,125,11,'url(#screen)','#75518c',2)+r(124,35,217,108,8,'#c6b1ea','none',0)+
 p('M124 116Q167 72 209 116Q270 68 341 116V142H124Z','#8fc8ad','none',0)+c(294,56,13,'#fff1b4')+star(147,51,8)+star(170,70,5)+sweet(198,58,65,77)+r(215,164,35,10,4,'url(#gold)')+
 r(31,69,58,96,14,'url(#purple)')+r(40,77,40,79,10,'#513c83','#8e69bf',2)+c(60,105,13,'#b18ce7','#e8caff',2)+c(60,136,12,'#f0a7d9','#fff0fa',2)+led('M48 105A12 12 0 1 1 72 105','#80ddff',2)+
 r(366,110,55,53,13,'url(#pink)')+e(393,135,17,17,'#9f7ac9','#fff1fb',2)+c(393,135,7,'#e9cff8')+
 p('M153 177L290 177L307 202H141Z','url(#purple)','#88639d',2)+Array.from({length:24},(_,i)=>r(155+i%12*11,182+Math.floor(i/12)*7,8,5,1,['#ffbfd8','#c6e5ff','#fff1c7'][i%3],'none',0)).join('')+e(320,192,11,15,'url(#pink)','#a971ac',2)
);
const arcade=item('arcade','Pastel arcade','Furniture',255,245,380,
 floor(122,370,107)+p('M30 20Q123 -2 215 20L225 345Q225 363 205 363H34Q14 363 17 344Z','url(#purple)')+
 r(37,21,172,56,18,'url(#pink)')+star(65,48,14)+sweet(102,26,39,48)+star(178,48,13)+
 r(38,88,169,138,18,'#b879ce')+r(50,101,145,111,12,'url(#screen)','#74498e',2)+
 led('M66 176Q88 138 113 165Q142 120 182 164','#91dcff',3)+star(111,127,13)+star(157,149,8)+
 p('M35 232H210L223 268H21Z','url(#cream)')+r(44,269,151,80,10,'url(#pink)')+hrt(120,311,28,'#f7daf3')+
 r(74,232,9,24,4,'url(#gold)')+c(78,230,12,'#f4a5c8','#91598f',2)+e(153,247,13,7,'#bba0eb','#9261ba',2)+e(180,247,13,7,'#91d9ec','#739fb7',2)+shine('M29 84V212M208 93V214',4)
);
const vendor=item('vendor','Boba vending machine','Kitchen',220,240,365,
 floor(121,354,100)+r(18,8,205,340,26,'url(#pink)')+r(31,23,179,46,14,'url(#purple)')+sweet(99,23,42,52)+star(60,46,9)+star(178,46,9)+
 r(31,80,141,179,15,'url(#glass)','#9c6ba8',3)+r(39,88,125,163,10,'#e5c9e9','#b58ac5',1.5)+
 [0,1,2].map(row=>[0,1,2].map((j)=>sweet(45+j*38,94+row*51,32,49,['#f5aed4','#d2b5ef','#b7e2b8','#ffd6a0'][((row+j)%4)])).join('')+r(41,142+row*51,122,6,3,'#fff1ef','#c79acb',1)).join('')+
 r(180,93,29,63,8,'#845aa5')+c(194,171,9,'url(#gold)','#aa8656',2)+[0,1,2].map(i=>r(182,193+i*18,25,11,4,['#f8c7e6','#b9dcf3','#e3c9f5'][i])).join('')+
 r(47,280,142,49,13,'#b781c9')+r(60,291,115,26,8,'#71518d')+sweet(102,286,28,38)+shine('M25 42V324M40 91V236',4)
);
const aquarium=item('aquarium','Axolotl aquarium','Decor',310,360,255,
 floor(180,244,166)+r(17,9,326,218,26,'url(#purple)')+r(29,25,302,180,20,'url(#glass)')+r(39,36,282,160,13,'url(#water)','#8bc8e6',2)+
 p('M39 169Q92 157 142 171T321 167V196H39Z','#e7dbb6','none',0)+
 [0,1,2,3,4].map(i=>e(65+i*53,181-i%2*4,15+i%2*5,8,['#d8badf','#e9c6d9','#e9e4c9'][i%3],'#b9a3be',1.2)).join('')+
 [0,1,2].map(i=>p('M'+(56+i*113)+' 178Q'+(37+i*113)+' 150 '+(54+i*113)+' 123Q'+(74+i*113)+' 153 '+(56+i*113)+' 178Z','#8bc69d','#6caa83',2)).join('')+
 r(11,5,338,20,8,'url(#pink)')+r(12,205,336,34,9,'url(#cream)')+hrt(180,222,13,'#f3acd2')+shine('M45 54Q42 106 49 143M303 51L303 91',4)
);
const bubbleChair=item('bubblechair','Hanging bubble chair','Furniture',265,300,350,
 floor(150,339,95)+p('M45 330Q-3 39 155 16Q228 8 257 61','none','#d5a06e',14)+shine('M45 329Q2 40 155 16',4)+
 e(157,174,126,123,'url(#glass)','#b17eaa',5)+e(157,174,111,106,'#f6e5ff9c','#e2bdf1',3)+
 p('M58 198Q151 262 256 198Q251 276 157 286Q73 276 58 198Z','url(#purple)')+e(157,211,94,30,'url(#pink)','#b579b3',3)+
 flower(153,183,29,'#fff2df')+p('M63 115Q79 70 128 64','none','#fff9ff',7)+p('M157 18V48','none','#bf8b62',7)
);
const player=item('recordplayer','Pink record player','Decor',210,260,170,
 floor(130,161,117)+p('M23 75L34 17Q36 8 49 8H212Q225 8 228 18L240 75Z','url(#pink)')+r(40,20,179,47,8,'#fbe4f3','#cb92bb',2)+hrt(128,44,13,'#d7a4e9')+
 r(14,75,232,75,15,'url(#purple)')+e(105,98,68,24,'#654c8b','#4c3c6b',2)+e(105,98,52,17,'#967db8','#c2a8df',1)+e(105,98,19,9,'#f8b3da')+c(105,98,3,'#fff5ec')+
 p('M204 91L189 112L149 103','none','#d6a56c',6)+r(145,98,14,12,3,'#f8d38d','#ad7a5d',1.5)+r(32,127,55,10,4,'#fff2e8')+dot(209,131,'#80d2c7')+foot(32,143)+foot(211,143)
);
const lava=item('lava','Rainbow lava lamp','Lights',100,145,250,
 floor(72,244,62)+p('M46 35H99L111 185Q72 206 33 185Z','url(#lava)','#9462ba',3.5)+
 e(65,93,22,38,'#f1a2d8','#bb70b6',1.6)+e(84,150,22,26,'#a4dcf3','#8cb4e4',1.4)+e(74,55,12,10,'#ffe0a7')+shine('M50 48L42 157',4)+
 p('M44 38L51 11H94L101 38Z','url(#gold)','#b78a52',2.5)+p('M31 190Q73 205 113 190L125 235Q72 249 20 235Z','url(#gold)','#b78a52',3)+star(74,220,12)
);
const gumball=item('gumballs','Pearl gumball machine','Decor',130,160,248,
 floor(79,241,63)+r(29,122,103,103,22,'url(#pink)')+r(16,215,130,23,10,'url(#cream)')+
 e(80,77,61,65,'url(#glass)','#a87eaf',3)+Array.from({length:18},(_,i)=>c(35+i%5*20+(Math.floor(i/5)%2)*7,52+Math.floor(i/5)*19,11,['#f2a7d0','#d1b6f0','#ffd9a0','#a7e0c2','#a9dbf4'][i%5],'#b080a9',1.3)).join('')+
 r(44,6,72,15,7,'url(#gold)','#b58b5c',2)+r(24,117,112,19,8,'url(#purple)')+r(54,148,52,44,12,'url(#gold)')+c(80,167,11,'url(#cream)','#ae885a',2)+r(65,197,30,12,5,'#915eaa')+shine('M29 46Q18 68 27 89',4)
);
const teepee=item('teepee','Star reading tent','Furniture',340,350,335,
 floor(176,325,166)+p('M174 12L13 312H337Z','url(#cream)','#b58277',4)+p('M174 15L73 312H277Z','url(#purple)','#a67bb6',3)+p('M175 112L105 312H245Z','#7d6399','#a77eb4',3)+
 p('M175 113Q140 203 105 312H45Q124 213 175 113Z','url(#pink)')+p('M175 113Q210 203 245 312H304Q225 214 175 113Z','url(#pink)')+
 p('M169 16L197 2M180 16L154 2','none','#c7966d',8)+p('M45 260L176 33L305 260','none','#c79a60',2)+
 Array.from({length:9},(_,i)=>{let t=i/8,x=45+t*260,y=260-226*(1-Math.abs(t*2-1));return star(x,y,8,'#ffe5a3')}).join('')+
 e(176,300,69,15,'url(#pink)','#bc8bb5',2)+flower(151,276,18,'#fff2dd')+hrt(199,281,15,'#d0b2ef')
);
const toyShelf=item('toy_shelf','Kawaii toy shop shelf','Storage',295,300,340,
 floor(150,331,132)+foot(26,298)+foot(255,298)+r(18,10,264,302,20,'url(#purple)')+
 [0,1,2].map(i=>r(30,25+i*86,240,79,10,'#f9e7ef','#a97cbb',2)+r(25,101+i*86,250,8,4,'url(#cream)','#b78aa8',1.6)).join('')+
 sweet(49,36,46,62)+sweet(106,36,45,62)+sweet(166,36,46,62)+hrt(235,68,14,'#f6b3da')+
 book(42,121,27,56,'#bb9ee3')+book(72,117,27,60,'#eda9d1')+book(102,130,27,47,'#a7cfdc')+flower(173,150,26,'#fff1da')+star(231,150,25)+
 e(77,239,33,29,'#f0c58b','#a97d5b',2)+c(52,216,10,'#ecc091','#ab825d',2)+c(102,216,10,'#ecc091','#ab825d',2)+e(68,236,3,4,'#694c40')+e(88,236,3,4,'#694c40')+e(78,248,11,8,'#c58f65')+e(198,239,40,28,'#f2a9d4','#b675a6',2)+
 Array.from({length:6},(_,i)=>e(160+i%3*10+(i>2?65:0),218+i%3*18,12,6,'#ed9ac9','#b979a6',1.5)).join('')+e(185,235,3,4,'#60466b')+e(213,235,3,4,'#60466b')+p('M193 245Q200 250 207 245','none','#85527b',2)+
 r(32,277,110,28,7,'url(#pink)')+r(159,277,110,28,7,'url(#mint)')+hrt(86,290,9,'#ffeff9')+star(215,290,9)
);
const vanity=item('star_vanity','Star mirror vanity','Furniture',320,330,330,
 floor(165,320,140)+foot(25,287)+foot(274,287)+r(16,187,298,108,18,'url(#pink)')+r(11,176,308,24,10,'url(#cream)')+
 r(27,213,85,65,9,'url(#purple)')+r(218,213,85,65,9,'url(#purple)')+hrt(70,246,13,'#ffe1f5')+hrt(261,246,13,'#ffe1f5')+
 r(119,214,92,64,12,'#b88ac8')+e(165,271,48,17,'url(#purple)','#b07aaa',2)+foot(140,278)+foot(180,278)+
 e(165,91,83,80,'url(#gold)','#bd9361',4)+e(165,91,69,67,'url(#glass)','#b3a1c8',2)+shine('M124 107L187 44M141 131L197 75',5)+
 Array.from({length:12},(_,i)=>{let a=i*6.283/12;return c(165+Math.cos(a)*77,91+Math.sin(a)*73,5.8,'#fff9cc','#e5bd72',1)}).join('')+
 r(37,145,25,33,5,'#f4accf')+r(42,134,15,15,5,'url(#gold)')+r(270,137,27,40,8,'url(#purple)')+star(283,155,8)
);
const cloudBed=item('cloud_bed','Cloud reading bed','Bedroom',390,410,285,
 floor(204,273,185)+foot(44,236)+foot(349,236)+p('M26 179V83Q27 42 66 47Q82 4 121 25Q157 -6 194 24Q228 0 264 31Q308 9 330 47Q380 36 386 84V180Z','url(#cream)','#b487a8',4)+
 p('M43 151V84Q46 59 77 63Q91 25 127 46Q158 15 194 45Q228 19 259 48Q300 31 316 65Q363 49 369 89V151Z','url(#purple)','#c39bd3',2)+
 e(130,119,49,29,'url(#pink)','#b880ad',2)+e(274,119,49,29,'url(#pink)','#b880ad',2)+
 star(201,116,29)+r(23,147,364,99,26,'url(#purple)')+p('M30 159Q204 138 380 159V220Q203 207 30 220Z','#f8def1','#b888c7',2)+
 [0,1,2,3,4,5,6].map(i=>p('M'+(45+i*50)+' 160V216','none','#d9b5e9',10)).join('')+r(22,218,366,28,13,'url(#pink)')+flower(204,230,12,'#fff1dd')
);
const softRug=item('rainbow_rug','Rainbow cloud rug','Rugs',420,400,130,
 e(200,69,195,60,'#d9b4ee','#ab86cb',3)+e(200,69,181,48,'#f7e3fa','#f6f0fa',2)+
 ['#f4a8cd','#f5ca8e','#f8e6ad','#b5dfc0','#a7d8f3','#c7b1ed'].map((co,i)=>p('M'+(82+i*12)+' 87 A'+(118-i*12)+' '+(67-i*7)+' 0 0 1 '+(318-i*12)+' 87','none',co,12)).join('')+
 [70,330].map(x=>e(x,85,35,15,'#fff8f2','#c6a4d7',1.5)+e(x-14,79,14,13,'#fff8f2')+e(x+9,75,17,16,'#fff8f2')).join('')
);
const neonSign=(id,name,d,col,w=180,sw=200,sh=150)=>item(id,name,'Lights',w,sw,sh,led(d,col,7));
const neonBow=neonSign('neon_bow','Neon pink bow','M99 76C56 24 9 28 13 64C15 103 66 113 100 77C134 113 185 103 187 64C191 28 144 24 100 76ZM100 77L74 136L100 120L126 136L100 77','#fa8ccf',220);
const neonGame=neonSign('neon_game','Neon game controller','M41 55Q19 61 15 91L12 117Q17 138 35 128L62 105H137L164 128Q182 138 188 117L185 91Q181 61 159 55ZM53 75V102M39 88H67M139 76L140 77M155 91L156 92','#78dafa',240);
const neonCapy=neonSign('neon_capy','Neon capybara','M39 56Q29 34 47 29Q60 25 66 43Q100 23 137 43Q148 25 161 32Q175 40 163 58Q192 76 179 111Q169 136 110 138Q46 137 27 116Q11 86 39 56ZM62 82L62 84M135 82L135 84M82 100Q100 88 118 100M100 101V112Q90 118 84 111M100 112Q110 118 116 111','#f8cf80',235);
const neonFlower=neonSign('neon_flower','Neon flower','M100 54C58 -9 22 26 62 66C-7 60 3 114 63 99C39 160 94 168 100 106C106 168 161 160 137 99C197 114 207 60 138 66C178 26 142 -9 100 54ZM100 66A16 16 0 1 0 100 98A16 16 0 1 0 100 66','#f9a1d6',180);
const plushCapy=item('plush_capy','Capybara plush','Toys',140,190,155,
 floor(95,146,81)+e(94,101,67,39,'url(#cream)','#ae7d69',3)+e(45,43,14,15,'#d3a16d','#a77860',2)+e(143,43,14,15,'#d3a16d','#a77860',2)+
 p('M29 76Q29 34 95 34Q160 34 161 76L157 107Q154 134 95 135Q34 134 31 107Z','#eac08f','#a6785a',3)+e(75,89,4,5,'#5f4337')+e(115,89,4,5,'#5f4337')+
 e(95,111,24,19,'#c4936e','#ab795f',2)+p('M89 101Q95 96 101 101L95 108ZM95 108V116Q89 122 85 117M95 116Q101 122 105 117','#7d5547','#7d5547',1.7)+e(51,102,11,5,'#efab9d')+e(139,102,11,5,'#efab9d')+c(95,27,15,'#efa54c','#ad7641',2)+p('M95 12Q105 -1 118 9Q106 19 95 12Z','#91be76','#6a9c68',1.7)
);
const plushAxo=item('plush_axo','Axolotl plush','Toys',145,205,145,
 floor(102,137,83)+[0,1,2].map(i=>e(35+i*2,49+i*20,22,9,'url(#pink)','#ad659a',2)+e(170-i*2,49+i*20,22,9,'url(#pink)','#ad659a',2)).join('')+
 e(102,79,65,46,'url(#pink)','#a76c9c',3)+e(59,121,22,12,'#f7bcd9','#a76c9c',2)+e(145,121,22,12,'#f7bcd9','#a76c9c',2)+e(81,74,5,6,'#644562')+e(123,74,5,6,'#644562')+e(69,88,11,6,'#f292bd')+e(135,88,11,6,'#f292bd')+p('M94 91Q102 98 110 91','none','#805276',2.7)+shine('M65 50Q92 35 114 42',4)
);
const photo=item('photo_wall','Boba wall pictures','Decor',220,250,150,
 [0,1,2].map(i=>r(5+i*84,10+i%2*12,72,112,10,'url(#gold)','#b58c63',2)+r(12+i*84,17+i%2*12,58,98,6,['#e8d4f5','#f8d6e8','#c3e5eb'][i],'#fff5ec',2)+(i===0?sweet(19,28,44,70,'#e3b5df'):i===1?flower(126,75,19,'#f2a6d0'):star(210,65,23))).join('')
);
// Promote the detailed existing art and remove redundant flatter alternatives from the main catalogue.
// Old saved objects remain valid: archived pieces can still be moved, swapped, or removed.
for(let d of defs.values())if(d.key.startsWith('vector_catalog_')||d.key==='vector_plant')d.cat='Archive';
const good=['catalog_0_1','catalog_1_4','catalog_4_1','catalog_5_3'];
for(let k of good){let d=defs.get(k);if(d&&ASSET_MANIFEST[k])d.name=d.name.replace(/ · .+$/,'')}
for(let k of ['classic_catalog_0_1','classic_catalog_1_4','classic_catalog_4_1','classic_catalog_5_3'])if(defs.has(k))defs.get(k).cat='Archive';
// These collections use the detailed approved furniture alongside the new hand-authored SVG decor.
const themes={
 boba:{name:'Boba bedroom',icon:plushAxo,wall:'#e9c7ee',floor:'#efd0af',night:false,items:[['catalog_1_4',392,820,425],['catalog_4_1',1335,774,285],['catalog_3_1',955,796,360],[neonBow,1250,360,200],[neonFlower,280,410,130],[softRug,780,920,430],[plushAxo,625,850,120],[plushCapy,530,840,120],['art_home_mushroom',1120,690,94]],extras:[vanity,gaming,neonGame,vendor,gumball,photo,player,'art_home_cloud_cushion','new_flower_window','new_moon_curtains']},
 glow:{name:'Neon gamer',icon:gaming,wall:'#d2c4eb',floor:'#d7c6e9',night:true,items:[[gaming,460,805,465],[arcade,1330,800,242],[bubbleChair,980,825,265],[softRug,750,922,425],[neonGame,465,382,225],[neonCapy,1310,350,215],[lava,625,614,90],[plushAxo,1000,816,110]],extras:[player,gumball,aquarium,vendor,neonBow,'touch_neon_heart','touch_neon_rainbow','catalog_0_1','catalog_3_9']},
 capy:{name:'Capybara cosy',icon:plushCapy,wall:'#f0dfc5',floor:'#efd0af',night:false,items:[['catalog_0_1',446,791,410],['catalog_3_6',1300,788,345],['catalog_0_9',1060,836,275],['catalog_8_6',790,920,400],[neonCapy,420,390,215],[toyShelf,790,730,260],[plushCapy,570,835,135],[plushAxo,1190,860,120],['new_park_plant',1430,875,165]],extras:[cloudBed,teepee,bubbleChair,aquarium,photo,'new_cloud_bonsai','new_cloud_lantern','art_home_heart_cushion','catalog_4_1','catalog_1_4']},
 cloud:{name:'Cloud reading nook',icon:cloudBed,wall:'#e6d6f7',floor:'#ead5de',night:false,items:[[cloudBed,422,826,380],[teepee,1320,815,330],['new_cloud_sofa',875,790,360],['catalog_4_10',105,753,190],[softRug,795,925,450],['touch_neon_moon',385,355,180],[neonFlower,1320,390,160],[plushAxo,660,870,130],[lava,1030,792,95]],extras:[bubbleChair,player,vanity,'new_cloud_books','new_cloud_moon','new_cloud_crystals','catalog_8_2','new_moon_curtains','catalog_0_9']},
 tropical:{name:'Tropical hideaway',icon:'catalog_0_9',wall:'#dcead8',floor:'#efd0af',night:false,items:[['catalog_0_9',450,835,285],['catalog_2_2',935,802,425],['catalog_0_4',1350,828,235],['new_cloud_bonsai',180,817,190],['catalog_8_4',770,925,430],['catalog_7_16',1350,365,210],[neonFlower,550,357,180],['new_park_lantern',1180,817,105]],extras:[aquarium,bubbleChair,neonBow,player,'new_park_plant','new_cloud_flowerpot','art_pool_shellchair','art_pool_rainbowring','pool_umbrella']},
 kitchen:{name:'Sweet kitchen',icon:vendor,wall:'#f5d7e2',floor:'#f8e9d5',night:false,items:[['catalog_5_3',200,770,240],['catalog_5_1',580,775,365],['catalog_5_2',915,775,265],[vendor,1340,805,245],['catalog_2_2',850,922,400],['touch_neon_boba',1030,345,200],[gumball,430,850,122]],extras:['catalog_5_4','catalog_5_5','catalog_2_1','catalog_2_6','art_cupcake','boba_pink',photo,neonFlower,'new_cloud_flowerpot']},
 dining:{name:'Boba tea room',icon:'catalog_2_2',wall:'#f2d6e6',floor:'#f8e9d5',night:false,items:[['catalog_2_2',835,842,440],['catalog_3_7',200,777,345],[vendor,1410,799,235],[softRug,822,924,425],['touch_neon_boba',820,410,190],['new_cloud_flowerpot',1270,840,120],[gumball,400,850,135]],extras:['catalog_2_1','catalog_2_6','catalog_2_7','catalog_0_1',player,neonBow,'art_macarons','art_cupcake','art_cup_star']},
 bath:{name:'Bubble spa',icon:'catalog_6_0',wall:'#dceef5',floor:'#ead5de',night:false,items:[['catalog_6_0',420,825,400],['catalog_6_3',1170,796,385],['catalog_6_2',855,845,185],['catalog_6_4',1440,796,160],[softRug,800,928,350],[neonFlower,460,370,180],['new_cloud_flowerpot',220,870,100]],extras:['catalog_6_1','catalog_6_6','catalog_6_12','art_pool_towels','new_round_window','art_home_cloud_cushion',lava,neonCapy,aquarium]}
};
const roomTheme={bedroom:'boba',lounge:'capy',kitchen:'kitchen',dining:'dining',bathroom:'bath',playroom:'cloud',study:'glow',garden:'tropical'};
let theme=roomTheme.bedroom;
const lightKeys=new Set([neonBow,neonGame,neonCapy,neonFlower,'touch_neon_heart','touch_neon_star','touch_neon_moon','touch_neon_boba','touch_neon_rainbow','touch_neon_axo']);
const wallLike=d=>d&&(typeof d.approvedWall==='boolean'?d.approvedWall:/neon|wall picture|wall light|wall art|window|curtain|hanging|mirror|art print|landscape print|wall shelf|fairy lights/i.test(d.name));
const family=d=>{if(!d||isPet(d)||isPerson(d))return '';let n=d.name.toLowerCase();if(/neon/.test(n))return'neon';if(/wall picture|wall art|landscape print/.test(n))return'picture';if(/bed\b|daybed|loft/.test(n))return'bed';if(/sofa|loveseat/.test(n))return'sofa';if(/chair|beanbag|stool|pouffe/.test(n))return'chair';if(/vanity|desk/.test(n))return'desk';if(/rug/.test(n))return'rug';if(/wardrobe/.test(n))return'wardrobe';if(/shelf|bookcase|cabinet|dresser|drawers|storage/.test(n))return'storage';if(/fridge/.test(n))return'fridge';if(/table|island|dining set/.test(n))return'table';if(/lamp|light|lantern/.test(n))return'lamp';if(/plush|cushion/.test(n))return'plush';return''};
function place(key,pt=null){
 let d=defs.get(key);if(!d||!ASSET_MANIFEST[key])return;
 let list=house.list(),wanted=family(d),hit=pt?E.pick(pt):null;
 let target=pt?list.find(o=>o.id===hit?.id):house.selectedObj;
 if(pt&&wanted&&(!target||family(defs.get(target.key))!==wanted)){target=[...list].reverse().find(o=>family(defs.get(o.key))===wanted&&Math.abs(pt.x-o.x)<o.w*.43&&pt.y>=o.y-objectHeight(o)&&pt.y<=o.y+15)}
 if(target&&wanted&&family(defs.get(target.key))===wanted){
  house.snapshot();let scale=target.w/(defs.get(target.key)?.width||target.w);
  target.key=key;target.w=clamp(d.width*scale,40,650);target.unlit=false;house.motion.delete(target.id);house.poses.delete(target.id);house.selected=target.id;save();house.refresh();return;
 }
 if(pt){
  if(list.length>=80)return;house.snapshot();let w=d.width,h=objectHeight({key,w}),wall=wallLike(d),rug=d.cat==='Rugs';
  let x=clamp(pt.x,w*.30,W-w*.30),y=wall?clamp(pt.y+h*.38,Math.min(h*.7,380),660):rug?clamp(pt.y+h*.15,740,H-10):clamp(pt.y+h*.43,Math.min(h*.75,480),H-10);
  let o={key,id:objUid(),x,y,w,layer:wall?-2:rug?-3:0,angle:0,flip:false};list.push(o);house.selected=o.id;save();house.refresh();return
 }
 // A tap is an alternative to dragging. It uses the original automatic placement.
 house.add(key)
}
function putSet(id){
 const t=themes[id];if(!t||house.list().length!==0)return false;
 house.snapshot();let room=house.roomState();room.wall=t.wall;room.floor=t.floor;room.night=t.night;
 for(let [key,x,y,w] of t.items)if(defs.has(key)&&ASSET_MANIFEST[key]){let d=defs.get(key);room.items.push({key,id:objUid(),x,y,w,layer:wallLike(d)?-2:d.cat==='Rugs'?-3:0,angle:0,flip:false})}
 house.selected=null;house.paintCache.clear();save();house.refresh();return true
}
const sty=document.createElement('style');sty.textContent='#app #tray .bb-style-piece{width:112px;height:94px;min-height:94px;touch-action:none;border-radius:18px}#app #tray .bb-style-piece img{width:99px;height:71px;object-fit:contain}#app #tray .bb-style-piece span{font-size:10px}#bb-sub .bb-theme{display:inline-flex;align-items:center;gap:7px;min-height:48px;flex:0 0 auto}#bb-sub .bb-theme img{width:41px;height:39px;object-fit:contain;pointer-events:none}#bb-sub .bb-theme[aria-pressed=true]{background:#e6c9f6!important}.decor-room-set{border-color:#cb94e0!important;background:#f8e5ff!important}#bb-decor-ghost{position:fixed;pointer-events:none;z-index:15000;transform:translate(-50%,-60%);width:125px;height:125px;object-fit:contain;filter:drop-shadow(0 5px 6px #704d8160)}#bb-decor-ghost[hidden]{display:none}@media(max-width:650px){#app #tray .bb-style-piece{width:89px;height:77px;min-height:77px}#app #tray .bb-style-piece img{width:78px;height:54px}}';
document.head.append(sty);
const ghost=document.createElement('img');ghost.id='bb-decor-ghost';ghost.alt='';ghost.hidden=true;document.body.append(ghost);
function artSrc(k){return BAY_EMBED[k]||'assets/'+ASSET_MANIFEST[k]?.file}
function tileDrag(key){
 let d=defs.get(key),b=tile(d.name,key,()=>place(key));b.classList.add('bb-style-piece');b.title=d.name;let start=null,mode='',skip=false;
 const clear=()=>{start=null;mode='';ghost.hidden=true;ghost.removeAttribute('src')};
 b.addEventListener('pointerdown',v=>{if(v.pointerType==='mouse'&&v.button!==0)return;start={id:v.pointerId,x:v.clientX,y:v.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(v.pointerId)}catch{}});
 b.addEventListener('pointermove',v=>{if(!start||start.id!==v.pointerId)return;let dx=v.clientX-start.x,dy=v.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<26?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=artSrc(key);ghost.hidden=false}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(mode==='drag'){v.preventDefault();ghost.style.left=v.clientX+'px';ghost.style.top=v.clientY+'px'}});
 b.addEventListener('pointerup',v=>{if(!start||start.id!==v.pointerId)return;let drag=mode==='drag';clear();if(!drag||E.scene!==house)return;let rr=E.canvas.getBoundingClientRect();if(v.clientX>=rr.left&&v.clientX<=rr.right&&v.clientY>=rr.top&&v.clientY<=rr.bottom){let pt=E.coords(v);if(pt.x>=0&&pt.x<=W&&pt.y>=0&&pt.y<=H)place(key,pt)}v.preventDefault()});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',v=>{if(skip){skip=false;v.preventDefault();v.stopImmediatePropagation()}},true);return b
}
function themeBtn(id){let t=themes[id],b=button(t.name,()=>{theme=id;house.refresh()},{active:theme===id,aria:t.name});b.classList.add('bb-theme');let im=document.createElement('img');im.src=artSrc(t.icon);im.alt='';b.prepend(im);return b}

// Approved illustrated catalogue. Loaded as a validated, self-contained pack by the Pages build.
const approvedPack=window.__bobaApprovedDecorPack;
const approvedItems=Array.isArray(approvedPack?.items)&&approvedPack.items.length===76?approvedPack.items:[];
const approvedByName=new Map();
let approvedFilter='All';
if(approvedItems.length){
 // Keep definitions for saved items, but remove old knick-knacks, rugs and lighting from the shopping tray.
 for(let old of defs.values()){
  if(['Decor','Lights','Rugs'].includes(old.cat)||/^(decor21_plush_|decor21_gumballs|decor21_vendor|decor21_aquarium|decor21_recordplayer|decor21_lava|decor21_photo_wall|decor21_rainbow_rug|decor21_neon_)/.test(old.key)||old.key==='teddy'||old.key==='cloud_pillow'||old.key==='bubble_pillow')old.cat='Archive';
 }
 for(let a of approvedItems){
  if(!/^approved_decor_[123]_\d{2}$/.test(a.key)||!Array.isArray(a.size)||!a.url.startsWith('data:image/webp;base64,'))continue;
  BAY_EMBED[a.key]=a.url;ASSET_MANIFEST[a.key]={file:a.key+'.webp',size:a.size};
  E.images.delete(a.key);addDef(a.key,a.name,a.category,a.width);
  let item=defs.get(a.key);item.approvedWall=!!a.wall;item.approved=true;
  approvedByName.set(a.name,a.key);
  if(a.category==='Lights')lightKeys.add(a.key);
 }
 const named=n=>approvedByName.get(n);
 const match=(key)=>{
  const old=defs.get(key);if(!old||old.cat!=='Archive')return key;
  const n=old.name.toLowerCase();
  const choices=[
   [/capy.*neon/,'Capybara neon'],[/boba.*neon|neon.*boba/,'Boba shop neon'],[/bow.*neon|neon.*bow/,'Bow neon'],[/neon.*heart|heart.*neon/,'Heart neon'],
   [/neon.*moon|moon.*neon/,'Moon and star lamp'],[/neon.*rainbow|rainbow.*neon/,'Rainbow neon lamp'],[/neon.*cloud|cloud.*neon/,'Cloud neon'],[/neon.*flower|neon.*star|neon.*game/,'Smiling star lamp'],[/fairy lights/,'Star fairy lights'],[/neon/,'Boba neon'],
   [/capy.*plush|capy.*rug|capy.*cushion/,'Capybara cushion ornament'],[/axo.*plush|axolotl.*plush/,'Axolotl plush'],[/teddy|bunny/,'Bunny ornament'],[/cloud.*cushion|cloud.*pillow/,'Cloud cushion'],[/heart.*cushion/,'Cloud star cushion'],[/cushion|pouffe/,'Flower cushion'],
   [/aquarium|axolotl.*bowl/,'Axolotl aquarium'],[/fish.*bowl/,'Goldfish bowl'],[/rug|carpet|mat/,'Daisy rug'],[/vending|boba.*cart|boba.*display/,'Boba cart'],[/gumball/,'Star keepsake jar'],[/record player/,'Pink record player'],[/lava/,'Pink lava lamp'],
   [/mushroom/,'Pink mushroom lamp'],[/moon.*lamp/,'Sleepy moon light'],[/lamp|lantern|light/,'Fairy light glass dome'],[/hanging.*plant|vine|macrame/,'Hanging hibiscus planter'],[/flower.*pot|flower.*vase|flowers/,'Hibiscus vase'],[/plant|palm|bonsai|succulent/,'Monstera heart pot'],[/window|curtain|skylight/,'Garden window curtains'],[/mirror/,'Lighted arch mirror'],[/art|picture|photo|print/,'Photo fairy lights'],[/crystal|potion/,'Crystal terrarium'],[/book/,'Flower book stack'],[/rainbow/,'Rainbow star ornament']
  ];
  for(let [re,name] of choices)if(re.test(n)&&named(name))return named(name);
  return named('Heart trinket box')||key;
 };
 for(let t of Object.values(themes)){
  t.items=t.items.map(([k,x,y,w])=>{let replacement=match(k),nd=defs.get(replacement),old=defs.get(k);return[replacement,x,y,replacement===k?w:Math.min(w,nd?.width||w)*1.05]});
  t.extras=[...new Set(t.extras.map(match))];
  if(defs.get(t.icon)?.cat==='Archive')t.icon=match(t.icon);
 }
 // Additional illustrated objects complement every theme.
 for(let a of approvedItems)if(a.category==='Lights')pieces.push(a.key);
}
const approvedActive=approvedByName.size===76;
function approvedGroup(a){
 const n=a.name.toLowerCase();
 if(a.wall)return'Wall';
 if(a.category==='Lights')return'Lights';
 if(a.category==='Rugs'||/cushion|plush|beanbag|pouffe/.test(n))return'Soft';
 if(/plant|monstera|vase|hibiscus/.test(n))return'Plants';
 if(['Furniture','Storage','Kitchen'].includes(a.category))return'Furniture';
 return'Knick-knacks';
}
function approvedButton(){const b=button('New decor',()=>{house.category='NewDecor';approvedFilter='All';house.refresh()},{active:house.category==='NewDecor',aria:'New illustrated decor'});const im=document.createElement('img');im.src=artSrc(approvedByName.get('Crystal perfume bottle'));im.alt='';b.prepend(im);return b}
function approvedFilters(){return ['All','Knick-knacks','Plants','Wall','Lights','Soft','Furniture'].map(n=>{let b=button(n,()=>{approvedFilter=n;house.refresh()},{active:approvedFilter===n,aria:n});b.classList.add('bb-theme');let item=approvedItems.find(a=>n==='All'||approvedGroup(a)===n);if(item){let im=document.createElement('img');im.src=artSrc(item.key);im.alt='';b.prepend(im)}return b})}

const prevRefresh=house.refresh.bind(house);
house.refresh=function(...args){
 if(!['Studio','NewDecor'].includes(this.category)){
  prevRefresh(...args);
  const dock=$('dock'),b=button('Styles',()=>{theme=roomTheme[this.room]||'boba';this.category='Studio';this.refresh()},{icon:'✦',aria:'Decor Studio'});const im=document.createElement('img');im.src=artSrc(neonBow);im.alt='';b.querySelector('.ico')?.remove();b.prepend(im);dock.insertBefore(b,dock.children[1]||null);if(approvedActive)dock.insertBefore(approvedButton(),dock.children[2]||null);
  // Put the most polished artwork first in the ordinary furniture inventory.
  if(!['Dress','Paint'].includes(this.category)){let tray=$('tray'),children=[...tray.children];let rank=x=>{let name=x.getAttribute('aria-label')||'';let d=[...defs.values()].find(o=>o.name===name);return d?(d.key.startsWith('decor21_')?0:good.includes(d.key)?1:(BAY_EMBED[d.key]||'').startsWith('data:image/svg')?3:2):4};children.sort((a,b)=>rank(a)-rank(b));tray.replaceChildren(...children)}
  return
 }
 const t=themes[theme]||themes[roomTheme[this.room]];const newDecor=this.category==='NewDecor'&&approvedActive;let dock=[button('Rooms',()=>go('housemap'),{icon:'⌂'}),button('Styles',()=>{this.category='Studio';this.refresh()},{icon:'✦',active:!newDecor,aria:'Decor Studio'}),button('Furniture',()=>{this.category=recommendedRoom[this.room];this.refresh()},{icon:'🛋'}),button('Paint',()=>{this.category='Paint';this.refresh()},{icon:'🎨'}),button('Lights',()=>{this.category='Lights';this.refresh()},{icon:'✧'}),button('Pets',()=>{this.category='Pets';this.refresh()},{icon:'♡'}),button('Dress',()=>{this.category='Dress';this.refresh()},{icon:'👕'})];
 if(approvedActive)dock.splice(2,0,approvedButton());let ids=newDecor?approvedItems.filter(a=>approvedFilter==='All'||approvedGroup(a)===approvedFilter).map(a=>a.key):[...new Set(t.items.map(x=>x[0]).concat(t.extras,pieces.filter(k=>defs.get(k)?.cat==='Lights')))].filter(k=>defs.has(k)&&ASSET_MANIFEST[k]&&defs.get(k).cat!=='Archive');
 let tray=ids.map(tileDrag);
 if(!newDecor&&this.list().length===0){let b=tile('Try this room',t.icon,()=>putSet(theme));b.classList.add('bb-style-piece','decor-room-set');tray.unshift(b)}
 controls(newDecor?'New decor · '+roomDefs[this.room]:roomDefs[this.room],dock,tray);$('bb-sub').replaceChildren(...(newDecor?approvedFilters():Object.keys(themes).map(themeBtn)));
 let bar=document.createElement('div');bar.className='bb-tools';const small=(ico,name,fn)=>{let b=button('',fn,{aria:name,type:'tool'});b.textContent=ico;b.title=name;return b};
 bar.append(small('↶','Undo',()=>this.undo()));
 let o=this.selectedObj;if(o){bar.append(small('×','Put away',()=>{this.snapshot();this.list().splice(this.list().indexOf(o),1);this.motion.delete(o.id);this.poses.delete(o.id);this.selected=null;save();this.refresh()}),small('−','Smaller',()=>{this.snapshot();o.w=clamp(o.w*.87,38,650);save()}),small('+','Bigger',()=>{this.snapshot();o.w=clamp(o.w*1.15,38,650);save()}),small('↔','Turn',()=>{this.snapshot();o.flip=!o.flip;save()}))}
 $('overlay').append(bar)
};
const enter0=house.enter.bind(house);
house.enter=function(){theme=roomTheme[this.room]||'boba';this.category=approvedActive?'NewDecor':'Studio';approvedFilter='All';enter0()};
const oldSelect=house.select.bind(house);
house.select=function(o){if(defs.get(o.key)?.approved&&defs.get(o.key)?.cat==='Lights'&&!/neon|fairy lights/i.test(defs.get(o.key).name)){this.snapshot();o.unlit=!o.unlit;save()}if(['decor21_aquarium','decor21_recordplayer','decor21_arcade','decor21_lava','decor21_vendor','decor21_gumballs','decor21_gaming'].includes(o.key)){this.snapshot();o.playing=o.playing===false;save()}oldSelect(o)};
const img0=E.img.bind(E);
E.img=function(key,x,y,w,h,opts={}){
 if(E.scene!==house)return img0(key,x,y,w,h,opts);
 let o=house.list().find(a=>a.key===key&&Math.abs(a.x-w/2-x)<3&&Math.abs(a.y-h-y)<3);
 const interactive=['decor21_aquarium','decor21_recordplayer','decor21_arcade','decor21_lava','decor21_vendor','decor21_gumballs','decor21_gaming'];
 if(!o)return img0(key,x,y,w,h,opts);
 if(lightKeys.has(key)&&!o.unlit){let ctx=E.ctx;ctx.save();let hue=/game|boba/.test(key)?'#78dafa':/capy|star/.test(key)?'#ffd477':'#f3a5e9';let gr=ctx.createRadialGradient(x+w/2,y+h/2,0,x+w/2,y+h/2,w*.86);gr.addColorStop(0,hue+'55');gr.addColorStop(1,hue+'00');ctx.fillStyle=gr;ctx.fillRect(x-w*.5,y-h*.6,w*2,h*2.2);ctx.restore()}
 let result=img0(key,x,y,w,h,defs.get(key)?.approved&&lightKeys.has(key)&&o.unlit?{...opts,alpha:.42}:opts);
 if(!result||!interactive.includes(key)||o.playing===false)return result;
 let ctx=E.ctx,t=E.quiet?0:E.time/1000;ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(o.flip?-1:1,1);ctx.translate(-w/2,-h/2);
 let pos=(a,b)=>[w*a,h*b];
 if(key==='decor21_aquarium'){for(let i=0;i<3;i++){let xx=w*(.26+i*.22+Math.sin(t*.85+i*2)*.09),yy=h*(.35+.1*Math.sin(t+i));let pet=i===1?'axo_lilac':'axo_pink';let ww=w*.16,hh=h*.19;img0(pet,xx-ww/2,yy,ww,hh,{flip:Math.cos(t*.85+i*2)<0});for(let b=0;b<2;b++){let v=(t*.21+i*.19+b*.5)%1;oval(ctx,xx+w*.04,yy-h*.28*v,w*.009,w*.009,'#e6fbff95','#fff',1)}}}
 else if(key==='decor21_lava'){let xx=w*.5+Math.sin(t*1.1)*w*.10,yy=h*(.43+.15*Math.cos(t*.7));oval(ctx,xx,yy,w*.10,h*.06,'#f9b5e1ab');oval(ctx,w*.49-w*.10*Math.sin(t*.8),h*(.5+.13*Math.sin(t*.7)),w*.08,h*.07,'#a3def1a0')}
 else if(key==='decor21_recordplayer'){let a=t*3;oval(ctx,w*.404+Math.cos(a)*w*.19,h*.578+Math.sin(a)*h*.060,w*.012,w*.008,'#fff3fa');}
 else if(key==='decor21_arcade'||key==='decor21_gaming'){for(let j=0;j<4;j++){let xx=w*(.30+j*.10),yy=h*(key==='decor21_arcade'?.37:.22)+Math.sin(t*2+j)*h*.015;sparkle(ctx,xx,yy,w*.014,'#fff6b8')}}
 else if(key==='decor21_gumballs'||key==='decor21_vendor'){let yy=h*(.51+.05*Math.sin(t*2));sparkle(ctx,w*.55,yy,w*.025,'#fff7cb')}
 ctx.restore();return result
};
window.BobaBay.decorStudio={themes,pieces,place,putSet,approvedCount:approvedByName.size,approvedItems,openApproved:()=>{if(approvedActive){house.category='NewDecor';approvedFilter='All';house.refresh()}},open:(room='bedroom')=>openRoom(room),selectTheme:id=>{if(themes[id]){theme=id;house.category='Studio';house.refresh()}},current:()=>theme};
if(E.scene===house)house.refresh();
})();


/* PLAY 23: direct two-finger editing, bakery, pool play, nursery and original music. */
(function(){
'use strict';
if(window.__bbPlay23)return;window.__bbPlay23=true;
const N=window.BobaBay.nursery, map=E.scenes.get('map'), canvas=$('world');
const style=document.createElement('style');
style.textContent='#stage[data-scene="map"]{width:100%;max-height:none!important}#app:has(#stage[data-scene="map"]) #tray,#app:has(#stage[data-scene="map"]) #dock,#app:has(#stage[data-scene="map"]) #bb-sub{display:none!important}#stage[data-scene="map"] .bb-map-nursery{position:absolute;bottom:12px;left:12px;background:#fff8f4ef;border:2px solid #d5a0dd;box-shadow:0 3px 0 #bf91d1;border-radius:20px;font-size:15px;font-weight:900;padding:10px 15px;min-height:44px}.bb-play-actions{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}.bb-song{min-width:126px}.bb-song[aria-pressed=true]{outline:2px solid #b982cc}#bb-music-toggle{font-size:23px}#world{touch-action:none!important}';
document.head.append(style);
map.enter=function(){controls('Boba Bay',[],[]);let b=button('Capybara Nursery',()=>go('nursery'),{icon:'♡'});b.classList.add('bb-map-nursery');$('overlay').append(b)};
/* Two fingers transform the same selected object. The normal drag still handles one finger. */
const orig={down:E.down.bind(E),move:E.move.bind(E),up:E.up.bind(E),cancel:E.cancel.bind(E)};
const touches=new Map();let pinch=null,ignore=new Set();
const editable=()=>E.scene===house||E.scene===lagoon;
const center=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
const distance=(a,b)=>Math.max(8,Math.hypot(a.x-b.x,a.y-b.y));
function finishPinch(){if(!pinch)return;const s=pinch.scene;for(let id of pinch.ids)ignore.add(id);pinch=null;s.drag=null;save();if(E.scene===s)s.refresh();}
E.down=function(e){
 if(!editable()||e.pointerType==='mouse'){orig.down(e);return}
 const p=this.coords(e);touches.set(e.pointerId,p);
 if(ignore.has(e.pointerId)){e.preventDefault();return}
 if(pinch){e.preventDefault();ignore.add(e.pointerId);return}
 if(touches.size===2&&this.pointer){
  let s=this.scene, first=this.pointer, o=s.list().find(a=>a.id===first.hit?.id);
  if(o&&!isPerson(o)&&!isPet(o)){
   const ids=[...touches.keys()],a=touches.get(ids[0]),b=touches.get(ids[1]),m=center(a,b);
   orig.cancel();s.selected=o.id;s.motion.delete(o.id);s.poses.delete(o.id);s.snapshot();
   pinch={scene:s,o,ids,dist:distance(a,b),w:o.w,x:o.x,y:o.y,center:m};
   try{canvas.setPointerCapture(e.pointerId)}catch{}
   e.preventDefault();return;
  }
 }
 orig.down(e);
};
E.move=function(e){
 if(touches.has(e.pointerId))touches.set(e.pointerId,this.coords(e));
 if(pinch&&pinch.ids.includes(e.pointerId)){
  e.preventDefault();let a=touches.get(pinch.ids[0]),b=touches.get(pinch.ids[1]);if(!a||!b)return;
  let m=center(a,b),o=pinch.o,f=distance(a,b)/pinch.dist;
  o.w=clamp(pinch.w*f,38,650);let k=o.w/pinch.w;
  o.x=clamp(m.x+(pinch.x-pinch.center.x)*k,o.w*.18,W-o.w*.18);
  o.y=clamp(m.y+(pinch.y-pinch.center.y)*k,Math.min(objectHeight(o)*.6,480),H-10);
  return
 }
 if(ignore.has(e.pointerId)){e.preventDefault();return}
 orig.move(e);
};
E.up=function(e){
 if(pinch&&pinch.ids.includes(e.pointerId)){e.preventDefault();finishPinch();touches.delete(e.pointerId);ignore.delete(e.pointerId);return}
 touches.delete(e.pointerId);if(ignore.delete(e.pointerId)){e.preventDefault();return}orig.up(e);
};
E.cancel=function(){if(pinch)finishPinch();touches.clear();orig.cancel()};
/* Pool inventory contains water-play pieces, not indoor furniture or decor. */
const poolKeys=['art_pool_unicorn','art_pool_ring','art_pool_flowerfloat','art_pool_heartfloat','art_pool_starfloat','art_pool_melon','art_pool_rainbowring','art_pool_shellchair','art_pool_ball','art_pool_noodles','art_pool_flippers','flamingo_float','rainbow_float','pool_ball','beach_ball','floatie','fish','shell','starfish'].filter(k=>ASSET_MANIFEST[k]);
for(let k of poolKeys)if(!defs.has(k))addDef(k,k==='floatie'?'Swim ring':k,'Lagoon',180);
const allowedPool=k=>poolKeys.includes(k)||['Pets','People'].includes(defs.get(k)?.cat);
const poolFloat=k=>/float|ring|unicorn|shellchair|melon/.test(k);
const poolBall=k=>/ball/.test(k);
function poolAdd(k,p){if(!allowedPool(k)||lagoon.list().length>=80)return;const d=defs.get(k);if(!d)return;lagoon.snapshot();const w=clamp(d.width,65,350);let o={id:objUid(),key:k,x:clamp(p?.x??(500+(lagoon.list().length*173)%730),w*.4,W-w*.4),y:clamp((p?.y??(685+(lagoon.list().length%3)*65)),480,880),w,layer:0,angle:0,flip:false};lagoon.list().push(o);lagoon.selected=o.id;lagoon.splash(o.x,o.y);save();lagoon.refresh();}
function poolTile(d){let b=tile(d.name,d.key,()=>poolAdd(d.key));let start=null,ghost=null,mode='',skip=false;b.style.touchAction='none';
 function clear(){ghost?.remove();ghost=null;start=null;mode=''}
 b.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>12){mode=Math.abs(dx)>Math.abs(dy)*1.8?'scroll':'drag';skip=true;if(mode==='drag'){ghost=document.createElement('img');ghost.className='dragghost';ghost.src=window.BAY_EMBED[d.key];document.body.append(ghost)}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(ghost){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let r=canvas.getBoundingClientRect(),p=E.coords(e),drop=mode==='drag'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H;clear();if(drop)poolAdd(d.key,p)});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b;
}
const lagoonEnter=lagoon.enter.bind(lagoon);
lagoon.enter=function(){
 const a=this.list(),old=a.filter(o=>!allowedPool(o.key));if(old.length){saveData.lagoonArchivedDecor=(saveData.lagoonArchivedDecor||[]).concat(old);saveData.lagoon=a.filter(o=>allowedPool(o.key));save()}
 this.category='Pool toys';lagoonEnter();
};
lagoon.add=k=>poolAdd(k);
function moveToy(o){if(!o)return;lagoon.snapshot();let x=o.x,y=o.y,tx=clamp(x+(x>850?-1:1)*270,230,1450),ty=clamp(y+35,520,860);E.tween(950,t=>{o.x=x+(tx-x)*ease(t);o.y=y+(ty-y)*ease(t);if(poolBall(o.key))o.angle=t*2*Math.PI},()=>{lagoon.splash(o.x,o.y);save()})}
function ride(o){let pets=lagoon.list().filter(isPet);if(!pets.length){notice('Add a pet first, then choose a float.');return}let p=pets.reduce((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)<Math.hypot(b.x-o.x,b.y-o.y)?a:b);lagoon.snapshot();lagoon.motion.delete(p.id);lagoon.poses.delete(p.id);p.x=o.x;p.y=o.y-objectHeight(o)*.20;p.layer=(o.layer||0)+1;save();notice('A little float around the lagoon!');lagoon.splash(o.x,o.y)}
const tool=(icon,label,fn)=>{let b=button('',fn,{type:'tool',aria:label});b.textContent=icon;b.title=label;return b};
lagoon.refresh=function(){
 if(!['Pool toys','Pets','People'].includes(this.category))this.category='Pool toys';
 let d=[button('Pool toys',()=>{this.category='Pool toys';this.refresh()},{icon:'◉',active:this.category==='Pool toys'}),button('Pets',()=>{this.category='Pets';this.refresh()},{icon:'🐾',active:this.category==='Pets'}),button('Friends',()=>{this.category='People';this.refresh()},{icon:'♡',active:this.category==='People'}),button('Nursery',()=>go('nursery'),{icon:'🍼'})];
 let items=this.category==='Pool toys'?poolKeys.map(k=>defs.get(k)).filter(Boolean):[...defs.values()].filter(v=>v.cat===this.category&&ASSET_MANIFEST[v.key]&&!v.key.startsWith('classic_'));
 controls('Axolotl Lagoon',d,items.map(poolTile));let bar=document.createElement('div');bar.className='bb-tools';bar.append(tool('↶','Undo',()=>this.undo()));let o=this.selectedObj;
 if(o){bar.append(tool('×','Put away',()=>{this.snapshot();this.list().splice(this.list().indexOf(o),1);this.motion.delete(o.id);this.selected=null;save();this.refresh()}));
 if(isPet(o)||isPerson(o)){bar.append(tool('≈','Swim',()=>this.moveActor(o,{x:clamp(o.x+(o.x>900?-270:270),220,1450),y:clamp(o.y+45,520,860)})),tool('↘','Slide',()=>this.slide(o)),tool('♡','Feed',()=>this.feed(o)),tool('✧','Splash',()=>{for(let i=0;i<3;i++)this.splash(o.x+i*18,o.y)}));}
 else{bar.append(tool('−','Smaller',()=>{this.snapshot();o.w=clamp(o.w*.85,38,650);save()}),tool('+','Bigger',()=>{this.snapshot();o.w=clamp(o.w*1.18,38,650);save()}),tool('≈',poolBall(o.key)?'Push ball':'Float along',()=>moveToy(o)));if(poolFloat(o.key))bar.append(tool('🐾','Put pet on float',()=>ride(o)))}
 }
 $('overlay').append(bar);
};
/* A separate, fully playable bakery workflow. Existing boba mode is unchanged. */
const bakery={kinds:['Cupcake','Donut','Cookie','Cake'],icing:[['Strawberry','#f2a6c9'],['Taro','#bda0e2'],['Vanilla','#ffe4ad'],['Matcha','#b7dca9'],['Blueberry','#a8c9ed']],toppings:[['Stars','#f7cc69'],['Hearts','#ef9ac3'],['Rainbow','#a5d9e9'],['Sugar','#fff7e7']]};
const cafeBase={refresh:cafe.refresh.bind(cafe),draw:cafe.draw.bind(cafe),serve:cafe.serve.bind(cafe),bake:cafe.bake.bind(cafe),switchMode:cafe.switchMode.bind(cafe),enter:cafe.enter.bind(cafe),exit:cafe.exit.bind(cafe)};
function bakerySave(){saveData.play??={};saveData.play.cafe={mode:cafe.mode,tab:cafe.tab,guest:cafe.guest,drink:cafe.drink,snack:cafe.snack,served:cafe.served};save()}
function snack(){let s=cafe.snack;if(!s||!bakery.kinds.includes(s.kind))cafe.newSnack();s=cafe.snack;if(!Array.isArray(s.toppings))s.toppings=[];return s}
function chooseSnack(k){if(cafe.busy)return;cafe.newSnack();cafe.snack.kind=k;cafe.tab='Pastries';cafe.refresh();bakerySave()}
cafe.switchMode=function(m){if(this.mode===m)return;if(this.busy){this.busy=false;this.anim=null;this.drag=null;E.tweens=[]}this.mode=m;this.tab=m==='snack'?'Pastries':'Flavours';this.served=false;if(m==='snack')snack();this.refresh();bakerySave()};
cafe.bake=function(){if(this.mode!=='snack')return cafeBase.bake();if(this.busy||this.served||snack().baked)return;this.busy=true;const s=snack(),a={type:'bake',p:0};this.anim=a;E.tween(1400,p=>{if(this.anim===a)a.p=p},()=>{if(this.anim!==a)return;s.baked=true;this.busy=false;this.anim=null;this.tab='Frosting';this.refresh();bakerySave();notice('Freshly baked! Choose your frosting and sprinkles.')})};
cafe.serve=function(){if(this.mode!=='snack')return cafeBase.serve();if(this.busy||this.served)return;if(!snack().baked&&!this.freePlay){notice('The oven is ready whenever you like.');return}this.busy=true;const a={type:'serve',p:0};this.anim=a;E.tween(850,p=>{if(this.anim===a)a.p=p},()=>{if(this.anim!==a)return;this.anim=null;this.busy=false;this.served=true;this.refresh();bakerySave();notice(this.customer[1]+': “Thank you for my lovely treat!”')})};
function frost(col){if(cafe.busy||cafe.served)return;snack().icing=col;snack().iced=true;bakerySave();cafe.refresh()}
function sprinkle(col){if(cafe.busy||cafe.served)return;let s=snack();if(s.toppings.length>=8)s.toppings.shift();s.toppings.push(col);bakerySave();cafe.refresh()}
const swatch=(n,col,fn)=>{let b=button(n,fn,{type:'tile',aria:n,active:cafe.tab==='Frosting'&&cafe.snack?.icing===col&&cafe.snack?.iced});b.style.background=col;let sw=document.createElement('span');sw.textContent=cafe.tab==='Frosting'?'◉':'✦';sw.className='big';sw.style.color='#fff9f3';b.prepend(sw);return b};
cafe.refresh=function(){
 if(this.mode!=='snack')return cafeBase.refresh();
 snack();let d=[button('Boba',()=>this.switchMode('drink'),{icon:'🧋'}),button('Bakery',()=>this.switchMode('snack'),{icon:'♡',active:true}),...['Pastries','Frosting','Sprinkles'].map(k=>button(k,()=>{this.tab=k;this.refresh()},{active:this.tab===k}))];
 let t=this.tab==='Frosting'?bakery.icing.map(([n,col])=>swatch(n,col,()=>frost(col))):this.tab==='Sprinkles'?bakery.toppings.map(([n,col])=>swatch(n,col,()=>sprinkle(col))):bakery.kinds.map(k=>tile(k,k==='Cookie'?'art_macarons':foodArt[k],()=>chooseSnack(k),'🍪'));
 d.push(button('Bake',()=>this.bake(),{icon:'♨'}),button(this.served?'Next visitor':'Serve',()=>this.served?this.next():this.serve(),{icon:'➜'}),button('New pastry',()=>{if(!this.busy){this.newSnack();this.tab='Pastries';this.refresh();bakerySave()}},{icon:'+'}));controls('Boba Café · Bakery',d,t)
};
function bakePanel(c,x,y,w,h,col){rounded(c,x,y,w,h,26,grad(c,x,y,w,h,['#fffaf3',col]),'#b58bc7',4)}
cafe.draw=function(c){
 if(this.mode!=='snack')return cafeBase.draw(c);
 const s=snack(),a=this.anim,g=this.customer;
 E.cover('cafe_master');drawRig(E,'ruby',820,510,390,{...rigLook('ruby'),style:'apron'},{pose:a?'reach':'idle'});E.cover('cafe_counter_front');
 bakePanel(c,185,302,480,320,'#f9d8ec');txt(c,'Choose a pastry',425,341,26);
 bakery.kinds.forEach((k,i)=>{let x=310+(i%2)*230,y=390+Math.floor(i/2)*105;rounded(c,x-100,y-15,200,101,18,k===s.kind?'#eed7fa':'#fffaf3','#cfa9df',3);if(k==='Cookie')pastry(c,x,y+64,{kind:k,baked:true,icing:'#f1b9d2',toppings:[]},.43);else E.contain(foodArt[k],x-72,y-12,144,74);txt(c,k,x,y+73,21);E.hit('bb23-pastry-'+i,x-105,y-20,210,110,()=>chooseSnack(k))});
 bakePanel(c,745,465,410,175,'#f8e1ef');txt(c,s.baked?'Decorate your treat':'Ready for the oven',950,495,24);let px=950,py=590;if(a?.type==='serve'){px+=(1350-px)*ease(a.p);py+=(540-py)*ease(a.p)}if(this.served){px=1350;py=540}pastry(c,px,py,s,1.18);
 if(!this.served)E.hit('bb23-decorate',745,465,410,175,()=>{if(!s.baked)this.bake();else{this.tab='Frosting';this.refresh()}});
 bakePanel(c,1195,330,240,280,'#e7c6ee');rounded(c,1220,361,190,48,14,'#fffaf4','#ba95ca',3);txt(c,'OVEN',1315,385,25);rounded(c,1225,425,180,132,20,a?.type==='bake'?grad(c,0,425,0,130,['#ffd990','#f9a866']):'#8c6caa','#ad83c5',5);rounded(c,1238,438,154,105,16,'#fff4e946','#fff3e2',3);if(a?.type==='bake'){for(let i=0;i<5;i++)sparkle(c,1250+i*30,483+Math.sin(a.p*8+i)*24,12,'#fff8b2');rounded(c,1227,571,176,12,6,'#dcc2e8',null);rounded(c,1227,571,176*Math.max(.01,a.p),12,6,'#9bcda9',null)}else txt(c,s.baked?'✓':'Tap to bake',1315,490,25,'#fff6ee');E.hit('bb23-oven',1195,330,240,280,()=>this.bake());
 if(this.freePlay){rounded(c,1215,105,380,102,28,'#fffaf5e8','#cfacd9',3);txt(c,g[1]+' ♡',1405,156,31,'#80518e')}else{rounded(c,1165,94,445,155,30,'#fffaf3','#c6a0d6',4);txt(c,g[1]+' would love…',1387,126,25);txt(c,g[3],1387,194,35,'#a35d9b')}
 let gh=isPerson({key:g[0]})?330:265,shift=(this.guestDeparture?.()||0)+(a?.type==='arrive'?(1-ease(a.p))*180:0);oval(c,1460+shift,775,83,13,'#84537525');hasRig(g[0])?drawRig(E,g[0],1460+shift,775,gh,rigLook(g[0]),{flip:true,pose:shift?'walk':this.served?'happy':'idle'}):E.sprite(g[0],1460+shift,775,gh,{flip:true});E.hit('bb23-serve',1400,470,270,315,()=>this.serve());
 if(s.baked&&!this.served)for(let i=0;i<4;i++)sparkle(c,830+i*75,405+Math.sin(E.time*.002+i)*15,9,'#ffe8a0');
};
/* Nursery: hand-painted room, upholstered bassinets, moving mobiles and purposeful care. */
const blankets=[['Lavender','#c3a8e6','#f1e3ff'],['Pink','#efb5d1','#fff0f5'],['Mint','#a9d6c3','#e9fff0'],['Honey','#edc58e','#fff0cc']];
function cloth(c,x,y,w,h,b){rounded(c,x,y,w,h,23,grad(c,x,y,w,h,[b[2],b[1]]),'#b78cad',3);c.save();c.beginPath();c.roundRect(x,y,w,h,23);c.clip();for(let i=0;i<7;i++)for(let j=0;j<3;j++){let xx=x+20+i*w/7,yy=y+15+j*h/3;oval(c,xx,yy,2.5,2.5,'#ffffffa0')}c.restore()}
function bassinet(c,x,y,b){oval(c,x,y+53,181,30,'#64435b26');for(let side of [-1,1]){rounded(c,x+side*127-10,y-5,20,64,8,'#d0a17e','#9c7159',3);oval(c,x+side*126,y+52,22,7,'#b78e73')};rounded(c,x-178,y-130,356,139,54,grad(c,x-178,y-130,356,139,['#fff3df','#e9ba92','#bc886b']),'#aa7964',5);rounded(c,x-161,y-122,322,106,44,'#fff7ec','#bd937d',3);cloth(c,x-153,y-106,306,89,b)}
function mobile(c,x,y,i){let a=E.quiet?0:Math.sin(E.time*.0012+i)*13;c.save();c.strokeStyle='#a87b9b';c.lineWidth=4;c.beginPath();c.moveTo(x,y-112);c.lineTo(x,y-35);c.stroke();oval(c,x,y-35,83,15,null,'#e3c1a9',7);for(let j=0;j<5;j++){let xx=x-65+j*32+a*Math.sin(j+1),yy=y+28+(j%2)*20;c.strokeStyle='#c9a7c8';c.lineWidth=2;c.beginPath();c.moveTo(x-65+j*32,y-32);c.lineTo(xx,yy-8);c.stroke();sparkle(c,xx,yy,16,['#f6cbdc','#ffe1a0','#e2cff8','#bbebdc','#f7d0e4'][j])}c.restore()}
if(N){
 N.draw=function(c){
 E.cover('room6_bedroom');let cols=blankets;
 E.contain('catalog_8_5',180,650,1310,278);E.contain('catalog_0_4',35,495,255,315);E.contain('catalog_4_10',1380,445,245,342);E.contain('art_home_mushroom',1330,635,117,125);
 E.contain('teddy',128,655,92,105);E.contain('toy_train',1400,778,155,100);E.contain('art_home_cloud_cushion',193,753,137,100);
 for(let i=0;i<this.babies.length;i++){let b=this.babies[i],x=b.x,y=755,dt=E.time-(b.at||0);b.y=y;
 let rocking=b.action==='rock'&&dt<2600&&!E.quiet?Math.sin(dt*.009)*9:0,playing=b.action==='play'&&dt<1800&&!E.quiet?-Math.abs(Math.sin(dt*.010))*25:0;
 let col=cols[clamp(b.blanket|0,0,3)];mobile(c,x,430,i);c.save();c.translate(x,y);c.rotate(rocking*.003);c.translate(-x,-y);bassinet(c,x,y,col);
 E.sprite(b.sleep?'pet_capy_baby_rest':'capy_baby',x,y-36+playing,222,{flip:i===2});if(b.sleep){cloth(c,x-139,y-91,278,71,col);txt(c,'z z',x+112,y-251+Math.sin(E.time*.0015)*6,35,'#9274b1')}
 rounded(c,x-177,y-26,354,43,20,grad(c,x-177,y-26,354,43,['#fff4e5','#e4b491']),'#ae806b',3);for(let j=0;j<8;j++)rounded(c,x-144+j*40,y-16,13,23,6,'#fff0dd','#c59d83',1.5);c.restore();
 if(b.action==='feed'&&dt<2600){let xx=x+(i===2?-95:95),yy=y-145;c.save();c.translate(xx,yy);c.rotate(i===2?.7:-.7);rounded(c,-24,-44,48,82,14,'#fffaf0','#b58c9b',3);rounded(c,-19,5,38,27,8,'#efd6ac',null);rounded(c,-24,-49,48,15,6,col[1],'#a886bd',2);rounded(c,-10,-66,20,20,9,'#efbf8f','#bc936f',2);c.restore()}
 if(['rock','feed','play'].includes(b.action)&&dt<2600&&!E.quiet)for(let j=0;j<4;j++){let v=(dt/1000+j*.26)%1;c.save();c.globalAlpha=1-v;txt(c,'♥',x+Math.sin(j*2.5)*96,y-215-v*55,25,'#ec90bb');c.restore()}
 rounded(c,x-94,y+66,188,50,22,i===this.selected?'#fff5d7':'#fff8f3ea',i===this.selected?'#d2a564':'#d5abd9',3);txt(c,b.name,x,y+91,27);
 E.hit('bb23-baby-'+i,x-186,y-290,372,405,()=>{this.selected=i;this.refresh();save()})}
 };
 const nRefresh=N.refresh.bind(N);
 N.refresh=function(){nRefresh();let d=$('dock');d.append(button('Cuddle',()=>{this.care('rock');save()},{icon:'♡'}),button('Lullaby',()=>{radio.select(3);radio.play();notice('A soft nursery lullaby.')},{icon:'♪'}));let b=this.baby;if(b){let label=document.createElement('span');label.className='traylabel';label.textContent=b.sleep?b.name+' is sleeping':b.name+' is awake';$('tray').prepend(label)}};
}
/* Original, multi-instrument background tunes. No external streaming or copyrighted tracks. */
const songs=[
 {name:'Strawberry Skies',bpm:105,chords:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]],mel:[72,76,79,76,74,72,69,72,69,72,76,79,77,76,72,74]},
 {name:'Boba Bounce',bpm:118,chords:[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,60,64,67]],mel:[74,77,81,79,74,71,74,77,76,79,84,79,76,72,69,72]},
 {name:'Lagoon Daydream',bpm:88,chords:[[65,69,72,76],[60,64,67,71],[62,65,69,72],[58,62,65,69]],mel:[77,81,84,81,79,76,72,76,77,74,69,74,77,81,77,72]},
 {name:'Moonlight Lullaby',bpm:68,chords:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],mel:[72,76,79,76,72,69,72,76,77,72,69,72,74,71,67,71]},
 {name:'Cloud Carousel',bpm:96,chords:[[67,71,74,78],[64,67,71,74],[60,64,67,71],[62,66,69,74]],mel:[79,83,86,83,79,76,79,83,84,79,76,79,81,78,74,78]}
];
const radio={index:0,playing:false,ctx:null,master:null,timer:null,step:0,next:0,volume:.27,voices:new Set(),
 init(){if(this.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;try{this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=this.volume;let comp=this.ctx.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ctx.destination);return true}catch{return false}},
 voice(midi,at,dur,vol,type='sine',color=1){if(!this.ctx)return;const a=this.ctx,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type=type;o.frequency.value=440*Math.pow(2,(midi-69)/12);f.type='lowpass';f.frequency.value=1800*color;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol),at+.024);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(f);f.connect(g);g.connect(this.master);o.start(at);o.stop(at+dur+.03);this.voices.add(o);o.onended=()=>this.voices.delete(o)},
 note(i,inst=0){if(!this.init())return;this.ctx.resume().catch(()=>{});const m=[60,62,64,65,67,69,71,72][i]||60,t=this.ctx.currentTime;this.voice(m,t,.7,.15,['triangle','sine','triangle','sine'][inst],inst===2?.7:1.5);this.voice(m+12,t,.35,.035,'sine',1.7)},
 select(i){this.index=clamp(i,0,songs.length-1);if(this.playing){this.stop();this.play()}this.sync()},
 play(){if(this.playing)return;if(!this.init()){notice('Music is not available on this device.');return}this.ctx.resume().catch(()=>{});this.playing=true;this.step=0;this.next=this.ctx.currentTime+.06;let schedule=()=>{if(!this.playing)return;let s=songs[this.index],unit=60/s.bpm/2,now=this.ctx.currentTime;if(this.next<now-.3)this.next=now+.05;while(this.next<now+.20){let j=this.step%32,ch=s.chords[Math.floor(j/8)],t=this.next;if(j%2===0){let m=s.mel[(j/2)%s.mel.length];this.voice(m,t,unit*1.7,.12,'triangle',1.5);this.voice(m+12,t,unit*.8,.025,'sine',2)}if(j%8===0||j%8===4){ch.forEach(n=>this.voice(n,t,unit*3.9,.043,'sine',1));this.voice(ch[0]-12,t,unit*3.4,.10,'triangle',.6)}if(j%4===2)this.voice(ch[2],t,unit*.9,.04,'sine',1.4);if(this.index!==3&&j%4===0)this.voice(36,t,.13,.07,'sine',.6);this.next+=unit;this.step++}};schedule();this.timer=setInterval(schedule,80);this.sync()},
 stop(){clearInterval(this.timer);this.timer=null;this.playing=false;for(let v of this.voices)try{v.stop()}catch{}this.voices.clear();this.sync()},
 toggle(){this.playing?this.stop():this.play();if(E.scene===cloud&&cloud.mode==='Music')cloud.refresh()},
 sync(){let b=$('bb-music-toggle');if(b){b.textContent=this.playing?'♫':'♪';b.setAttribute('aria-pressed',String(this.playing));b.title=this.playing?'Pause music':'Play music'}},
};
let mb=button('',()=>radio.toggle(),{aria:'Background music'});mb.id='bb-music-toggle';mb.className='topbtn';mb.textContent='♪';mb.setAttribute('aria-pressed','false');$('quiet').before(mb);radio.sync();
document.addEventListener('visibilitychange',()=>{if(document.hidden)radio.stop()});
let musicInst=0,noteFlash=[];
const oldCloudRefresh=cloud.refresh.bind(cloud),oldCloudDraw=cloud.draw.bind(cloud);
cloud.refresh=function(){if(this.mode!=='Music')return oldCloudRefresh();let t=songs.map((s,i)=>{let b=button(s.name,()=>{radio.select(i);radio.play();this.refresh()},{icon:'♪',active:radio.index===i&&radio.playing});b.classList.add('bb-song');return b});t.push(button(radio.playing?'Pause':'Play',()=>radio.toggle(),{icon:radio.playing?'■':'▶'}),button('Next song',()=>{radio.select((radio.index+1)%songs.length);radio.play();this.refresh()},{icon:'➜'}),...['Piano','Music box','Marimba','Chimes'].map((n,i)=>button(n,()=>{musicInst=i;radio.note(0,i);this.refresh()},{active:musicInst===i})));controls('Cloud Cove · Music',[button('Cloud Cove',()=>this.switch('Islands'),{icon:'☁'})],t)};
cloud.draw=function(c){if(this.mode!=='Music')return oldCloudDraw(c);E.cover('world_cloud');rounded(c,235,110,1202,734,48,'#fff7f6f4','#b98bd2',5);rounded(c,305,160,1062,180,35,grad(c,305,160,1062,180,['#f6d7ed','#dcd0f8','#d7eff1']),'#c39cdb',3);txt(c,radio.playing?'NOW PLAYING':'BOBA BAY RADIO',836,197,24,'#8d5ea4');txt(c,songs[radio.index].name,836,252,46,'#68437d');txt(c,radio.playing?'Touch the keys to play along':'Choose a song or play the piano',836,310,25);let cc=['#f4b3d3','#efd2ae','#f7e8a9','#cbe5c5','#b9e0ec','#cbd0f5','#e4c3f0','#f3d8e8'];for(let i=0;i<8;i++){let x=312+i*132,y=390,h=365,lit=noteFlash.some(n=>n.i===i&&E.time-n.at<280);rounded(c,x,y,119,h,24,grad(c,x,y,119,h,[lit?'#fff0b9':'#fff9f2',cc[i]]),'#b98dcc',4);rounded(c,x+7,y+10,105,9,4,'#fff9f3aa',null);txt(c,['C','D','E','F','G','A','B','C'][i],x+59,y+h-50,32);E.hit('bb23-note-'+i,x,y,119,h,()=>{radio.note(i,musicInst);noteFlash.push({i,at:E.time});noteFlash=noteFlash.slice(-12)})}for(let i=0;i<18;i++){let h=radio.playing?12+Math.abs(Math.sin(E.time*.006+i*.7))*36:8;rounded(c,690+i*17,352-h/2,9,h,4,'#be94d7',null)}};
window.BobaBay.play23={radio,poolKeys,chooseSnack,pinchActive:()=>!!pinch,version:'Play 23'};
if(E.scene===map)map.enter();
})();


/* ROOM 24: perspective dollhouse, wall planes, surface placement and a richer decorating studio. */
(function(){
'use strict';
if(window.__bbRoom24)return;window.__bbRoom24=true;
const D=window.BobaBay.decorStudio, R=house, world=$('world');
const rooms={
 bedroom:[255,675,785,'#cba8d9','#d7b7df'],lounge:[275,648,785,'#d8b0dc','#e9c4e5'],
 kitchen:[230,670,786,'#c4c3a1','#e6c8ad'],dining:[230,660,785,'#dba39e','#f2c2b4'],
 bathroom:[240,625,780,'#9ac2c4','#b7d8d6'],study:[235,650,790,'#b4cbb4','#d5d9bd'],
 playroom:[255,658,790,'#d9b5df','#efd0e8'],garden:[0,658,658,'#d9c3ac','#e6d7c3']
};
const finishes=['Original','Panelled','Gingham','Little stars','Scallops','Blossoms'];
const state=()=>R.roomState(), room=()=>rooms[R.room]||rooms.bedroom;
const perspective=()=>R.room!=='garden'&&state().depthView!==false;
const name=o=>defs.get(o.key)?.name||'';
const wallItem=o=>{let d=defs.get(o.key),n=d?.name||'';if(d?.art33)return !!d.approvedWall||o.layer===-2;return !!d?.approvedWall||o.layer===-2||/wall picture|wall art|wall clock|wall charm|wall shelf|fairy lights|hanging|macrame|curtain|window|(?:^|\s)neon$|lighted arch mirror|landscape print|photo wall|neon sign/i.test(n)&&!/table lamp/i.test(n)};
const softItem=o=>/cushion|pillow|plush|ornament|beanbag|pouffe/i.test(name(o));
const rugItem=o=>defs.get(o.key)?.cat==='Rugs'||o.layer===-3;
const actor=o=>isPerson(o)||isPet(o);
const tabletop=o=>!actor(o)&&!wallItem(o)&&!rugItem(o)&&!['Furniture','Storage','Bedroom','Kitchen','Dining','Bathroom','Archive'].includes(defs.get(o.key)?.cat)&&o.w<245&&!/floor lamp/i.test(name(o));
const furniture=o=>!actor(o)&&!wallItem(o)&&!rugItem(o)&&(/Furniture|Storage|Bedroom|Kitchen|Dining|Bathroom/.test(defs.get(o.key)?.cat||'')||/bed|sofa|chair|table|cabinet|wardrobe|desk|vanity|fridge|bookshelf|dresser|arcade|bench/i.test(name(o)))&&!tabletop(o);
const supported=o=>!actor(o)&&!rugItem(o)&&/table|desk|vanity|dresser|cabinet|drawer|shelf|bookcase|counter|sideboard|storage|island|bed|sofa|chair/i.test(name(o))&&!/wall picture|floor lamp/i.test(name(o));
const sf=o=>o.surface||(wallItem(o)?'back':'floor');
const floorLine=x=>{let [s,b,e]=room();if(!perspective()||!s)return b;return b+(e-b)*Math.max(0,1-Math.min(x,W-x)/s)};
const nearestWall=x=>{let s=room()[0];return perspective()&&s?(x<s+22?'left':x>W-s-22?'right':'back'):'back'};
const depth=o=>clamp(.78+(o.y-floorLine(o.x))/(H-floorLine(o.x))*.32,.72,1.1);
const idTo=o=>R.list().find(a=>a.id===o);
function geometry(o){
 let h=objectHeight(o),x=o.x,y=o.y,w=o.w,face=o.facing||'front',s=sf(o),sx=1,sy=1,sh=0,thick=0,side=0;
 if(!perspective()||actor(o))return {x,y,w,h,sx,sy,sh,thick,side};
 if(s==='left'||s==='right'){let width=room()[0],max=Math.max(60,width-34);sx=Math.min(.72,max/w);sy=.91;sh=(s==='left'?-.34:.34)*sx;side=s==='left'?-1:1;thick=wallItem(o)?Math.min(5,w*.025):0;}
 else if(s==='back'){sx=.91;sy=.91}
 else if(s==='shelf'||s==='table'){sx=sy=.93}else if(s==='held'){sx=sy=.88}
 else {sx=sy=depth(o);if(rugItem(o)){sy*=.69;}else if(face!=='front'&&furniture(o)){side=face==='left'?-1:1;sx*=.72;sh=side*.31*sx;thick=Math.min(51,w*.115*depth(o));}else if(furniture(o)){thick=Math.min(15,w*.035*depth(o));side=1;}}
 return{x,y,w,h,sx,sy,sh,thick,side};
}
function project(g,x,y){let dx=x-g.x,dy=y-g.y;return{x:g.x+dx*g.sx,y:g.y+dx*g.sh+dy*g.sy}}
function quad(g){let a=project(g,g.x-g.w/2,g.y-g.h),b=project(g,g.x+g.w/2,g.y-g.h),c=project(g,g.x+g.w/2,g.y),d=project(g,g.x-g.w/2,g.y);return[a,b,c,d]}
function bounds(g){let q=quad(g),x=Math.min(...q.map(p=>p.x)),y=Math.min(...q.map(p=>p.y));return{x:x-9,y:y-9,w:Math.max(...q.map(p=>p.x))-x+18,h:Math.max(...q.map(p=>p.y))-y+18}}
function surfaceTop(o){
 const n=name(o).toLowerCase(),h=objectHeight(o);
 let ratios=/wall shelf/.test(n)?[.43]:/bookcase|bookshelf|display shelf|ladder shelf|perfume shelf/.test(n)?[.48,.18]:/vanity/.test(n)?[.28]:/bed|sofa|chair/.test(n)?[.38]:[.67];
 return (defs.get(o.key)?.tableRatio?[defs.get(o.key).tableRatio]:ratios).map(r=>({y:o.y-h*r,span:o.w*.76}));
}
function studySlots(){return R.room==='study'?[.26,.74].flatMap((_,i)=>[325,452,589].map(y=>({x:i?1430:242,y,span:275}))):[]}
function findSupport(o,p){
 if(!tabletop(o)&&!softItem(o))return null;
 let candidates=[],h=objectHeight(o);
 for(let parent of R.list()){
  if(parent===o||!supported(parent)||parent.parentId)continue;
  if(/bed|sofa|chair/i.test(name(parent))&&!softItem(o))continue;
  const g=geometry(parent);
  if(!Number.isFinite(g.sx)||g.sx<=0)continue;
  for(let q of surfaceTop(parent)){
   let u=clamp((p.x-parent.x)/(g.sx*parent.w),-.46,.46);
   let at=project(g,parent.x+u*parent.w,q.y),span=q.span*g.sx;
   let dx=Math.abs(p.x-parent.x),dy=Math.abs(p.y-at.y),nearCenter=Math.abs(p.y+h*.30-at.y);
   let touch=Math.min(dy,nearCenter+12,Math.abs(p.y-h*.30-at.y)+18);
   let tol=clamp(72+h*.22,78,125);
   if(dx<span*.61+26&&touch<tol)candidates.push({parent,q,at,score:touch+dx*.04})
  }
 }
 for(let q of studySlots())if(Math.abs(p.x-q.x)<q.span/2+20&&Math.min(Math.abs(p.y-q.y),Math.abs(p.y+h*.3-q.y))<90)candidates.push({slot:q,score:Math.abs(p.y-q.y)});
 return candidates.sort((a,b)=>a.score-b.score)[0]||null
}
function attach(o,hit,p){
 if(hit.slot){o.surface='shelf';delete o.parentId;o.x=clamp(p.x,hit.slot.x-hit.slot.span*.45,hit.slot.x+hit.slot.span*.45);o.y=hit.slot.y;o.layer=-.9;return}
 let parent=hit.parent,g=geometry(parent);
 o.surface='table';o.parentId=parent.id;o.attachU=clamp((p.x-parent.x)/(g.sx*parent.w),-.43,.43);o.attachV=(parent.y-hit.q.y)/objectHeight(parent);o.facing='front';syncOne(o);
}
function syncOne(o){if(!o.parentId)return;let p=idTo(o.parentId);if(!p||p===o){delete o.parentId;o.surface='floor';o.layer=0;return}let g=geometry(p),at=project(g,p.x+clamp(o.attachU||0,-.43,.43)*p.w,p.y-objectHeight(p)*clamp(o.attachV||.65,.1,.95));o.x=at.x;o.y=at.y+3;o.layer=(p.layer||0)+(p.y-o.y)/1000+.016;}
function syncAll(){for(let o of R.list())if(o.parentId)syncOne(o)}
function detach(o){delete o.parentId;delete o.attachU;delete o.attachV;if(o.surface==='table'||o.surface==='shelf'){o.surface='floor';o.layer=0}}
function fitWall(o,s,px,py){
 const [a,b]=room();o.surface=s;o.facing='front';o.layer=-2;detach(o);o.surface=s;o.layer=-2;
 const g=geometry(o),half=g.w*g.sx/2;
 if(s==='left')o.x=clamp(px,Math.min(a/2,half+13),Math.max(a/2,a-half-13));
 else if(s==='right')o.x=clamp(px,W-a+Math.min(a/2,half+13),W-Math.min(a/2,half+13));
 else o.x=clamp(px,(perspective()?a:0)+half+12,W-(perspective()?a:0)-half-12);
 let top=s==='back'?60:100,bottom=floorLine(o.x)-25-Math.abs(g.sh)*o.w/2,hh=objectHeight(o)*g.sy;
 o.y=clamp(py,Math.min(bottom,top+hh),bottom);return o
}
function fitFloor(o,px,py,auto=true){
 detach(o);o.surface='floor';o.layer=rugItem(o)?-3:0;o.x=clamp(px,o.w*.19,W-o.w*.19);o.y=clamp(py,floorLine(o.x)+12,H-12);
 if(auto&&furniture(o)&&!o.manualFacing)o.facing=perspective()?(o.x<room()[0]+65?'left':o.x>W-room()[0]-65?'right':'front'):'front';return o
}
function placeAt(o,p,auto=true){
 if(wallItem(o)){let w=nearestWall(p.x);return fitWall(o,w,p.x,p.y)}
 if(!actor(o)&&!rugItem(o)){const h=findSupport(o,{x:p.x,y:p.y});if(h){attach(o,h,p);return o}}
 return fitFloor(o,p.x,p.y,auto)
}
function makeObject(key,p){
 let d=defs.get(key);if(!d||!ASSET_MANIFEST[key]||R.list().length>=80)return;
 R.snapshot();let w=d.width,o={id:objUid(),key,w,x:W/2,y:H-90,layer:0,angle:0,flip:false};
 let n=R.list().length;
 if(p){let h=objectHeight(o);placeAt(o,{x:p.x,y:p.y+(wallItem(o)?h*.45:0)})}
 else if(wallItem(o)){let x=[125,W-125,420,1260,630,1040][n%6];fitWall(o,nearestWall(x),x,420+(n%3)*55)}
 else {let x=[460,1160,800,320,1380,630,1040][n%7];fitFloor(o,x,Math.max(floorLine(x)+35,810+(n%3)*40))}
 R.list().push(o);R.selected=o.id;syncAll();save();R.refresh();return o
}
/* Keep the illustrated original room and construct shaded side walls only in the dollhouse view. */
const bgCache=new Map();
function polygon(c,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function wallpaper(c,kind,color){
 if(kind==='Original')return;
 c.save();c.globalAlpha=.22;
 if(kind==='Gingham'){c.fillStyle='#fff9f3';for(let x=0;x<W;x+=100)c.fillRect(x,0,50,H);for(let y=0;y<H;y+=100)c.fillRect(0,y,W,50)}
 else if(kind==='Panelled'){for(let x=25;x<W;x+=110){rounded(c,x,130,85,470,16,null,color,3);rounded(c,x+8,140,69,450,12,null,'#fff9f1',3)}}
 else if(kind==='Scallops'){for(let y=120;y<H;y+=64)for(let x=-40;x<W;x+=76){c.beginPath();c.arc(x+(y%128?38:0),y,38,Math.PI,Math.PI*2);c.strokeStyle=color;c.lineWidth=2.5;c.stroke()}}
 else for(let y=70;y<H;y+=92)for(let x=35;x<W;x+=94){let a=x+(Math.floor(y/92)%2)*46;if(kind==='Little stars')sparkle(c,a,y,9,color);else{for(let i=0;i<5;i++){let t=i*Math.PI*2/5;oval(c,a+Math.cos(t)*7,y+Math.sin(t)*7,5,5,'#fff6ed')}oval(c,a,y,4,4,color)}}
 c.restore()
}
function wallPanel(c,left,s,b,e,base,tint,finish){
 const a=left?0:W,z=left?s:W-s,d=left?1:-1,pts=[[a,0],[z,120],[z,b],[a,e]];
 c.save();polygon(c,pts);c.clip();
 c.fillStyle=grad(c,a,0,(z-a),0,left?[base,tint]:[base,tint]);c.fillRect(Math.min(a,z),0,s,H);
 // A shaded papered wall, subtle perspective-panel seams and architectural trim.
 wallpaper(c,finish,'#8b6890');
 let floor=xx=>e+(b-e)*(Math.abs(xx-a)/s),top=xx=>120*(Math.abs(xx-a)/s);
 for(let i=0;i<4;i++){let xx=a+d*(16+i*(s-26)/4);c.beginPath();c.moveTo(xx,top(xx)+20);c.lineTo(xx,floor(xx)-31);c.strokeStyle='#8c648b25';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(xx+d*3,top(xx)+20);c.lineTo(xx+d*3,floor(xx)-31);c.strokeStyle='#fff8ef47';c.stroke()}
 polygon(c,[[a,e-40],[z,b-40],[z,b],[a,e]]);c.fillStyle=grad(c,a,e-40,z-a,b-e,['#fce7ce','#c49a8a']);c.fill();c.strokeStyle='#a97885';c.lineWidth=2;c.stroke();
 polygon(c,[[a,0],[z,120],[z,140],[a,20]]);c.fillStyle='#ffedda';c.fill();c.strokeStyle='#b890a0';c.lineWidth=2;c.stroke();
 c.restore();c.beginPath();c.moveTo(z,120);c.lineTo(z,b);c.lineWidth=3;c.strokeStyle='#76536e55';c.stroke()
}
function backgroundOverlay(){
 let r=state(),kind=r.wallFinish||'Original',[s,b,e,base,tint]=room(),mask=(r.classicArt&&ASSET_MANIFEST['classic_room6_'+R.room]?'classic_':'')+'room6_'+R.room+'_wall';
 const maskReady=!!ASSET_MANIFEST[mask]&&E.ready(mask);
 let hash=[R.room,r.wall,r.sideColor,kind,r.night,perspective(),maskReady,r.classicArt].join('|');if(bgCache.has(hash))return bgCache.get(hash);
 let cv=document.createElement('canvas');cv.width=W;cv.height=H;let c=cv.getContext('2d');
 if(kind!=='Original'&&maskReady){wallpaper(c,kind,'#84628d');c.globalCompositeOperation='destination-in';c.drawImage(E.load(mask),0,0,W,H);c.globalCompositeOperation='source-over'}
 if(perspective()){let color=r.sideColor||r.wall||base;wallPanel(c,true,s,b,e,color,r.sideColor||r.wall||tint,kind);wallPanel(c,false,s,b,e,color,r.sideColor||r.wall||tint,kind);if(r.night){c.fillStyle='#24174138';polygon(c,[[0,0],[s,120],[s,b],[0,e]]);c.fill();polygon(c,[[W,0],[W-s,120],[W-s,b],[W,e]]);c.fill()}}
 bgCache.set(hash,cv);if(bgCache.size>8)bgCache.delete(bgCache.keys().next().value);return cv
}
const paint0=R.paint.bind(R);R.paint=function(c){paint0(c);if(R.room!=='garden'||state().wallFinish)c.drawImage(backgroundOverlay(),0,0)};
/* Render every illustrated object on its surface with projected width, contact shadow and depth. */
const img0=E.img.bind(E),hit0=E.hit.bind(E),pick0=E.pick.bind(E),draw0=R.draw.bind(R);
let drawing=false,drawn=new Set(),silhouettes=new Map();
function shadeImage(key){if(silhouettes.has(key))return silhouettes.get(key);let i=E.load(key);if(!i.complete||!i.naturalWidth)return null;
 let a=document.createElement('canvas');a.width=i.naturalWidth;a.height=i.naturalHeight;let c=a.getContext('2d');c.drawImage(i,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#49344c44';c.fillRect(0,0,a.width,a.height);c.globalCompositeOperation='source-over';silhouettes.set(key,a);if(silhouettes.size>48)silhouettes.delete(silhouettes.keys().next().value);return a}
function contact(c,o,g){if(rugItem(o))return;c.save();if(['back','left','right'].includes(sf(o))){c.shadowBlur=13;c.shadowColor='#50304445';c.shadowOffsetX=g.side*4+3;c.shadowOffsetY=5;return c.restore()}
 if(sf(o)==='floor'){let q=c.createRadialGradient(o.x+g.thick*.25,o.y-3,2,o.x+g.thick*.25,o.y-3,Math.max(16,o.w*.44*g.sx));q.addColorStop(0,'#52354e35');q.addColorStop(1,'#52354e00');c.translate(o.x+g.thick*.25,o.y-2);c.scale(1,.20);c.translate(-o.x-g.thick*.25,-o.y+2);c.fillStyle=q;c.fillRect(o.x-o.w*.58,o.y-o.w*.58,o.w*1.3,o.w*1.3)}c.restore()}
E.img=function(key,x,y,w,h,opts={}){
 if(!drawing||E.scene!==R)return img0(key,x,y,w,h,opts);
 let o=R.list().find(a=>!actor(a)&&!drawn.has(a.id)&&a.key===key&&Math.abs(a.x-w/2-x)<3&&Math.abs(a.y-h-y)<4);
 if(!o)return img0(key,x,y,w,h,opts);drawn.add(o.id);
 let g=geometry(o),c=E.ctx;contact(c,o,g);c.save();c.translate(o.x,o.y);c.transform(g.sx,g.sh,0,g.sy,0,0);c.translate(-o.x,-o.y);
 if(perspective()&&g.thick&&E.ready(key)){
  let im=shadeImage(key);if(im){let d=(g.side||1)*g.thick/g.sx;
   c.save();if(opts.flip){c.translate(o.x,0);c.scale(-1,1);c.translate(-o.x,0);d=-d}
   for(let i=5;i>=1;i--){let u=i/5;c.globalAlpha=.94;c.drawImage(im,x+d*u,y-g.thick*.24*u,w,h)}c.restore()}
 }
 let ok=img0(key,x,y,w,h,opts);c.restore();return ok
};
function pointIn(p,q){let sign=0;for(let i=0;i<q.length;i++){let a=q[i],b=q[(i+1)%q.length],v=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);if(Math.abs(v)<2)continue;if(sign&&Math.sign(v)!==sign)return false;sign=Math.sign(v)}return true}
E.hit=function(id,x,y,w,h,fn,drag){
 if(!drawing||E.scene!==R)return hit0(id,x,y,w,h,fn,drag);
 let o=idTo(id);if(!o||actor(o))return hit0(id,x,y,w,h,fn,drag);
 let g=geometry(o),b=bounds(g);
 hit0(id,b.x,b.y,b.w,b.h,()=>R.select(o),{
 start:p=>{R.selected=o.id;R.motion.delete(o.id);R.drag={o,dx:o.x-p.x,dy:o.y-p.y,sx:o.x,sy:o.y,recorded:false}},
 move:(p,a)=>{if(!a.moved||!R.drag)return;let d=R.drag;if(!d.recorded){R.snapshot();d.recorded=true;detach(o)}placeAt(o,{x:p.x+d.dx,y:p.y+d.dy});syncAll()},
 end:()=>{if(R.drag?.recorded){syncAll();save();R.refresh()}R.drag=null},
 cancel:()=>{R.drag=null;syncAll();save()}
 });E.hits[E.hits.length-1].roomQuad=quad(g)
};
E.pick=function(p){
 if(E.scene!==R)return pick0(p);
 for(let i=this.hits.length-1;i>=0;i--){let h=this.hits[i];if(p.x<h.x||p.x>h.x+h.w||p.y<h.y||p.y>h.y+h.h)continue;if(!h.roomQuad||pointIn(p,h.roomQuad))return h}return null
};
R.draw=function(c){
 syncAll();let selection=this.selected;const o=this.selectedObj;
 drawing=true;drawn.clear();if(o&&!actor(o))this.selected=null;
 try{draw0(c)}finally{drawing=false;this.selected=selection}
 if(o&&!actor(o)){
 let g=geometry(o),q=quad(g);c.save();c.beginPath();q.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.strokeStyle='#fff9ff';c.lineWidth=5;c.setLineDash([10,7]);c.stroke();c.setLineDash([]);
 for(let p of [q[0],q[2]])oval(c,p.x,p.y,7,7,'#fff8ee','#a77cb5',2);
 c.restore()
 }
};
R.select=function(o){this.selected=o.id;this.refresh(false)};
/* Pinch retains the original two-finger mechanism and settles attached/wall objects on release. */
const move0=E.move.bind(E),up0=E.up.bind(E);
E.move=function(e){move0(e);if(E.scene===R&&window.BobaBay.play23.pinchActive()){let o=R.selectedObj;if(o&&!actor(o)){if(wallItem(o))fitWall(o,sf(o),o.x,o.y);else if(o.parentId)syncOne(o);else if(sf(o)!=='shelf')fitFloor(o,o.x,o.y,false);syncAll()}}};
E.up=function(e){let active=E.scene===R&&window.BobaBay.play23.pinchActive();up0(e);if(active&&!window.BobaBay.play23.pinchActive()){syncAll();save()}};
/* A curated decor shop, independent additions, and clear placement/orientation actions. */
const css=document.createElement('style');css.textContent='#bb-sub .room-filter{min-height:47px;padding:8px 12px;font-size:14px}#tray .room24-piece{width:116px;height:96px;min-height:96px;background:#fffaf7;border-radius:18px;touch-action:none}#tray .room24-piece img{width:100px;height:68px;object-fit:contain}#tray .room24-piece span{white-space:normal;max-height:25px;line-height:1.05}#tray .room24-wall{border-color:#c3a0da;background:#f8efff}#tray .room24-table{border-color:#e5b9be;background:#fff5ef}.room24-tools{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:96%;display:flex;gap:5px;flex-wrap:wrap;justify-content:center;pointer-events:none!important}.room24-tools button,.room24-tools span{pointer-events:auto;background:#fffaf3f5;border:2px solid #d7b4dd;box-shadow:0 2px 0 #c2a1d2;border-radius:13px;min-height:38px;font-size:13px;padding:5px 9px}.room24-tools span{pointer-events:none;display:flex;align-items:center;font-weight:900;color:#92629f;background:#f4e2f3}.room24-ghost{position:fixed;z-index:16000;pointer-events:none;width:120px;height:120px;object-fit:contain;transform:translate(-50%,-65%);filter:drop-shadow(0 7px 6px #69466b55)}.room24-ghost[hidden]{display:none}.room24-finish{height:76px;min-width:96px;flex-direction:column;white-space:normal}.room24-finish .ico{font-size:27px}@media(max-width:650px){#tray .room24-piece{width:90px;height:80px;min-height:80px}#tray .room24-piece img{width:80px;height:53px}.room24-tools button,.room24-tools span{font-size:11px;min-height:34px;padding:4px 6px}}';
document.head.append(css);
const ghost=document.createElement('img');ghost.className='room24-ghost';ghost.alt='';ghost.hidden=true;document.body.append(ghost);
function decorTile(key){
 let d=defs.get(key),b=tile(d.name,key,()=>makeObject(key));b.classList.add('bb-style-piece','room24-piece');let o={key,w:d.width,layer:0};
 if(wallItem(o))b.classList.add('room24-wall');else if(tabletop(o))b.classList.add('room24-table');
 let start=null,mode='',skip=false;
 function clear(){start=null;mode='';ghost.hidden=true}
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.7&&Math.abs(dy)<28?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=BAY_EMBED[key]||'assets/'+ASSET_MANIFEST[key].file;ghost.hidden=false}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;let drag=mode==='drag';clear();if(drag&&E.scene===R){let rect=world.getBoundingClientRect(),p=E.coords(e);if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H)makeObject(key,p);e.preventDefault()}});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b
}
let filter='All';
const groups=['All','Wall art','Tabletop','Lighting','Plants','Soft furnishings','Furniture'];
function groupOf(a){let o={key:a.key,w:a.width,layer:0},n=a.name.toLowerCase();if(wallItem(o))return 'Wall art';if(a.category==='Lights')return 'Lighting';if(/plant|monstera|vase|hibiscus/.test(n))return 'Plants';if(a.category==='Rugs'||softItem(o))return 'Soft furnishings';if(['Furniture','Storage','Kitchen'].includes(a.category))return 'Furniture';return 'Tabletop'}
function toggleView(){R.snapshot();let r=state();r.depthView=r.depthView===false;bgCache.clear();save();R.refresh()}
function setFinish(v){R.snapshot();state().wallFinish=v;bgCache.clear();save();R.refresh()}
function setSide(col){R.snapshot();state().sideColor=col;bgCache.clear();save();R.refresh()}
function roomFinishUI(){let dock=[button('Rooms',()=>go('housemap'),{icon:'⌂'}),button('Decor',()=>{R.category='NewDecor';filter='All';R.refresh()},{icon:'✦'}),button('Furniture',()=>{R.category=recommendedRoom[R.room];R.refresh()},{icon:'▤'}),button('Paint',()=>{R.category='Paint';R.refresh()},{icon:'◉'}),button('Finishes',()=>R.refresh(),{active:true,icon:'◇'})];
 let t=finishes.map((v,i)=>{let b=button(v,()=>setFinish(v),{type:'pill',icon:['◇','▥','▦','✦','◡','✿'][i],active:(state().wallFinish||'Original')===v});b.classList.add('room24-finish');return b});
 let lbl=document.createElement('span');lbl.className='traylabel';lbl.textContent='Side walls';t.push(lbl,...['#d8b2e8','#f2c5d7','#e8d2b7','#c1d7bd','#b8d8e6','#f8e8c5'].map(col=>{let b=button('',()=>setSide(col),{type:'swatch',aria:'Side wall colour '+col,active:state().sideColor===col});b.style.background=col;return b}),button('Original colours',()=>setSide(null),{icon:'↶'}),button(perspective()?'Flat room':'Dollhouse view',toggleView,{icon:'▣'}));
 controls('My Cosy Home · Finishes',dock,t)
}
const refresh0=R.refresh.bind(R);
R.refresh=function(...args){
 if(this.category==='Finishes')roomFinishUI();else {
 refresh0(...args);
 if(this.category==='NewDecor'&&D.approvedCount){
  let available=D.approvedItems.filter(a=>filter==='All'||groupOf(a)===filter||(filter==='Lighting'&&a.category==='Lights'));
  $('tray').replaceChildren(...available.map(a=>decorTile(a.key)));
  $('bb-sub').replaceChildren(...groups.map(n=>{let b=button(n,()=>{filter=n;R.refresh()},{active:filter===n});b.classList.add('room-filter');return b}));
 }else if(!['Paint','Dress','Pets','People','Rooms'].includes(this.category)){
  // Retain the theme presets and the original categories, but give furniture a consistent drag/tap editor.
  for(let b of [...$('tray').children]){let n=b.getAttribute('aria-label'),d=[...defs.values()].find(v=>v.name===n&&ASSET_MANIFEST[v.key]);if(d&&!['People','Pets'].includes(d.cat))b.replaceWith(decorTile(d.key))}
 }
 const dock=$('dock');if(!Array.from(dock.children).some(b=>b.getAttribute('aria-label')==='Finishes'))dock.append(button('Finishes',()=>{R.category='Finishes';R.refresh()},{icon:'◇'}));
 }
 // Touch-first room: no surface, rotation, size or duplicate toolbar over the artwork.
 $('overlay').querySelectorAll('.bb-tools,.room24-tools').forEach(el=>el.remove());
};
const originalOpen=D.openApproved;D.openApproved=function(){filter='All';return originalOpen()};
const originalPlace=D.place;D.place=function(key,p=null){let result=originalPlace(key,p);let o=R.selectedObj;if(o&&p){placeAt(o,{x:p.x,y:p.y+(wallItem(o)?objectHeight(o)*.4:0)});syncAll();save();R.refresh()}return result};
const enter0=R.enter.bind(R);R.enter=function(){filter='All';enter0();syncAll()};
window.BobaBay.room24={geometry,quad,makeObject,fitWall,fitFloor,findSupport,attach,syncAll,perspective,placeAt,isWall:wallItem,isFurniture:furniture,nearestWall,version:'Room 24'};
if(E.scene===R)R.refresh();
})();



/* COSY 24 — quiet, self-directed play, integrated with the Room 24 spatial studio. */
(function(){
'use strict';
if(window.__bbCosy24)return;window.__bbCosy24=true;
const css=document.createElement('style');
css.textContent='.bb-cosy-map{position:absolute;right:12px;bottom:12px;min-height:44px;background:#fff8f4ef;border:2px solid #d5a0dd;border-radius:20px;padding:10px 14px;font-weight:900;box-shadow:0 3px 0 #bf91d1}@media(max-width:650px){.bb-cosy-map{font-size:12px;padding:7px 10px}}';
document.head.append(css);
/* Quiet space: sensory play with no goal, score, countdown, or demand. */
const quietSpace={mode:'Ripples',ink:'#bda3d8',marks:[],strokes:[],line:null,pet:'capy_baby',
 enter(){this.refresh()},exit(){this.line=null},
 refresh(){let d=['Ripples','Drawing','Stars','Rest'].map((k,i)=>button(k,()=>{this.mode=k;this.line=null;this.refresh()},{icon:['≈','✎','✦','☾'][i],active:this.mode===k})),t=[];
 if(this.mode==='Drawing'||this.mode==='Stars'){for(let col of ['#bda3d8','#efaecb','#a4d7d8','#f0cf8e','#9ec9b3','#fff2dc']){let b=button('',()=>{this.ink=col;this.refresh()},{type:'swatch',aria:'Colour '+col,active:this.ink===col});b.style.background=col;t.push(b)}}
 if(this.mode==='Rest')t=['capy_baby','capy','axo_pink','axo_lilac','cat','bunny'].filter(k=>defs.has(k)).map(k=>tile(defs.get(k).name,k,()=>{this.pet=k;this.refresh()}));
 t.push(button('Clear',()=>{this.marks=[];this.strokes=[];this.line=null},{icon:'↶'}));controls('Quiet space',d,t)
 },
 add(p){if(p.x<65||p.x>W-65||p.y<65||p.y>H-65)return;if(this.mode==='Drawing'){this.line={color:this.ink,points:[p]};this.strokes.push(this.line);if(this.strokes.length>120)this.strokes.shift()}else{this.marks.push({x:p.x,y:p.y,t:E.time,color:this.ink,mode:this.mode});if(this.marks.length>80)this.marks.shift()}},
 pointerStart(p){this.add(p)},pointerMove(p,a){if(!a.moved)return;if(this.mode==='Drawing'&&this.line){if(this.line.points.length<700)this.line.points.push(p)}else if(this.mode==='Ripples'){let q=this.marks[this.marks.length-1];if(!q||Math.hypot(q.x-p.x,q.y-p.y)>70)this.add(p)}},
 pointerEnd(){this.line=null},pointerCancel(){this.line=null},tap(){this.line=null},
 update(){if(!E.quiet)this.marks=this.marks.filter(q=>q.mode==='Stars'||E.time-q.t<2800)},
 draw(c){E.cover('world_cloud');c.fillStyle='#fff6f2a8';c.fillRect(0,0,W,H);let g=c.createRadialGradient(W/2,H/2,40,W/2,H/2,780);g.addColorStop(0,'#fff8eeed');g.addColorStop(.68,'#e9d9f4ec');g.addColorStop(1,'#c9c6e3b0');rounded(c,145,100,W-290,H-200,90,g,'#fff7ee',5);
 if(this.mode==='Ripples'){oval(c,W/2,H/2,620,300,grad(c,0,180,0,650,['#d6edf0','#aadbdc','#c9c8ef']),'#fff9ef',8);for(let i=0;i<14;i++){let x=360+(i*173)%920,y=260+(i*97)%390;oval(c,x,y,7+i%4,5+i%3,'#fff9ec75')}}
 if(this.mode==='Rest'){oval(c,W/2,685,360,88,'#c7afd6','#fdf1ec',6);oval(c,W/2,650,335,74,'#ead3ee','#c39bcf',5);E.sprite(this.pet,W/2,650,330);for(let i=0;i<4;i++)sparkle(c,470+i*245,310+(i%2)*65,13,'#fff4b7')}
 if(this.mode==='Drawing'){c.save();c.lineCap='round';c.lineJoin='round';for(let l of this.strokes){if(!l.points.length)continue;c.strokeStyle=l.color;c.fillStyle=l.color;c.lineWidth=14;if(l.points.length===1)oval(c,l.points[0].x,l.points[0].y,7,7,l.color);else{c.beginPath();l.points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke()}}c.restore()}
 for(let q of this.marks){if(q.mode!==this.mode)continue;let p=E.quiet?.35:clamp((E.time-q.t)/2600,0,1);c.save();
 if(q.mode==='Ripples'){c.globalAlpha=E.quiet?.48:1-p;for(let i=0;i<3;i++)oval(c,q.x,q.y,20+p*130+i*24,(20+p*130+i*24)*.65,null,'#fff9ef',3)}
 if(q.mode==='Stars'){sparkle(c,q.x,q.y,24,q.color);sparkle(c,q.x,q.y,10,'#fff7d6')}
 if(q.mode==='Rest'){c.globalAlpha=E.quiet?.7:1-p;txt(c,'♥',q.x,q.y-p*80,38,'#d8a1c5')}
 c.restore()}
 }
};
E.register('quietspace',quietSpace);

const prevMapEnter=E.scenes.get('map').enter;
E.scenes.get('map').enter=function(){prevMapEnter.call(this);let b=button('Quiet space',()=>go('quietspace'),{icon:'☁'});b.classList.add('bb-cosy-map');$('overlay').append(b)};
const cloudRefresh0=cloud.refresh.bind(cloud);cloud.refresh=function(){cloudRefresh0();if(this.mode==='Islands')$('tray').append(tile('Quiet space',null,()=>go('quietspace'),'☁'))};
const roomRefresh=house.refresh.bind(house);
house.refresh=function(...args){roomRefresh(...args);let dock=$('dock');dock.append(button('Quiet space',()=>go('quietspace'),{icon:'☁'}))};
// Pretend orders are optional; free play is the default and does not judge ingredients.
cafe.freePlay=saveData.cafeFreePlay!==false;
const cafeRefresh0=cafe.refresh.bind(cafe);
cafe.refresh=function(){cafeRefresh0();const d=$('dock'),b=button('Orders',()=>{this.freePlay=!this.freePlay;saveData.cafeFreePlay=this.freePlay;save();this.refresh()},{icon:'▤',active:!this.freePlay,aria:'Customer orders'});b.title=this.freePlay?'Show customer orders':'Hide orders for free play';d.insertBefore(b,d.children[2]||null)};
window.BobaBay.cosy24={quietSpace,open:()=>go('quietspace')};
if(E.scene?.id==='map')E.scene.enter();
})();


/* BOBA 25: the approved blush-and-lavender dollhouse direction.
   Existing illustrated objects, room state and play scenes remain intact. */
(function(){
'use strict';
if(window.__bbPremium25)return;window.__bbPremium25=true;
const B=window.BobaBay,R=B.room24,D=B.decorStudio,app=$('app'),dock=$('dock'),tray=$('tray'),sub=$('bb-sub'),head=app.querySelector('.top'),stage=$('stage');
const colors=['#fff9f2','#f5e2e9','#d5b8dc'];
// Original transparent furniture illustrations with front, top and side shading.
function art(key,name,cat,width,w,h,body){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
 ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(key);addDef(key,name,cat,width)
}
art('premium25_daisy_table','Vanilla flower coffee table','Dining',320,520,330,
 '<defs><linearGradient id="top" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#fff8e9"/><stop offset=".65" stop-color="#f5d9b9"/><stop offset="1" stop-color="#efc3a3"/></linearGradient><linearGradient id="side" x1="0" x2="0" y2="1"><stop stop-color="#eac0a0"/><stop offset=".65" stop-color="#d7a583"/><stop offset="1" stop-color="#b98669"/></linearGradient><linearGradient id="leg" x1="0" x2="1"><stop stop-color="#bd8b6d"/><stop offset=".45" stop-color="#efd0ae"/><stop offset="1" stop-color="#cc9978"/></linearGradient></defs>'+
 '<g stroke-linejoin="round"><ellipse cx="262" cy="298" rx="197" ry="22" fill="#7d4f4820"/><g fill="url(#leg)" stroke="#b78b72" stroke-width="2.5"><rect x="125" y="181" width="43" height="98" rx="18"/><rect x="351" y="181" width="43" height="98" rx="18"/><rect x="222" y="217" width="46" height="88" rx="19"/></g>'+
 '<path d="M33 147Q13 109 64 87Q77 51 139 53Q177 18 228 44Q278 11 319 46Q379 25 410 68Q475 65 484 110Q520 132 487 172L487 201Q472 229 421 227Q393 259 340 247Q295 278 257 255Q207 274 174 245Q110 257 90 222Q32 224 33 186Z" fill="url(#side)" stroke="#b98a73" stroke-width="3"/>'+
 '<path d="M33 147Q13 109 64 87Q77 51 139 53Q177 18 228 44Q278 11 319 46Q379 25 410 68Q475 65 484 110Q520 132 487 172Q472 200 421 198Q393 229 340 217Q295 248 257 225Q207 244 174 215Q110 227 90 192Q32 194 33 147Z" fill="url(#top)" stroke="#c99b81" stroke-width="3"/>'+
 '<path d="M46 143Q30 113 75 96Q89 64 146 66Q181 37 229 57Q279 26 319 59Q371 42 403 79Q460 78 471 116Q489 130 478 144" fill="none" stroke="#fff9ee" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M95 197Q117 213 163 207M180 220Q212 237 248 225M267 231Q304 244 335 221M353 223Q386 230 414 202" fill="none" stroke="#f7ddc2" stroke-width="3" opacity=".75"/></g>');
art('premium25_boba_lamp','Honey boba lantern','Lights',145,300,420,
 '<defs><linearGradient id="cup" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#fff5c5"/><stop offset=".45" stop-color="#ffe19b"/><stop offset="1" stop-color="#e9a568"/></linearGradient><linearGradient id="rim" x1="0" x2="0" y2="1"><stop stop-color="#fff7d5"/><stop offset="1" stop-color="#e9b981"/></linearGradient><radialGradient id="light"><stop stop-color="#fff8c9" stop-opacity=".7"/><stop offset="1" stop-color="#fff0ac" stop-opacity="0"/></radialGradient></defs>'+
 '<ellipse cx="150" cy="384" rx="105" ry="16" fill="#93624924"/><path d="M79 126V83Q79 15 149 15T221 83V126" fill="none" stroke="#b18464" stroke-width="16" stroke-linecap="round"/><path d="M79 92Q79 22 150 22T220 92" fill="none" stroke="#ffdeb0" stroke-width="7" stroke-linecap="round"/>'+
 '<path d="M40 149L64 335Q70 373 110 379H190Q230 373 236 335L260 149Z" fill="url(#cup)" stroke="#b88764" stroke-width="4"/><path d="M61 170L81 329Q85 355 100 360" fill="none" stroke="#fff4ce" stroke-width="9" stroke-linecap="round" opacity=".8"/>'+
 '<ellipse cx="150" cy="168" rx="105" ry="23" fill="#edb780" opacity=".46"/><rect x="35" y="125" width="230" height="47" rx="24" fill="url(#rim)" stroke="#c2916c" stroke-width="3"/><ellipse cx="150" cy="133" rx="108" ry="20" fill="#fff4cd" stroke="#e6bd85" stroke-width="2"/>'+
 '<g fill="#9e6a4f"><circle cx="104" cy="315" r="17"/><circle cx="154" cy="336" r="17"/><circle cx="201" cy="311" r="16"/><circle cx="131" cy="279" r="14"/><circle cx="187" cy="273" r="15"/></g><g fill="#f3bd87"><circle cx="99" cy="309" r="5"/><circle cx="149" cy="330" r="5"/><circle cx="196" cy="305" r="5"/></g><g fill="#8a5c4f"><ellipse cx="114" cy="224" rx="6" ry="9"/><ellipse cx="184" cy="224" rx="6" ry="9"/></g><path d="M140 239Q150 249 160 239" fill="none" stroke="#8a5c4f" stroke-width="4" stroke-linecap="round"/><ellipse cx="101" cy="241" rx="12" ry="5" fill="#f4a7a1"/><ellipse cx="197" cy="241" rx="12" ry="5" fill="#f4a7a1"/>');
art('premium25_capy_bed','Sleepy capybara bed','Bedroom',410,620,555,
 '<defs><linearGradient id="fur" x1="0" x2=".45" y2="1"><stop stop-color="#edbe8d"/><stop offset=".55" stop-color="#d7a277"/><stop offset="1" stop-color="#b9825d"/></linearGradient><linearGradient id="cream" x1="0" x2=".3" y2="1"><stop stop-color="#fff9e9"/><stop offset="1" stop-color="#ebcfb2"/></linearGradient><linearGradient id="blanket" x1=".1" x2=".6" y2="1"><stop stop-color="#e9d3f3"/><stop offset=".6" stop-color="#c8a8df"/><stop offset="1" stop-color="#a787c6"/></linearGradient><linearGradient id="frame" x1="0" x2="0" y2="1"><stop stop-color="#e9bd9e"/><stop offset="1" stop-color="#c79174"/></linearGradient><pattern id="flowers" width="76" height="76" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><g fill="#fff0d9" opacity=".88"><ellipse cx="36" cy="22" rx="6" ry="13"/><ellipse cx="48" cy="34" rx="13" ry="6"/><ellipse cx="36" cy="46" rx="6" ry="13"/><ellipse cx="24" cy="34" rx="13" ry="6"/><circle cx="36" cy="34" r="8" fill="#f2ca9f"/></g></pattern><clipPath id="cover"><path d="M116 276Q140 244 220 247L468 254Q522 262 531 301L586 419Q594 460 562 475L168 493Q124 495 109 462L75 356Q59 312 116 276Z"/></clipPath></defs>'+
 '<ellipse cx="330" cy="530" rx="258" ry="20" fill="#69495b23"/><rect x="126" y="460" width="33" height="72" rx="13" fill="#bd8c70"/><rect x="533" y="453" width="35" height="72" rx="13" fill="#bd8c70"/><path d="M98 393L113 480Q119 510 160 513L556 490Q584 486 588 451L584 417Z" fill="url(#frame)" stroke="#b88b73" stroke-width="4"/>'+
 '<g stroke="#ac785d" stroke-width="3.5"><ellipse cx="181" cy="89" rx="45" ry="45" fill="#b98262"/><ellipse cx="399" cy="82" rx="45" ry="44" fill="#b98262"/><ellipse cx="181" cy="89" rx="24" ry="26" fill="#e1ad85"/><ellipse cx="399" cy="82" rx="24" ry="25" fill="#e1ad85"/><path d="M98 261L103 161Q109 60 279 54Q452 47 476 142L480 264Z" fill="url(#fur)"/></g>'+
 '<path d="M121 166Q122 92 202 82" fill="none" stroke="#f5d1a5" stroke-width="7" stroke-linecap="round" opacity=".78"/><g fill="none" stroke="#8f604b" stroke-width="6" stroke-linecap="round"><path d="M219 143Q233 155 247 143"/><path d="M339 142Q353 154 367 142"/><path d="M287 160V177Q278 187 269 179M287 177Q298 188 308 179"/></g><ellipse cx="287" cy="157" rx="10" ry="7" fill="#98674e"/><ellipse cx="196" cy="165" rx="17" ry="8" fill="#eaa59a" opacity=".8"/><ellipse cx="389" cy="166" rx="17" ry="8" fill="#eaa59a" opacity=".8"/>'+
 '<path d="M119 239L469 241L579 411Q601 450 558 465L161 479Q123 475 111 445L70 338Q63 278 119 239Z" fill="url(#cream)" stroke="#c5a28d" stroke-width="4"/>'+
 '<g stroke="#bfa0c5" stroke-width="3"><path d="M147 205Q136 180 161 173L270 169Q294 168 301 194L315 253Q313 278 282 280L170 282Q144 279 144 251Z" fill="#f5e2f4"/><path d="M315 196Q313 175 340 172L440 175Q461 177 469 198L485 254Q487 272 461 277L348 279Q320 275 316 254Z" fill="#fff1da"/></g><path d="M166 186Q195 197 282 185" fill="none" stroke="#fff7f2" stroke-width="4"/>'+
 '<g transform="translate(204 210)"><rect x="0" y="0" width="53" height="52" rx="14" fill="#f5cbab" stroke="#bc957d" stroke-width="2"/><path d="M30 0L36-17" stroke="#aa8bba" stroke-width="6" stroke-linecap="round"/><circle cx="15" cy="40" r="5" fill="#a7745b"/><circle cx="29" cy="43" r="5" fill="#a7745b"/><circle cx="40" cy="36" r="5" fill="#a7745b"/><circle cx="17" cy="19" r="3" fill="#93614d"/><circle cx="37" cy="19" r="3" fill="#93614d"/><path d="M24 25Q27 29 31 25" stroke="#93614d" stroke-width="2" fill="none"/></g>'+
 '<path d="M116 276Q140 244 220 247L468 254Q522 262 531 301L586 419Q594 460 562 475L168 493Q124 495 109 462L75 356Q59 312 116 276Z" fill="url(#blanket)" stroke="#a58abd" stroke-width="4"/><rect x="55" y="235" width="555" height="272" fill="url(#flowers)" clip-path="url(#cover)"/><path d="M100 305Q190 277 497 286L512 308Q215 304 89 331Z" fill="#fff0dc" stroke="#d4bbad" stroke-width="3"/><path d="M113 356Q146 374 166 438Q174 466 184 478M532 337Q548 368 562 417" fill="none" stroke="#f7e5f5" stroke-width="6" stroke-linecap="round" opacity=".6"/>');
const newKeys=['premium25_capy_bed','premium25_daisy_table','premium25_boba_lamp'];
// A separate room means a first visit cannot overwrite any of Lola's existing houses.
roomDefs.suite='Boba suite';recommendedRoom.suite='Bedroom';
for(let suffix of ['','_thumb','_wall','_floor']){
 let src='room6_bedroom'+suffix,key='room6_suite'+suffix;
 if(ASSET_MANIFEST[src]){ASSET_MANIFEST[key]={...ASSET_MANIFEST[src]};BAY_EMBED[key]=BAY_EMBED[src]}
 let classic='classic_'+src;if(ASSET_MANIFEST[classic]){ASSET_MANIFEST['classic_'+key]={...ASSET_MANIFEST[classic]};BAY_EMBED['classic_'+key]=BAY_EMBED[classic]}
}
const collection=['catalog_0_2','premium25_capy_bed','catalog_3_3','catalog_4_10','premium25_daisy_table','approved_decor_3_16','premium25_boba_lamp','approved_decor_1_09','capy','catalog_1_4','catalog_0_1','catalog_3_4','approved_decor_1_05','approved_decor_1_08','approved_decor_1_07','approved_decor_2_06','approved_decor_2_05','approved_decor_1_20','approved_decor_1_11','approved_decor_2_18','approved_decor_3_09','approved_decor_3_14','approved_decor_1_06','approved_decor_3_22','approved_decor_3_25','approved_decor_3_19'].filter(k=>defs.has(k)&&ASSET_MANIFEST[k]);
function suiteSet(){
 if(house.list().length)return false;
 const room=house.roomState(),list=house.list();room.premiumSeeded=true;house.snapshot();room.sideColor='#d5b0cf';room.depthView=true;room.night=false;
 function floor(key,x,y,w,face='front'){if(!defs.has(key))return null;let o={id:objUid(),key,w,x,y,layer:0,flip:false,angle:0,facing:face,manualFacing:true};R.fitFloor(o,x,y,false);o.facing=face;list.push(o);return o}
 function wall(key,x,y,w,side){if(!defs.has(key))return null;let o={id:objUid(),key,w,x,y,layer:-2,angle:0,flip:false};R.fitWall(o,side,x,y);list.push(o);return o}
 function top(key,parent,ratio,u,w){if(!parent||!defs.has(key))return;let o={id:objUid(),key,w,x:parent.x,y:parent.y,layer:0,angle:0,flip:false};let g=R.geometry(parent),yy=parent.y-objectHeight(parent)*ratio,px=parent.x+u*parent.w*g.sx;list.push(o);R.attach(o,{parent,q:{y:yy,span:parent.w}},{x:px,y:yy})}
 floor('approved_decor_1_05',835,928,650);
 const vanity=floor('catalog_3_3',239,833,305,'left');
 const shelf=floor('catalog_4_10',471,728,264);
 const sofa=floor('catalog_0_2',825,789,436);
 const bed=floor('premium25_capy_bed',1360,820,430,'right');
 const side=floor('catalog_3_4',1103,775,175);
 const table=floor('premium25_daisy_table',824,910,345);
 floor('approved_decor_3_16',1322,926,225);
 floor('approved_decor_1_09',105,926,150);
 floor('premium25_boba_lamp',1550,915,135);
 floor('capy',566,925,168);
 wall('approved_decor_2_06',133,365,161,'left');
 wall('approved_decor_1_08',121,185,147,'left');
 wall('approved_decor_2_05',1540,380,185,'right');
 wall('approved_decor_1_07',1535,220,182,'right');
 wall('approved_decor_1_20',830,263,540,'back');
 top('approved_decor_2_03',vanity,.35,-.23,72);
 top('approved_decor_3_19',shelf,.48,.14,86);
 top('approved_decor_1_11',side,.67,.02,105);
 top('approved_decor_2_18',table,.70,-.18,105);
 top('approved_decor_3_09',table,.70,.18,80);
 top('approved_decor_3_14',bed,.36,.12,132);
 R.syncAll();house.selected=null;save();house.refresh();return true
}
const style=document.createElement('style');
style.textContent=
':root{--bb-rose:#b3789d;--bb-cream:#fff9f2;--bb-lilac:#d8b6e1;--bb-ink:#86556d}'+
'#app.bb-premium-house{background:linear-gradient(155deg,#f1e0ed,#faece4 65%,#ead8ed);padding:5px max(8px,env(safe-area-inset-right)) 7px max(8px,env(safe-area-inset-left));gap:5px;max-width:1800px}'+
'#app.bb-premium-house .top{height:64px;flex:0 0 64px;gap:7px;align-items:center;padding:2px 3px;background:linear-gradient(90deg,#f4dce8,#e8cfe5);border-radius:21px;box-shadow:inset 0 1px 0 #fff8f6}'+
'#app.bb-premium-house #home{display:flex;align-items:center;gap:3px;padding:4px 8px;min-width:103px;flex-shrink:0;background:#fff4ed;border:1px solid #f2d6d5;border-radius:20px;box-shadow:0 2px 4px #9e65851d;color:#945872}'+
'#app.bb-premium-house #home .bb-logo-icon{width:35px;height:43px;display:block;flex-shrink:0}#app.bb-premium-house #home .bb-logo-word{font-size:16px;font-weight:1000;line-height:.91;text-align:left;letter-spacing:-.6px}'+
'#app.bb-premium-house #location{display:none}#app.bb-premium-house #boba-build-version{display:none}'+
'#app.bb-premium-house .top .topbtn:not(#home){border:1px solid #edd6da;background:#fff7ef;border-radius:50%;min-width:43px;width:43px;height:43px;min-height:43px;padding:0;color:#a16a87;box-shadow:0 2px 5px #895b7720;font-size:20px;flex-shrink:0}'+
'#app.bb-premium-house #dock{flex:1 1 auto;min-width:0;min-height:0;max-height:60px;display:flex;gap:6px;justify-content:flex-start;padding:5px 2px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}'+
'#app.bb-premium-house #dock .pill{min-height:45px;min-width:81px;flex-shrink:0;background:#fff6ed;border:1px solid #efd9d7;border-radius:25px;color:#8d586f;padding:7px 12px;font-size:14px;font-weight:850;box-shadow:0 2px 4px #8d59751e;gap:5px}'+
'#app.bb-premium-house #dock .pill .ico{font-size:20px}#app.bb-premium-house #dock .pill img{width:27px;height:27px}#app.bb-premium-house #dock .pill[aria-pressed=true]{background:linear-gradient(135deg,#dba9cd,#c897d0)!important;border-color:#fff8f3!important;color:#fffdf8;box-shadow:0 2px 5px #9b699536,inset 0 1px 0 #f8e8f8}'+
'#app.bb-premium-house #stage{border:1px solid #e1c1d9;border-radius:20px;background:#e5c8dc;box-shadow:inset 0 2px 7px #a6749430;overflow:hidden}'+
'#app.bb-premium-house #bb-sub{padding:2px 3px;gap:6px;min-height:0}#app.bb-premium-house #bb-sub .pill{min-height:39px;padding:5px 12px;font-size:12px;border:1px solid #edcfd9;border-radius:20px;background:#fff9f1;color:#9a657f;box-shadow:none}#app.bb-premium-house #bb-sub .pill[aria-pressed=true]{background:#e6cae6!important;border-color:#c89acb!important;color:#87516e}'+
'#bb-premium-carousel{display:flex;align-items:center;gap:4px;min-height:100px;flex-shrink:0;background:linear-gradient(180deg,#fff6ec,#f8e7e5);border:1px solid #fffaf5;border-radius:25px;padding:6px 5px;box-shadow:0 2px 8px #a36e8920}'+
'#bb-premium-carousel #tray{flex:1 1 auto;min-width:0;min-height:94px;max-height:115px;gap:8px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;background:transparent;padding:3px 1px;border:0}'+
'#bb-premium-carousel .bb-carousel-arrow{width:38px;min-width:38px;height:47px;min-height:47px;padding:0;border-radius:20px;background:#f6e2e7;border:1px solid #ebc9d5;color:#b37994;font-size:28px;line-height:1;box-shadow:none}'+
'#app.bb-premium-house #tray .tile{width:112px;height:95px;min-height:95px;padding:4px 5px;background:linear-gradient(#fffaf3,#f7e9e7);border:1px solid #edced8;border-radius:20px;box-shadow:0 2px 4px #9d638416}'+
'#app.bb-premium-house #tray .tile img{width:101px;height:72px;object-fit:contain;filter:drop-shadow(0 3px 2px #976b7f18)}#app.bb-premium-house #tray .tile span{font-size:10px;line-height:1.05;color:#895b73;max-width:104px;white-space:normal;max-height:22px}'+
'#app.bb-premium-house #tray .tile.bb-item-selected{outline:2px solid #b78ac9;outline-offset:-2px;background:#f2e1f5!important}'+
'#app.bb-premium-house .bb-tools{left:10px;top:10px;gap:5px}#app.bb-premium-house .bb-tools .tool{min-width:43px;min-height:43px;width:43px;height:43px;border-radius:15px;border:1px solid #f4e0e4;background:#fff8eeec;box-shadow:0 2px 5px #895b7727;color:#a67696;font-size:19px}'+
'#app.bb-premium-house .room24-tools button,#app.bb-premium-house .room24-tools span{min-height:38px;border:1px solid #ecd7e3;border-radius:21px;background:#fff6eff0;color:#966380;box-shadow:0 2px 5px #83597525;font-size:12px}'+
'#app.bb-premium-house #bb-premium-carousel[hidden],#app.bb-premium-house.bb-hide-tray #bb-premium-carousel{display:none!important}'+
'.bb-suite-entry{position:absolute;right:15px;top:13px;min-height:45px;padding:10px 15px;background:#fff5edea;color:#a46788;border:1px solid #eac8d9;border-radius:23px;box-shadow:0 3px 8px #9a688b26;font-size:15px;font-weight:900}'+
'.bb-premium-ghost{position:fixed;z-index:18000;pointer-events:none;width:130px;height:130px;object-fit:contain;transform:translate(-50%,-63%);filter:drop-shadow(0 6px 7px #80587466)}.bb-premium-ghost[hidden]{display:none}'+
'@media(max-width:850px){#app.bb-premium-house .top{height:53px;flex-basis:53px;gap:4px}#app.bb-premium-house #dock .pill{font-size:12px;min-width:68px;padding:5px 9px;min-height:40px}#app.bb-premium-house #home{min-width:83px;padding:3px 5px}#app.bb-premium-house #home .bb-logo-word{font-size:13px}#app.bb-premium-house #home .bb-logo-icon{width:28px;height:36px}#app.bb-premium-house .top .topbtn:not(#home){min-width:38px;width:38px;height:38px;min-height:38px;font-size:17px}#app.bb-premium-house #tray .tile{width:88px;height:77px;min-height:77px}#app.bb-premium-house #tray .tile img{width:78px;height:55px}#bb-premium-carousel{min-height:85px}#bb-premium-carousel #tray{min-height:78px}#bb-premium-carousel .bb-carousel-arrow{min-width:30px;width:30px;font-size:23px}}';
document.head.append(style);
const logo='<svg class="bb-logo-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 62" aria-hidden="true"><path d="M29 12L34 2Q37-1 40 3L36 14" fill="#d797a9" stroke="#a76e80" stroke-width="2"/><path d="M7 21L12 50Q13 57 21 58H32Q39 57 40 50L45 21" fill="#f4d3ad" stroke="#a76e80" stroke-width="2.5"/><rect x="5" y="12" width="42" height="13" rx="6" fill="#fff4e6" stroke="#a76e80" stroke-width="2.5"/><g fill="#ac765e"><circle cx="19" cy="47" r="4"/><circle cx="29" cy="51" r="4"/><circle cx="36" cy="43" r="4"/><circle cx="26" cy="39" r="3"/></g><g fill="#85576b"><circle cx="19" cy="31" r="2"/><circle cx="34" cy="31" r="2"/></g><path d="M24 34Q27 38 30 34" stroke="#85576b" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg><span class="bb-logo-word">Lola’s<br>Boba Bay</span>';
const home=$('home'),originalHome=home.innerHTML;
const dockMark=document.createComment('dock location'),trayMark=document.createComment('tray location');
dock.before(dockMark);tray.before(trayMark);
const carousel=document.createElement('div');carousel.id='bb-premium-carousel';carousel.hidden=true;
function arrow(dir){let b=button('',()=>tray.scrollBy({left:dir*Math.max(180,tray.clientWidth*.72),behavior:E.quiet?'auto':'smooth'}),{aria:dir<0?'Previous items':'More items',type:'tool'});b.className='bb-carousel-arrow';b.textContent=dir<0?'‹':'›';return b}
carousel.append(arrow(-1),arrow(1));const nextArrow=carousel.lastElementChild;
function chrome(){
 let inside=E.scene===house;
 if(inside&&!app.classList.contains('bb-premium-house')){app.classList.add('bb-premium-house');head.insertBefore(dock,$('location'));trayMark.after(carousel);carousel.insertBefore(tray,nextArrow);home.innerHTML=logo;home.setAttribute('aria-label','World map')}
 else if(!inside&&app.classList.contains('bb-premium-house')){app.classList.remove('bb-premium-house');dockMark.after(dock);trayMark.after(tray);carousel.remove();home.innerHTML=originalHome}
 if(inside)carousel.hidden=tray.children.length===0;
}
const originalGo=E.go.bind(E);E.go=function(id){let v=originalGo(id);chrome();this.resize();return v};
function openSuite(){openRoom('suite')}
function music(){cloud.mode='Music';go('cloud');if(cloud.mode!=='Music')cloud.switch('Music')}
function choose(category){house.category=category;house.refresh()}
function nav(label,icon,fn,active=false,aria=label){return button(label,fn,{icon,active,aria})}
const ghost=document.createElement('img');ghost.className='bb-premium-ghost';ghost.hidden=true;ghost.alt='';document.body.append(ghost);
function premiumTile(key){
 let d=defs.get(key),b=tile(d.name,key,()=>R.makeObject(key));b.classList.add('bb-premium-item');b.dataset.key=key;b.style.touchAction='none';
 let start=null,mode='',skip=false;
 function clear(){start=null;mode='';ghost.hidden=true}
 b.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:tray.scrollLeft};skip=false;mode='';try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<27?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=BAY_EMBED[key];ghost.hidden=false}}if(mode==='scroll')tray.scrollLeft=start.scroll-dx;else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let drag=mode==='drag';clear();if(!drag||E.scene!==house)return;let r=E.canvas.getBoundingClientRect(),p=E.coords(e);if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H)R.makeObject(key,p);e.preventDefault()});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b
}
const refresh0=house.refresh.bind(house);
house.refresh=function(...args){
 let wanted=this.category,special=wanted==='Premium25',scroll=dock.scrollLeft;
 if(special)this.category='NewDecor';
 refresh0(...args);
 this.category=wanted;
 if(special){tray.replaceChildren(...collection.map(premiumTile));sub?.replaceChildren(nav('Suite collection','♡',()=>choose('Premium25'),true),nav('All furniture','▤',()=>choose('Furniture')),nav('Decor','✿',()=>choose('NewDecor')),nav('Lights','✧',()=>choose('Lights')))}
 const c=this.category,old=[...dock.children],aria=b=>b.getAttribute('aria-label'),get=n=>old.find(b=>aria(b)===n),extra=[];
 // Preserve all existing options; the main six are consistently first.
 const decor=nav('Decor','✧',()=>choose('NewDecor'),c==='NewDecor');
 const furniture=nav('Furniture','▤',()=>choose(this.room==='suite'?'Premium25':recommendedRoom[this.room]||'Furniture'),special||['Bedroom','Furniture','Kitchen','Dining','Bathroom','Storage','Lagoon'].includes(c));
 const lights=nav('Lights','☀',()=>choose('Lights'),c==='Lights');
 const rooms=nav('Rooms','⌂',()=>go('housemap'));
 const quiet=nav('Quiet space','☁',()=>go('quietspace'));
 const tune=nav('Music','♪',music);
 for(let n of ['Decor Studio','Styles','Paint','Finishes','Pets','People','Friends','Dress up','Dress']){let b=get(n);if(b&&!extra.includes(b))extra.push(b)}
 if(!extra.some(b=>aria(b)==='Finishes'))extra.push(nav('Finishes','◇',()=>choose('Finishes'),c==='Finishes'));
 extra.push(nav('Suite','♡',openSuite,this.room==='suite','Boba suite'));
 if(!this.list().length&&this.room!=='garden')extra.push(nav('Rose room','✿',()=>suiteSet(),false,'Try furnished room'));
 dock.replaceChildren(rooms,decor,furniture,lights,quiet,tune,...extra);
 const o=this.selectedObj;
 for(let b of tray.querySelectorAll('.tile')){let name=aria(b);b.classList.toggle('bb-item-selected',!!o&&(b.dataset.key===o.key||name===defs.get(o.key)?.name))}
 chrome();dock.scrollLeft=scroll;
};
const enter0=house.enter.bind(house);
house.enter=function(){enter0();if(this.room==='suite'){const r=this.roomState();if(!r.premiumSeeded&&!this.list().length)suiteSet();else if(!r.premiumSeeded){r.premiumSeeded=true;save()}this.category='Premium25';this.refresh()}};
const hm=E.scenes.get('housemap'),hmEnter=hm.enter.bind(hm);
hm.enter=function(){hmEnter();let b=nav('Boba suite','♡',openSuite);b.classList.add('bb-suite-entry');$('overlay').append(b)};
const paint0=house.paint.bind(house);
house.paint=function(c){paint0(c);if(this.room!=='suite')return;c.save();let light=c.createRadialGradient(825,360,35,825,550,870);light.addColorStop(0,'#fff1cd13');light.addColorStop(.66,'#eac4a809');light.addColorStop(1,'#9a648319');c.fillStyle=light;c.fillRect(0,0,W,H);c.restore()};
// Four real resize handles in addition to the existing two-finger pinch.
const draw0=house.draw.bind(house);
house.draw=function(c){draw0(c);let o=this.selectedObj;if(!o||isPerson(o)||isPet(o))return;let q=R.quad(R.geometry(o));if(!q||q.length!==4)return;
 c.save();c.beginPath();q.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.strokeStyle='#ba94cf';c.lineWidth=5;c.shadowColor='#fff6f5';c.shadowBlur=8;c.stroke();c.shadowBlur=0;
 for(let [i,p] of q.entries()){oval(c,p.x,p.y,11,11,'#fff8f1','#b88ac9',3);let resize=null;
 E.hit('premium25-resize-'+i,p.x-25,p.y-25,50,50,()=>{},{
  start:pt=>{resize={w:o.w,d:Math.max(20,Math.hypot(pt.x-o.x,pt.y-o.y)),recorded:false}},
  move:(pt,a)=>{if(!resize||!a.moved)return;if(!resize.recorded){house.snapshot();resize.recorded=true}o.w=clamp(resize.w*Math.max(20,Math.hypot(pt.x-o.x,pt.y-o.y))/resize.d,38,650);if(['left','right','back'].includes(o.surface))R.fitWall(o,o.surface,o.x,o.y);R.syncAll()},
  end:()=>{if(resize?.recorded){save();house.refresh()}resize=null},
  cancel:()=>{if(resize?.recorded)save();resize=null}
 })
 }c.restore()
};
B.premium25={version:'Boba 25',openSuite,applyPreset:suiteSet,collection,newKeys};
if(E.scene===house)house.refresh();
})();


/* TOUCH 26 — direct hand gestures, including a continuous pinch/drag transition. */
(function(){
'use strict';
if(window.__bbTouch26)return;window.__bbTouch26=true;
const B=window.BobaBay,R=B.room24,C=$('world'),app=$('app');
const prev={down:E.down.bind(E),move:E.move.bind(E),up:E.up.bind(E),cancel:E.cancel.bind(E),pinch:B.play23.pinchActive};
const fingers=new Map(),finished=new Set();let g=null;
const item=o=>o&&!isPerson(o)&&!isPet(o),mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const stop=e=>e.preventDefault?.(),finite=p=>Number.isFinite(p.x)&&Number.isFinite(p.y);
const cap=id=>{try{C.setPointerCapture(id)}catch{}},release=id=>{try{if(C.hasPointerCapture(id))C.releasePointerCapture(id)}catch{}};
const byId=id=>house.list().find(o=>o.id===id);
const isHandle=id=>typeof id==='string'&&id.startsWith('premium25-resize-');
const css=document.createElement('style');css.textContent='#world{touch-action:none!important;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}#app.bb-direct-moving #overlay .bb-tools,#app.bb-direct-moving #overlay .room24-tools{opacity:0;pointer-events:none!important}#app.bb-direct-moving #overlay .bb-tools *,#app.bb-direct-moving #overlay .room24-tools *{pointer-events:none!important}';document.head.append(css);
function pick(p){
 const h=E.pick(p);
 if(h&&String(h.id).startsWith('home48-slot-'))return null;
 if(h&&isHandle(h.id))return{o:house.selectedObj,resize:true};
 if(h){let o=byId(h.id);if(o)return{o,resize:false}}
 let pad=clamp(10*C.width/Math.max(1,C.getBoundingClientRect().width)/Math.max(.01,E.scale),14,35);
 for(let i=E.hits.length-1;i>=0;i--){let a=E.hits[i],o=byId(a.id);if(item(o)&&p.x>=a.x-pad&&p.x<=a.x+a.w+pad&&p.y>=a.y-pad&&p.y<=a.y+a.h+pad)return{o,resize:false}}
 return null
}
function base(){let o=g.o;g.base={x:o.x,y:o.y,w:o.w,facing:o.facing||'front',angle:o.angle||0,manualFacing:o.manualFacing,parentId:o.parentId,surface:o.surface}}
function one(p,mode='drag'){base();g.mode=mode;g.p0={...p};if(mode==='resize'){let q=R.quad(R.geometry(g.o));g.center=mid(q[0],q[2]);g.d0=Math.max(18,dist(p,g.center))}}
function two(){base();let [a,b]=[...fingers.values()];g.mode='two';g.center=mid(a,b);g.d0=Math.max(12,dist(a,b));g.a0=angle(a,b)}
function record(){if(!g.changed){house.snapshot();g.changed=true}app.classList.add('bb-direct-moving')}
function size(o,w){o.w=clamp(w,38,650);if(R.isWall(o))R.fitWall(o,o.surface||R.nearestWall(o.x),o.x,o.y);else if(!o.parentId&&o.surface!=='shelf')R.fitFloor(o,o.x,o.y,false);R.syncAll()}
function place(o,x,y,auto=true){R.placeAt(o,{x,y},auto);R.syncAll()}
function end(refresh=true){
 if(!g)return;const changed=g.changed,ids=[...fingers.keys()];g=null;fingers.clear();house.drag=null;app.classList.remove('bb-direct-moving');
 if(changed){R.syncAll();save()}
 for(let id of ids){finished.add(id);release(id)}
 if(finished.size>64)finished.clear();
 if(refresh&&E.scene===house)house.refresh(false)
}
function basket(e){let b=document.querySelector('#bb-home41-actions [aria-label="Put selected item away"]')||$('bb-direct-basket');if(!b||b.hidden||!g.changed)return false;let r=b.getBoundingClientRect();return r.width>0&&r.height>0&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
E.down=function(e){
 finished.delete(e.pointerId);
 if(E.scene!==house||house.category==='Paint'){prev.down(e);return}
 if(e.pointerType==='mouse'&&e.button!=null&&e.button!==0)return;
 let p=this.coords(e);if(!finite(p))return;
 if(g){stop(e);if(e.pointerType!=='mouse'&&fingers.size<2&&!fingers.has(e.pointerId)){fingers.set(e.pointerId,p);cap(e.pointerId);if(fingers.size===2)two()}return}
 if(this.pointer){prev.down(e);return}
 const hit=pick(p);if(!item(hit?.o)){prev.down(e);return}
 g={o:hit.o,changed:false};fingers.set(e.pointerId,p);cap(e.pointerId);house.selected=g.o.id;house.motion.delete(g.o.id);house.poses.delete(g.o.id);one(p,hit.resize?'resize':'drag');stop(e)
};
E.move=function(e){
 if(!g||!fingers.has(e.pointerId)){if(!g)prev.move(e);return}
 let p=this.coords(e);if(!finite(p))return;stop(e);fingers.set(e.pointerId,p);let o=g.o,b=g.base;
 if(g.mode==='two'&&fingers.size===2){
  let [a,c]=[...fingers.values()],m=mid(a,c),d=Math.max(12,dist(a,c)),da=angle(a,c)-g.a0,t=Math.atan2(Math.sin(da),Math.cos(da)),dx=m.x-g.center.x,dy=m.y-g.center.y;
  if(!g.changed&&Math.abs(d-g.d0)<5&&Math.hypot(dx,dy)<5&&Math.abs(t)<.08)return;
  record();o.w=clamp(b.w*d/g.d0,38,650);
  if(R.isFurniture(o)&&R.perspective()){let order=['left','front','right'],i=Math.max(0,order.indexOf(b.facing));o.facing=Math.abs(t)>.36?order[(i+(t>0?1:2))%3]:b.facing;if(Math.abs(t)>.36)o.manualFacing=true;else if(b.manualFacing)o.manualFacing=true;else delete o.manualFacing}else if(!R.isWall(o)){o.angle=b.angle+t}
  if((b.parentId||b.surface==='shelf')&&Math.hypot(dx,dy)<18){R.syncAll()}
  else place(o,b.x+dx,b.y+dy,false)
 }else{
  let dx=p.x-g.p0.x,dy=p.y-g.p0.y;if(!g.changed&&Math.hypot(dx,dy)<5)return;record();
  if(g.mode==='resize')size(o,b.w*Math.max(12,dist(p,g.center))/g.d0);
  else place(o,b.x+dx,b.y+dy,true)
 }
};
E.up=function(e){
 if(!g||!fingers.has(e.pointerId)){if(finished.delete(e.pointerId)){stop(e);return}if(!g)prev.up(e);return}
 stop(e);let id=e.pointerId,remove=fingers.size===1&&basket(e);
 fingers.delete(id);finished.add(id);
 if(remove){if(B.home41)B.home41.remove(g.o,true,false);else{let list=house.list(),i=list.indexOf(g.o);if(i>=0)list.splice(i,1);house.selected=null;R.syncAll()}}
 if(fingers.size){one([...fingers.values()][0],'drag');release(id);return}
 end();release(id)
};
E.cancel=function(){if(g)end(false);prev.cancel()};
// The original runtime cancels on lost capture. An ordinary finger lift must
// not cancel the other finger, so intercept only captures owned by this editor.
C.addEventListener('lostpointercapture',e=>{if(finished.delete(e.pointerId)){e.stopImmediatePropagation();return}if(g&&fingers.has(e.pointerId)){e.stopImmediatePropagation();fingers.delete(e.pointerId);if(fingers.size)one([...fingers.values()][0]);else end()}},true);
B.play23.pinchActive=()=>!!(g?.mode==='two'&&fingers.size===2)||prev.pinch();
B.touch26={active:()=>!!g,mode:()=>g?.mode||null,version:'Touch 26'};
})();


/* BOBA 27 — Lola's title, visible icing, living café and tactile nursery. */
(function(){
'use strict';
if(window.__bbBoba27)return;window.__bbBoba27=true;
const B=window.BobaBay,N=B.nursery,radio=B.play23.radio;
document.title='Lola’s Boba Bay';
if(defs.has('ruby'))defs.get('ruby').name='Lola';
const map=E.scenes.get('map'),mapEnter=map.enter.bind(map),mapDraw=map.draw.bind(map);
map.enter=function(){mapEnter();$('location').textContent='Lola’s Boba Bay'};
map.draw=function(c){mapDraw(c);let w=E.W;rounded(c,450,49,452,91,27,'#fff5ed',null);txt(c,'Lola’s Boba Bay',676,94,47,'#61277d')};
if(E.scene===map)map.enter();
// Icing stays independent of baking, and covers cookies as well as cakes, donuts and cupcakes.
const pastry0=pastry;
pastry=function(c,x,y,d,scale=1){
 const iced=!!d.iced,view=iced?{...d,baked:true,toppings:[]}:d;
 pastry0(c,x,y,view,scale);
 if(!iced)return;
 c.save();c.translate(x,y);c.scale(scale,scale);
 if(d.kind==='Cookie'){
  oval(c,0,-41,68,35,grad(c,-65,-75,130,75,['#fff2e7',d.icing,d.icing]),'#b78b9c',2.8);
  oval(c,-19,-56,23,7,'#ffffff54');oval(c,20,-24,18,5,'#ffffff28')
 }
 if(d.kind==='Cake'){rounded(c,-76,-94,152,70,12,grad(c,-76,-94,152,80,[d.icing,d.icing,'#efd5d0']),'#b987a5',2.4);oval(c,0,-94,76,22,grad(c,0,-116,0,44,['#fff0ed',d.icing]),'#b987a5',2.5);for(let j=0;j<5;j++)oval(c,-58+j*29,-78,11,13,d.icing)}
 const toppings=d.toppings||[];for(let j=0;j<toppings.length*5;j++){let a=j*2.399,rr=d.kind==='Donut'?47:13+(j*11%42),yy=d.kind==='Cupcake'?-84:d.kind==='Cake'?-98:d.kind==='Cookie'?-43:-60;c.save();c.translate(Math.cos(a)*rr,yy+Math.sin(a)*rr*.46);c.rotate(a);rounded(c,-3,-6,6,12,2,toppings[j%toppings.length],'#946b8a44',1);c.restore()}
 c.restore()
};
// Drag an icing/sprinkle tile onto the pastry or tap it. The same callback is used in both cases.
const cfRefresh=cafe.refresh.bind(cafe);
cafe.refresh=function(){cfRefresh();if(this.mode!=='snack'||!['Frosting','Sprinkles'].includes(this.tab))return;
 for(let b of $('tray').querySelectorAll('.tile')){let down=null,drag=false,suppress=false,ghost=null;const clean=()=>{ghost?.remove();ghost=null;down=null};b.style.touchAction='none';
 b.addEventListener('pointerdown',e=>{if(e.button!==0)return;down={id:e.pointerId,x:e.clientX,y:e.clientY};drag=false;suppress=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!down||down.id!==e.pointerId)return;if(!drag&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>12){drag=true;ghost=document.createElement('div');ghost.style.cssText='position:fixed;pointer-events:none;z-index:19000;width:55px;height:55px;border-radius:50%;border:3px solid #fff5ed;box-shadow:0 3px 9px #77557744;background:'+b.style.background;document.body.append(ghost)}if(ghost){e.preventDefault();ghost.style.left=e.clientX-27+'px';ghost.style.top=e.clientY-27+'px'}});
 b.addEventListener('pointerup',e=>{if(!down||down.id!==e.pointerId)return;let was=drag;clean();if(was){suppress=true;let p=E.coords(e);if(p.x>700&&p.x<1190&&p.y>370&&p.y<680)b.onclick?.();e.preventDefault()}});
 b.addEventListener('pointercancel',clean);b.addEventListener('lostpointercapture',clean);b.addEventListener('click',e=>{if(suppress){suppress=false;e.stopImmediatePropagation();e.preventDefault()}},true)
 }
};
// Customers drink, finish, leave, and the next visitor appears without any timer for Lola.
if(!saveData.boba27OrdersInitialized){cafe.freePlay=false;saveData.cafeFreePlay=false;saveData.boba27OrdersInitialized=true;save()}
POSE_TRACKS.cafe_guest_sip={period:1.3,loop:true,frames:[poseKey([.6,-.6],[.5,-.5],[.03,-.03],[0,0],0,0,.02,false,false),poseKey([.8,-.8],[.6,-.6],[.03,-.03],[0,0],0,0,.08,false,false),poseKey([.6,-.6],[.5,-.5],[.03,-.03],[0,0],0,0,.02,false,false)]};
cafe.serviceAt=null;
cafe.remainingDrink=function(){return this.served?clamp(1-(E.time-(this.serviceAt??E.time))/4200,0,1):1};
cafe.guestDeparture=function(){return this.served&&!E.quiet?340*ease(clamp((E.time-(this.serviceAt??E.time)-4500)/900,0,1)):0};
cafe.drawGuestDrink=function(c,g,shift,gh){if(shift>280)return;let remain=this.remainingDrink(),human=hasRig(g[0]),x=1390+shift,y=human?705:690;let bob=E.quiet?0:Math.sin(E.time*.006)*5;let d={...this.drink,straw:this.drink.straw||'#dca3d5',pearls:remain>.12?this.drink.pearls:[],fruit:remain>.15?this.drink.fruit:[],ice:remain>.05?this.drink.ice:0};drawCup(c,x,y+bob,{...d,sealed:true},human?.29:.31,{remaining:remain});if(!E.quiet&&remain>0&&Math.sin(E.time*.005)>.65){oval(c,x-23,y-110,4,4,'#fff5e6');oval(c,x-12,y-125,3,3,'#fff5e6')}};
const prevCafeUpdate=cafe.update?.bind(cafe),prevCafeNext=cafe.next.bind(cafe),prevCafeEnter=cafe.enter.bind(cafe),prevCafeExit=cafe.exit.bind(cafe);
cafe.next=function(){this.serviceAt=null;return prevCafeNext()};
cafe.enter=function(){this.serviceAt=null;prevCafeEnter()};
cafe.exit=function(){this.serviceAt=null;prevCafeExit()};
cafe.update=function(dt){prevCafeUpdate?.(dt);if(!this.served){this.serviceAt=null;return}if(this.serviceAt===null)this.serviceAt=E.time;if(E.time-this.serviceAt>= (this.mode==='drink'?5500:3200)&&!this.busy){this.next()}};
// Nursery: independently layered cots, soft furniture, Lola, and babies.
const cots=[{x:255,y:718},{x:565,y:718},{x:875,y:718}],chair={x:1390,y:836},mat={x:580,y:858};
const linen=[['#c7a9e1','#f4e5fb','#a98ac4'],['#edb2cd','#fff0f2','#c58eab'],['#abd6c2','#edf8ec','#88b7a0'],['#eac58e','#fff0d8','#c69b70']];
const bottleKey='nursery27_bottle';
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="158" viewBox="0 0 100 158"><defs><linearGradient id="a"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#e7cbbb"/></linearGradient><linearGradient id="b"><stop stop-color="#f4d8ee"/><stop offset="1" stop-color="#b895cb"/></linearGradient></defs><path d="M35 33V22Q42 17 42 8Q50-2 58 8Q58 17 65 22V33Z" fill="#e8bb93" stroke="#b18b79" stroke-width="3"/><rect x="16" y="32" width="68" height="20" rx="8" fill="url(#b)" stroke="#b08ac1" stroke-width="3"/><rect x="20" y="50" width="60" height="103" rx="19" fill="url(#a)" stroke="#b79ba8" stroke-width="3"/><path d="M30 63V135" stroke="#fffaf6" stroke-width="6" stroke-linecap="round"/><path d="M61 68h10M61 83h10M61 98h10" stroke="#c7a2b6" stroke-width="2.5"/><path d="M50 130C22 113 40 101 50 113C60 101 78 113 50 130Z" fill="#e4a8cd"/></svg>';
ASSET_MANIFEST[bottleKey]={file:bottleKey+'.svg',size:[100,158]};BAY_EMBED[bottleKey]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(bottleKey);
function shape(c,d,fill,stroke,sw=3){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.lineJoin='round';c.lineCap='round';c.stroke(p)}}
function stroke(c,x,y,xx,yy,col,w=3){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function poly(c,p,fill){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill()}
function shadow(c,x,y,rx,ry){c.save();let g=c.createRadialGradient(x,y,0,x,y,rx);g.addColorStop(0,'#6e4b6038');g.addColorStop(1,'#6e4b6000');c.translate(x,y);c.scale(1,ry/rx);c.translate(-x,-y);oval(c,x,y,rx,rx,g);c.restore()}
function quilt(c,x,y,w,h,col,r=18){rounded(c,x,y,w,h,r,grad(c,x,y,w,h,[col[1],col[0]]),col[2],2.5);c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();for(let yy=y+15;yy<y+h;yy+=24)for(let xx=x+13;xx<x+w;xx+=27)oval(c,xx+(Math.floor((yy-y)/24)%2)*7,yy,2,2,'#fffaf0ab');c.restore()}
function room(c){E.cover('room6_bedroom');
 for(let side of [-1,1]){let outer=side<0?0:W,inner=side<0?180:W-180;poly(c,[[outer,85],[inner,158],[inner,677],[outer,804]],grad(c,outer,0,inner-outer,0,['#e9c8db','#d3acce']));poly(c,[[outer,500],[inner,490],[inner,677],[outer,804]],grad(c,outer,490,inner-outer,250,['#f9e9df','#e0bad1']));for(let i=1;i<4;i++){let xx=outer+(inner-outer)*i/4;stroke(c,xx,500-10*i/4,xx,800-125*i/4,'#ffffff55',3)}stroke(c,outer,501,inner,491,'#fff4e8',10);stroke(c,outer,800,inner,674,'#eac0ad',14)}
 shadow(c,mat.x,mat.y+8,400,82);oval(c,mat.x,mat.y,390,77,grad(c,200,790,760,140,['#e6bed9','#c8ace1','#f4d4e1']),'#b990c7',4);oval(c,mat.x,mat.y-4,360,58,'#fff2e6','#efd0de',4);for(let i=0;i<9;i++)oval(c,300+i*67,mat.y-17+i%2*28,7,4,'#e1c1e3');
 E.contain('catalog_4_10',1040,275,195,340);E.contain('approved_decor_1_08',1270,155,150,180);E.contain('approved_decor_1_07',1270,300,230,145);E.contain('approved_decor_3_19',1260,420,105,118);E.contain('approved_decor_1_06',80,788,130,80);E.contain('toy_train',160,852,134,68);
}
function cotBack(c,x,y,col){shadow(c,x,y+32,150,30);c.save();c.translate(x,y);
 for(let a of [-1,1]){rounded(c,a*105-10,-16,21,68,9,grad(c,a*105-10,0,21,0,['#c3947d','#edc3a3','#b78971']),'#b58a75',2.5);oval(c,a*105,52,17,7,'#bc947e')}
 shape(c,'M-141 -97 Q-145 -164 -85 -181 Q0 -203 85 -181 Q145 -164 141 -97 L129 -44 Q0 -10 -129 -44Z',grad(c,-145,-185,290,150,['#fff0db','#edc39f','#c89277']),'#b78a72',4);
 shape(c,'M-128 -105 Q-130 -153 -79 -166 Q0 -184 80 -166 Q130 -153 128 -105 L115 -61 Q0 -35 -115 -61Z','#f9e1c9','#d3a98c',2.5);
 for(let j=0;j<9;j++){let xx=-104+j*26;stroke(c,xx,-152+Math.abs(xx)*.14,xx,-72,'#b9897155',3);stroke(c,xx+3,-149+Math.abs(xx)*.14,xx+3,-74,'#fff1d9aa',3)}
 shape(c,'M-143 -94 Q-135 -125 -93 -133 H100 Q137 -127 143 -94 L130 -28 Q0 6 -130 -28Z',grad(c,-145,-135,290,100,[col[1],col[0],col[2]]),'#bd9bb7',3);oval(c,0,-78,125,39,col[1],col[2],2.3);quilt(c,-100,-106,200,60,col,24);c.restore()
}
function cotFront(c,x,y,col,cover){c.save();c.translate(x,y);if(cover)quilt(c,-116,-95,232,59,col,22);shape(c,'M-143 -61 Q-70 -23 0 -30 Q75 -25 143 -61 L135 -18 Q126 10 101 12 H-101 Q-130 10 -135 -18Z',grad(c,0,-63,0,75,['#fce6ce','#e8ba97','#c49174']),'#b68a73',3.5);shape(c,'M-139 -64 Q0 -10 139 -64 L137 -49 Q0 1 -137 -49Z','#fff0dc','#ceaa8d',2.3);for(let j=0;j<9;j++){let xx=-110+j*27.5;stroke(c,xx,-36-Math.abs(xx)*.13,xx,-6,'#c29176',3.2);stroke(c,xx+3,-34-Math.abs(xx)*.13,xx+3,-8,'#fff2dc',2)}oval(c,0,-12,10,7,'#f5d8aa','#bf9476',2);c.restore()}
function mobile(c,x,y,i,t){stroke(c,x,y-120,x,y-36,'#b896b5',3);oval(c,x,y-36,64,12,null,'#d8b49d',6);for(let j=0;j<4;j++){let dx=E.quiet?0:Math.sin(t*.0015+j+i)*10,xx=x-48+j*32+dx,yy=y+17+j%2*18;stroke(c,x-48+j*32,y-35,xx,yy-10,'#c8a8ce',2);if(j===2)oval(c,xx,yy,13,15,'#f7d8ae','#d9b188',2);else sparkle(c,xx,yy,14,['#f5c1d5','#e4c6f7','#ffebc4','#b9e2ce'][j])}}
function bottle(c,x,y,h,a=0,remaining=1){c.save();c.translate(x,y);c.rotate(a);let sc=h/158;c.scale(sc,sc);c.translate(-50,-79);rounded(c,20,50,60,103,19,'#fff9f0bb','#b79ba8',3);c.save();c.beginPath();c.roundRect(23,53,54,97,16);c.clip();let lev=91*clamp(remaining,0,1);c.fillStyle=grad(c,20,55,60,90,['#fffdf1','#e9d1b6']);if(Math.abs(a)>1.6){c.fillRect(22,53,56,lev)}else c.fillRect(22,147-lev,56,lev);c.restore();shape(c,'M35 33V22Q42 17 42 8Q50-2 58 8Q58 17 65 22V33Z','#e8bb93','#b18b79',3);rounded(c,16,32,68,20,8,'#e5c7ed','#b08ac1',3);stroke(c,30,64,30,135,'#fffdf5',5);for(let j=0;j<3;j++)stroke(c,62,69+j*15,71,69+j*15,'#bf9fb4',2);c.restore()}
/* NURSERY 38 — anchor the bottle teat to the baby's mouth, with the milk end raised. */
function restBaby(c,b,x,y,h,flip=false,keyOverride=null){let key=keyOverride|| (b.sleep?'pet_capy_baby_rest':'capy_baby');if(!E.ready(key)&&E.ready('capy_baby'))key='capy_baby';return E.sprite(key,x,y,h,{flip});}
const feedSprite='pet34_3_04_05';
function feedingBottlePose(bounds,height=108,flip=false){
 const angle=flip?2.03:-2.03,tipDistance=height*76/158;
 const mouth={x:bounds.x+bounds.w*(flip?.115:.885),y:bounds.y+bounds.h*.355};
 const dx=Math.sin(angle)*tipDistance,dy=-Math.cos(angle)*tipDistance;
 return {x:mouth.x-dx,y:mouth.y-dy,angle,height,mouth,tip:{x:mouth.x,y:mouth.y}};
}
N.feedingBottlePose=feedingBottlePose;

const oldEnter=N.enter.bind(N),oldExit=N.exit.bind(N);
function remember(){saveData.nursery27={babies:N.babies.map(b=>({sleep:!!b.sleep,blanket:b.blanket,place:b.place,slot:b.slot,matX:b.matX,matY:b.matY,covered:!!b.covered})),selected:N.selected,held:N.held,lola:{x:N.lola.x,y:N.lola.y,seated:N.lola.seated}};save()}
function armPoint(){let l=N.lola,h=l.seated?405:445;return{x:l.x+5,y:l.y-h*(l.seated?.28:.30)}}
function select(i){N.selected=clamp(i,0,N.babies.length-1);N.refresh()}
function setAt(i,place,slot){let b=N.babies[i];if(!b)return false;if(N.held===i)N.held=-1;b.place=place;b.covered=false;if(place==='cot')b.slot=slot??i;if(place==='mat'){b.matX=mat.x-170+i*145;b.matY=mat.y-5}return true}
N.pickup=function(i=this.selected){let b=this.babies[i];if(!b)return false;if(this.held>=0&&this.held!==i){let old=this.held,empty=cots.findIndex((_,j)=>!this.babies.some((q,k)=>k!==old&&q.place==='cot'&&q.slot===j));setAt(old,empty>=0?'cot':'mat',empty>=0?empty:old)}this.selected=i;this.held=i;b.place='held';b.covered=false;this.feedAt=null;this.rocking=false;remember();this.refresh();return true};
N.put=function(where='cot',slot=this.selected){if(this.held<0)return false;let i=this.held;if(where==='cot'){let j=clamp(slot,0,2),occupant=this.babies.findIndex((q,k)=>k!==i&&q.place==='cot'&&q.slot===j);if(occupant>=0){let empty=cots.findIndex((_,k)=>!this.babies.some(q=>q.place==='cot'&&q.slot===k));if(empty>=0)setAt(occupant,'cot',empty);else setAt(occupant,'mat')}setAt(i,'cot',j)}else setAt(i,'mat');this.feedAt=null;this.rocking=false;remember();this.refresh();return true};
N.moveLola=function(x,y,seated=false){this.lola.x=clamp(x,190,1510);this.lola.y=clamp(y,780,920);this.lola.seated=seated;remember()};
N.care=function(k){let b=this.baby;if(!b)return;if(k==='feed'||k==='rock'||k==='cuddle'){if(this.held!==this.selected)this.pickup(this.selected);b=this.baby;if(k==='feed'){b.sleep=false;this.feedAt=E.time;this.rocking=false}else{this.feedAt=null;this.rocking=true;if(k==='rock')this.moveLola(chair.x,chair.y,true)}}else if(k==='sleep'){b.sleep=true;b.covered=b.place==='cot';if(this.held===this.selected){this.feedAt=null;this.rocking=true}}else if(k==='wake'){b.sleep=false;b.covered=false}else if(k==='play'){if(this.held===this.selected)this.put('mat');else setAt(this.selected,'mat');b.sleep=false}else if(k==='blanket'){b.covered=!b.covered}remember();this.refresh()};
N.enter=function(){oldEnter();let old=saveData.nursery27;this.held=-1;this.lola={x:1110,y:880,seated:false};this.feedAt=null;this.rocking=false;this.drag=null;this.mobileStart=[null,null,null];this.babies.forEach((b,i)=>{b.place='cot';b.slot=i;b.covered=!!b.sleep;let p=old?.babies?.[i];if(p){b.sleep=!!p.sleep;b.blanket=clamp(Number(p.blanket)||0,0,3);b.place=['cot','mat','held'].includes(p.place)?p.place:'cot';b.slot=clamp(Number(p.slot)||0,0,2);b.matX=clamp(Number(p.matX)||mat.x-170+i*145,240,920);b.matY=clamp(Number(p.matY)||mat.y-5,810,900);b.covered=!!p.covered}});if(old){this.selected=clamp(Number(old.selected)||0,0,2);if(Number.isInteger(old.held)&&old.held>=0&&old.held<3){this.held=old.held;this.babies[this.held].place='held'}if(old.lola){this.lola.x=clamp(Number(old.lola.x)||1110,190,1510);this.lola.y=clamp(Number(old.lola.y)||880,780,920);this.lola.seated=!!old.lola.seated}}this.babies.forEach((b,i)=>{if(b.place==='held'&&this.held!==i)b.place='cot'});this.refresh()};
N.exit=function(){remember();this.drag=null;this.feedAt=null;oldExit()};
function tool(n,key,fn,icon){let b=tile(n,key,fn,icon);return b}
N.refresh=function(){
 let d=[button('Bottle',()=>this.care('feed'),{icon:'🍼'}),button('Cuddle',()=>this.care('cuddle'),{icon:'♡'}),button('Rock',()=>this.care('rock'),{icon:'☾'}),button('Nap',()=>this.care('sleep'),{icon:'✦'}),button('Play',()=>this.care('play'),{icon:'✿'}),button('Wake up',()=>this.care('wake'),{icon:'☀'}),button('Lullaby',()=>{radio.select(3);radio.play()},{icon:'♪'}),button('Pet spa',()=>{cloud.mode='Pet spa';cloud.pet='capy_baby';go('cloud')},{icon:'♡'})];
 let t=this.babies.map((b,i)=>{let q=tool(b.name,'capy_baby',()=>select(i));q.setAttribute('aria-pressed',String(this.selected===i));return q});
 t.push(tool(this.held===this.selected?'Put to bed':'Pick up','capy_baby',()=>this.held===this.selected?this.put('cot',this.selected):this.pickup()),tool('Bottle',bottleKey,()=>this.care('feed')),tool('Blanket','approved_decor_1_06',()=>this.care('blanket')));
 for(let i=0;i<4;i++){let b=button('',()=>{if(this.baby){this.baby.blanket=i;remember();this.refresh()}},{type:'swatch',aria:['Lavender blanket','Pink blanket','Mint blanket','Honey blanket'][i],active:this.baby?.blanket===i});b.style.background=linen[i][0];t.push(b)}
 controls('Lola’s Nursery',d,t);
 // Bottle from the inventory can also be dragged to the baby.
 let b=$('tray').querySelector('[aria-label="Bottle"]');if(b){let start=null,moved=false,suppress=false;b.style.touchAction='none';b.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY};moved=false;suppress=false;try{b.setPointerCapture(e.pointerId)}catch{}});b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>10){moved=true;let p=E.coords(e);this.drag={kind:'bottle',p}}});b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;start=null;if(moved){suppress=true;let p=E.coords(e);this.drag=null;this.feedDrop(p);e.preventDefault()}});b.addEventListener('pointercancel',()=>{start=null;this.drag=null});b.addEventListener('click',e=>{if(suppress){suppress=false;e.stopImmediatePropagation();e.preventDefault()}},true)}
};
N.feedDrop=function(p){let a=armPoint();if(Math.hypot(p.x-a.x,p.y-a.y)<220){this.care('feed');return true}for(let i=0;i<3;i++){let b=this.babies[i],q=cots[b.slot];if(b.place==='cot'&&q&&Math.hypot(p.x-q.x,p.y-q.y+95)<150){this.selected=i;this.care('feed');return true}}return false};
N.dropBaby=function(i,p){let a=armPoint();if(Math.abs(p.x-this.lola.x)<165&&p.y>this.lola.y-460&&p.y<this.lola.y+25){this.pickup(i);return true}if(Math.hypot(p.x-chair.x,p.y-chair.y+150)<180){this.pickup(i);this.care('rock');return true}let slot=cots.findIndex(q=>Math.abs(p.x-q.x)<150&&p.y>q.y-220&&p.y<q.y+50);if(slot>=0){if(this.held!==i)this.pickup(i);this.put('cot',slot);return true}if(p.x>180&&p.x<980&&p.y>785){if(this.held!==i)this.pickup(i);this.put('mat');let b=this.babies[i];b.matX=clamp(p.x,240,920);b.matY=clamp(p.y,810,900);remember();return true}return false};
POSE_TRACKS.nursery_hold={period:2.1,loop:true,frames:[poseKey([-.4,.4],[-1.0,1.0],[.03,-.03],[0,0],0,0,.025),poseKey([-.43,.43],[-1.05,1.05],[.03,-.03],[0,0],-1,.015,.035)]};
POSE_TRACKS.nursery_seated={period:2.4,loop:true,frames:[poseKey([-.4,.4],[-1,1],[-.62,.62],[-.65,.65],0,-.025,.025,true),poseKey([-.4,.4],[-1,1],[-.62,.62],[-.65,.65],0,.025,.035,true)]};
function babyHit(i,x,y,w,h){E.hit('nursery27-baby-'+i,x,y,w,h,()=>{select(i);if(N.held!==i)N.pickup(i)},{start:p=>{N.drag={kind:'baby',i,p};N.selected=i},move:(p,a)=>{if(a.moved&&N.drag)N.drag.p=p},end:(p,a)=>{let d=N.drag;N.drag=null;if(a.moved&&d)N.dropBaby(i,p)},cancel:()=>{N.drag=null}})}
N.draw=function(c){room(c);let time=E.time;
 E.contain('catalog_0_5',1243,515,310,332);
 E.contain('catalog_3_4',1080,591,145,155);bottle(c,1151,592,100);
 E.hit('nursery27-bottle',1100,529,105,124,()=>this.care('feed'),{start:p=>{this.drag={kind:'bottle',p}},move:(p,a)=>{if(a.moved&&this.drag)this.drag.p=p},end:(p,a)=>{this.drag=null;if(a.moved)this.feedDrop(p)},cancel:()=>{this.drag=null}});
 E.hit('nursery27-chair',1250,560,300,290,()=>{this.moveLola(chair.x,chair.y,true);if(this.held>=0)this.care('rock')});
 E.hit('nursery27-mat',190,796,780,122,()=>{if(this.held>=0)this.put('mat');else this.moveLola(1000,900)});
 for(let j=0;j<3;j++){let q=cots[j],i=this.babies.findIndex(b=>b.place==='cot'&&b.slot===j),b=this.babies[i],col=linen[b?.blanket??j];mobile(c,q.x,390,j,this.mobileStart[j]!==null?time:0);E.hit('nursery27-mobile-'+j,q.x-95,300,190,130,()=>{this.mobileStart[j]=time});cotBack(c,q.x,q.y,col);E.hit('nursery27-cot-'+j,q.x-145,q.y-190,290,240,()=>{if(this.held>=0)this.put('cot',j);else if(i>=0)this.pickup(i)});
 if(b&&!(this.drag?.kind==='baby'&&this.drag.i===i&&E.pointer?.moved)){b.x=q.x;b.y=q.y-45;restBaby(c,b,q.x,q.y-45,158,j===2);if(b.sleep){txt(c,'z z',q.x+79,q.y-204,26,'#a17fba')}babyHit(i,q.x-110,q.y-210,220,150)}
 cotFront(c,q.x,q.y,col,!!b?.covered);if(b)txt(c,b.name,q.x,q.y+42,23,'#8b627d')}
 for(let i=0;i<this.babies.length;i++){let b=this.babies[i];if(b.place!=='mat'||this.drag?.kind==='baby'&&this.drag.i===i&&E.pointer?.moved)continue;let x=b.matX??mat.x-170+i*145,y=b.matY??mat.y-5;b.x=x;b.y=y;shadow(c,x,y+3,86,16);restBaby(c,b,x,y,140);babyHit(i,x-80,y-145,160,150)}
 let l=this.lola,h=l.seated?405:445,look=rigLook('ruby'),held=this.held>=0?this.babies[this.held]:null,rock=held&&this.rocking&&!E.quiet?Math.sin(time*.0026)*6:0,a=armPoint();
 shadow(c,l.x,l.y+4,92,20);drawRig(E,'ruby',l.x+rock,l.y,h,look,{pose:l.seated?'nursery_seated':held?'nursery_hold':'idle',expression:'happy'});
 E.hit('nursery27-lola',l.x-135,l.y-h,270,h,()=>{if(this.held<0)this.pickup();else this.care('cuddle')},{start:p=>{this.drag={kind:'lola',p,dx:l.x-p.x,dy:l.y-p.y}},move:(p,v)=>{if(!v.moved||!this.drag)return;l.x=clamp(p.x+this.drag.dx,190,1510);l.y=clamp(p.y+this.drag.dy,780,920);l.seated=false},end:(p,v)=>{this.drag=null;if(v.moved){if(Math.hypot(p.x-chair.x,p.y-chair.y+130)<160)this.moveLola(chair.x,chair.y,true);remember()}},cancel:()=>{this.drag=null;remember()}});
 if(held&&!(this.drag?.kind==='baby'&&this.drag.i===this.held&&E.pointer?.moved)){
  let x=a.x+rock,y=a.y+22;held.x=x;held.y=y;let color=linen[held.blanket];oval(c,x,y-7,92,39,color[0],color[2],2.5);let babyBounds=restBaby(c,held,x,y-2,138,false,this.feedAt!==null&&E.ready(feedSprite)?feedSprite:null);if(held.covered)quilt(c,x-72,y-55,115,50,color,16);
  // Forearms are rendered over the baby, making the hold a visible embrace.
  let skin=RIG_SKINS.ruby[0],sleeve=(RIG_COLORS[look.color]||RIG_COLORS[0])[1];c.save();c.lineCap='round';stroke(c,x-77,y-28,x-44,y-5,'#765166',23);stroke(c,x+72,y-25,x+34,y-4,'#765166',23);stroke(c,x-77,y-28,x-44,y-5,sleeve,18);stroke(c,x+72,y-25,x+34,y-4,sleeve,18);oval(c,x-40,y-3,13,10,skin,'#b9836a',2);oval(c,x+31,y-3,13,10,skin,'#b9836a',2);c.restore();
  if(this.feedAt!==null){let p=clamp((time-this.feedAt)/4200,0,1),v=feedingBottlePose(babyBounds,108);bottle(c,v.x,v.y,v.height,v.angle,1-p);this.lastBottlePose=v;if(!E.quiet&&p<1)oval(c,v.mouth.x-3,v.mouth.y+5,3.5,2.6,'#fff1e8');if(p>=1)this.feedAt=null}else this.lastBottlePose=null
  babyHit(this.held,x-94,y-142,188,155)
 }
 if(this.drag?.kind==='baby'&&E.pointer?.moved){let b=this.babies[this.drag.i],p=this.drag.p;restBaby(c,b,p.x,p.y+65,145)}
 if(this.drag?.kind==='bottle'){let p=this.drag.p,a=armPoint(),near=this.held>=0&&Math.hypot(p.x-a.x,p.y-a.y)<245;bottle(c,p.x,p.y,108,near?-2.03:0)}
};
B.boba27={nursery:N,version:'Boba 27',openNursery:()=>go('nursery')};
})();


/* POTION SHOP 28 — illustrated magical shop, optional friend orders and tactile crafting. */
(function(){
'use strict';
if(window.__bbPotion28)return;window.__bbPotion28=true;
const B=window.BobaBay,M=B.magic,L=M.lab,S=cloud,canvas=$('world'),lookup=new Map(M.ingredients.map(i=>[i.id,i]));
const free={id:'free',name:'My own magic',subtitle:'',color:'#d7b5eb',key:'magic_recipe_free',need:[],effect:'glitter'},recipe=id=>M.recipes.find(r=>r.id===id)||free;
const friends=[['friend_curly','Daisy','friends'],['friend_blonde','Poppy','rainbow'],['capy','Mochi','spa'],['axo_pink','Bubbles','ocean'],['friend_pink','Bella','strawberry'],['friend_beanie','Kai','brave'],['friend_glasses','Mia','moonbeam'],['capy_baby','Pip','sleepy'],['friend_brown','Sunny','sunshine'],['friend_cap','Riley','garden'],['axo_lilac','Plum','calm'],['cat','Miso','blossom']];
let st=saveData.potionShop||{};
const shop={orders:st.orders!==false,guest:clamp(Number(st.guest)||0,0,friends.length-1),served:!!st.served,tab:'Ingredients',page:0,drag:null,fx:null,arrive:-99999,stirAt:-99999,pour:null,delivery:null};
const visitor=()=>friends[shop.guest],order=()=>recipe(visitor()[2]);
/* POTION STORE 32 — liquid, sparkle and bottle finishing are independent, persistent choices. */
const finishOptions={shape:[['round','Round bottle'],['heart','Heart bottle'],['star','Star bottle'],['moon','Moon bottle'],['gem','Crystal bottle']],seal:[['cork','Cork'],['gold','Gold cap'],['pink','Pink cap'],['lilac','Lilac cap'],['mint','Mint cap']],ribbon:[['none','No ribbon'],['pink','Pink bow'],['lilac','Lilac bow'],['mint','Mint bow'],['gold','Gold bow']],label:[['recipe','Recipe label'],['heart','Heart label'],['star','Star label'],['moon','Moon label'],['flower','Flower label'],['none','No label']]};
const initFinish={shape:'round',seal:'cork',ribbon:'none',label:'recipe',art:'auto'};
const designs44=(window.__bbMagic44Pack?.items||[]).filter(a=>a.category==='bottle'),designMap44=new Map(designs44.map(a=>[a.key,a]));
const recipeArt44={calm:1,friends:2,brave:3,sleepy:4,rainbow:12,spa:29,strawberry:10,moonbeam:4,ocean:23,blossom:19,sunshine:9,garden:14,free:16};
const artKey44=q=>{let a=q?.finish?.art;if(a==='auto')a='magic43_bottle_'+String(recipeArt44[q?.id]||16).padStart(2,'0');return designMap44.has(a)?a:null};
const draft={...initFinish,...(st.finish||{})};let shelf='All',finTab='shape',editIndex=-1,spinPhase=0,spoonPoint=null;
let zoom40=1,focus40='pot';const zoomed40=()=>zoom40>1.12;
const colors={pink:'#efabc9',lilac:'#c6a9e7',mint:'#b1d9c8',gold:'#f5d18b',cork:'#d8ad79',none:'#fff0de'};
const glitter=i=>/glitter|dust|sparkle|confetti/.test(i.id)||i.shape==='glitter';
const charm=i=>!glitter(i)&&(/charm|stars|hearts|pearls|crystal/.test(i.id)||i.supplied44&&['moon','heart','flower','pearl','crystal','butterfly','leaf'].includes(i.shape));
const shelfItems=()=>M.ingredients.filter(i=>shelf==='All'||shelf==='Ingredients'?i.supplied50:shelf==='Magic add-ons'?i.supplied44:shelf==='Glitter'?!i.supplied50&&glitter(i):shelf==='Charms'?!i.supplied50&&charm(i):false);
function saveFinish(){saveData.magicWorkshop.collection=L.collection.slice(-18);store()}
function setFinish(k,v){if(!finishOptions[k]?.some(q=>q[0]===v))return false;draft[k]=v;draft.art='custom';
 if(editIndex>=0&&L.collection[editIndex]&&!L.mix.length){L.collection[editIndex].finish={...initFinish,...L.collection[editIndex].finish,[k]:v,art:'custom'}}
 saveFinish();S.refresh();return true
}
function chooseDesign44(k){
 if(k!=='auto'&&k!=='custom'&&!designMap44.has(k))return false;
 draft.art=k;shop.tab='Bottle designs';setZoom40(Math.max(1.7,zoom40),'bottle');
 if(editIndex>=0&&!L.mix.length&&L.collection[editIndex])L.collection[editIndex].finish={...initFinish,...L.collection[editIndex].finish,art:k};
 saveFinish();S.refresh();return true
}
function openDesign44(i=-1){
 editIndex=i;if(i>=0&&L.collection[i])Object.assign(draft,initFinish,L.collection[i].finish||{});shop.tab='Bottle designs';setZoom40(Math.max(1.7,zoom40),'bottle');S.refresh()
}
function openFinish(i=-1){if(zoomed40())focus40='bottle';editIndex=i;if(i>=0&&L.collection[i])Object.assign(draft,initFinish,L.collection[i].finish||{});shop.tab='Finish';S.refresh()}
function bottleShape(k){
 return ({round:'M-24 -72H24V-42C64 -27 81 10 68 49Q56 78 0 78Q-56 78 -68 49C-81 10 -64 -27 -24 -42Z',
 heart:'M-23 -73H23V-44Q35 -38 44 -40C107 -45 95 21 53 50L0 84L-53 50C-95 21 -107 -45 -44 -40Q-35 -38 -23 -44Z',
 star:'M-22 -74H22V-46L36 -12L78 -5Q91 -1 79 12L49 36L53 73Q54 85 42 79L0 61L-42 79Q-54 85 -53 73L-49 36L-79 12Q-91 -1 -78 -5L-36 -12Z',
 moon:'M-22 -72H22V-42Q62 -28 64 5Q44 -5 27 -1Q-1 10 18 40Q33 59 68 37Q59 82 -5 79Q-76 78 -76 10Q-76 -27 -22 -42Z',
 gem:'M-22 -74H22V-45L65 -20L78 34L45 77H-45L-78 34L-65 -20L-22 -45Z'})[k]||'M-24 -72H24V-42C64 -27 81 10 68 49Q56 78 0 78Q-56 78 -68 49C-81 10 -64 -27 -24 -42Z'
}
function shade31(col,t){let n=parseInt((/^#[0-9a-f]{6}$/i.test(col)?col:'#dabee9').slice(1),16);let ar=[n>>16,(n>>8)&255,n&255];return '#'+ar.map(x=>Math.round(t>=0?x+(255-x)*t:x*(1+t)).toString(16).padStart(2,'0')).join('')}
function glyph(c,k,x,y,r,col){
 if(k==='star'||k==='glitter'||k==='confetti'){sparkle(c,x,y,r,col);return}
 if(k==='heart'){c.save();c.translate(x,y);c.scale(r/14,r/14);let a=new Path2D('M0 12C-23 -4 -15 -18 0 -7C15 -18 23 -4 0 12Z');c.fillStyle=col;c.fill(a);c.restore();return}
 if(k==='moon'||k==='sleep'){c.save();c.translate(x,y);c.scale(r/14,r/14);let a=new Path2D('M5 -15Q-19 -12 -12 9Q1 22 16 3Q-4 12 5 -15Z');c.fillStyle=col;c.fill(a);c.restore();return}
 if(k==='crystal'){c.save();c.translate(x,y);c.scale(r/15,r/15);let a=new Path2D('M0 -16L12 -6L9 12L0 17L-9 12L-12 -6Z');c.fillStyle=col;c.fill(a);c.strokeStyle='#fff9ed';c.lineWidth=1.3;c.stroke(a);c.restore();return}
 if(k==='flower'){for(let i=0;i<5;i++){let a=i*6.283/5;oval(c,x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.48,r*.48,col)}oval(c,x,y,r*.35,r*.35,'#ffe7a2');return}
 oval(c,x,y,r*.7,r*.65,col,'#fff8ed8c',1.4);oval(c,x-r*.18,y-r*.23,r*.19,r*.14,'#ffffffa0')
}
/* MAGIC 40 — jewel-like glass bottles, iridescent liquid and gentle animated magic. */
/* BOTTLES 41 — vivid glass and a larger, high-contrast display. */
const samples41={round:'#a16bd3',heart:'#e66caa',star:'#e9ad49',moon:'#7598dc',gem:'#57bdb7'};
function vivid41(col){
 let n=parseInt((/^#[0-9a-f]{6}$/i.test(col||'')?col:'#bd96e4').slice(1),16),a=[n>>16,(n>>8)&255,n&255],mid=(Math.max(...a)+Math.min(...a))/2;
 return '#'+a.map(v=>Math.round(clamp((mid+(v-mid)*1.65)*.91,25,246)).toString(16).padStart(2,'0')).join('')
}
function drawBottle(c,q,x,y,w,h){
 if(!q)return;
 let art44=artKey44(q);
 if(art44){
  let im=E.load(art44);if(im.complete&&im.naturalWidth){
   let scale=Math.min(w*.98/im.naturalWidth,h*.98/im.naturalHeight),iw=im.naturalWidth*scale,ih=im.naturalHeight*scale,left=x+(w-iw)/2,top=y+(h-ih)/2;
   c.save();c.drawImage(im,left,top,iw,ih);
   if(!q.empty){
    let mix=(q.ingredients||[]).map(k=>lookup.get(k)).filter(Boolean).filter(k=>k.supplied44||glitter(k)||charm(k));
    for(let i=0;i<Math.min(9,mix.length*2);i++){let item=mix[i%mix.length],xx=left+iw*(.35+(i*17%31)/100),yy=top+ih*(.61+(i*13%17)/100),sz=Math.max(1.4,Math.min(iw,ih)*(.019+i%3*.006));c.save();c.globalAlpha=.83;glyph(c,item.shape==='glitter'?'star':item.shape,xx,yy,sz,item.color);c.restore()}
    if(mix.length){let t=E.quiet?0:E.time*.001;for(let i=0;i<2;i++){c.globalAlpha=.7+.15*Math.sin(t+i);sparkle(c,left+iw*(i?.86:.14),top+ih*(i?.35:.66),Math.max(2,iw*.026),'#fff7c1')}}
   }
   c.restore();return
  }
 }
 let f={...initFinish,...(q.finish||{})},col=vivid41(q.color||samples41[f.shape]||'#bd96e4'),sc=Math.min(w/195,h/225),ingredients=q.ingredients||[],body=new Path2D(bottleShape(f.shape)),bits=ingredients.filter(k=>lookup.has(k));
 let t=E.quiet?0:E.time*.00065,metal='#d6ad71',darkMetal='#ac8058';
 c.save();c.translate(x+w/2,y+h*.54);c.scale(sc,sc);
 if(!q.empty){let g=c.createRadialGradient(0,18,18,0,18,107);g.addColorStop(0,shade31(col,.22)+'52');g.addColorStop(.65,shade31(col,.28)+'28');g.addColorStop(1,shade31(col,.5)+'00');oval(c,0,18,107,104,g)}
 oval(c,0,88,64,7,'#75527727');
 c.fillStyle=grad(c,-82,-76,164,142,['#fff9f7',shade31(col,.38),shade31(col,.24),shade31(col,-.25)]);c.fill(body);
 c.strokeStyle='#695079';c.lineWidth=4.7;c.stroke(body);
 c.save();c.clip(body);
 if(!q.empty){
  let fillY=-36;
  c.fillStyle=grad(c,-66,-27,126,108,[shade31(col,.34),col,shade31(col,-.13),shade31(col,-.23)]);c.fillRect(-103,fillY,206,116);
  let pearl=c.createRadialGradient(-24,-4,3,0,29,92);pearl.addColorStop(0,'#fff8d9a0');pearl.addColorStop(.35,'#fff9f348');pearl.addColorStop(.75,'#d2baf150');pearl.addColorStop(1,'#a784d800');c.fillStyle=pearl;c.fillRect(-100,-45,200,140);
  oval(c,0,fillY,84,10,shade31(col,.48),'#fff9f0b0',1.5);
  // Delicate ribbons of colour, below the glass surface.
  c.save();c.globalAlpha=.30;c.lineCap='round';for(let j=0;j<3;j++){c.beginPath();c.moveTo(-78,11+j*19);c.bezierCurveTo(-32,-13+j*19,19,52+j*12,78,13+j*21);c.strokeStyle=['#fff3bd','#e8d5ff','#d3f8ef'][j];c.lineWidth=2.5-j*.4;c.stroke()}c.restore();
  for(let i=0;i<25;i++){let xx=-57+(i*31%114),yy=fillY+8+(i*19%86);oval(c,xx,yy,1.1+i%3*.45,1.1+i%3*.45,i%2?'#fff9ecaa':'#f7dc9c99')}
  let decorations=bits.filter(k=>glitter(lookup.get(k))||charm(lookup.get(k))||/foam|bubble|pearl|jelly/.test(k));
  for(let i=0;i<Math.min(36,decorations.length*4);i++){let item=lookup.get(decorations[i%decorations.length]),xx=-52+(i*31%104),yy=fillY+12+(i*19%78)+Math.sin(t+i)*2.2;
   let color=item.id==='rainbow_glitter'?['#f49cc9','#ffe396','#b7dfc9','#a5d6f5','#d2b2f1'][i%5]:item.color;
   if(glitter(item)){c.save();c.shadowColor='#fff5e0';c.shadowBlur=3;glyph(c,'star',xx,yy,4+i%4,shade31(color,.2));c.restore()}
   else{glyph(c,item.shape,xx,yy,8+i%3*2,shade31(color,.14));oval(c,xx-1,yy-2,1.2,1.2,'#fff9eaaa')}
  }
 }else{c.fillStyle='#fffaf235';c.fillRect(-100,-100,200,200)}
 // Reflections stay inside the true bottle silhouette, including the crescent and star.
 c.fillStyle=grad(c,-82,0,164,0,['#fffdf3b0','#ffffff00','#ffffff00','#f6f1ff58','#a17eb020']);c.fillRect(-100,-98,200,195);
 c.beginPath();c.moveTo(-50,-38);c.quadraticCurveTo(-70,-5,-54,32);c.strokeStyle='#fffdf8ef';c.lineWidth=6.5;c.lineCap='round';c.stroke();
 c.beginPath();c.moveTo(50,8);c.quadraticCurveTo(65,37,43,59);c.strokeStyle='#fff7e986';c.lineWidth=2.5;c.stroke();
 if(f.shape==='gem'||f.shape==='star'){c.strokeStyle='#fff8e7a0';c.lineWidth=1.8;c.beginPath();c.moveTo(-65,-20);c.lineTo(-31,34);c.lineTo(-45,77);c.moveTo(65,-20);c.lineTo(31,34);c.lineTo(45,77);c.stroke()}
 c.restore();
 c.strokeStyle='#695079';c.lineWidth=3.6;c.stroke(body);
 if(f.label!=='none'){
  let label=new Path2D('M0 6Q18 5 21 21Q25 37 0 49Q-25 37 -21 21Q-18 5 0 6Z');
  c.fillStyle=grad(c,-20,6,40,43,['#fffaf1','#f7e1c7']);c.fill(label);c.strokeStyle=metal;c.lineWidth=1.8;c.stroke(label);
  let k=f.label==='recipe'?recipe(q.id).icon||'star':f.label;glyph(c,k,0,27,13,shade31(col,-.09));
  oval(c,-16,20,1.4,1.4,'#d9b67b');oval(c,16,20,1.4,1.4,'#d9b67b');
 }
 // Faceted, polished cap and a separate gold neck collar.
 let cap=colors[f.seal]||colors.cork;
 rounded(c,-30,-78,60,19,6,grad(c,-27,-77,54,0,['#a97d62','#fff0b7',metal,'#bb8d61']),'#b78d69',1.7);
 if(f.seal==='cork'){
  shape(c,'M-20 -96Q0 -102 20 -96L19 -76H-19Z',grad(c,-20,-96,40,20,['#f1cf9d','#d4a36f','#b98455']),darkMetal,1.6);
  for(let i=0;i<9;i++)oval(c,-15+i*4,-91+(i*7%12),.8,.6,'#8f663f65')
 }else{
  shape(c,'M-26 -78L-24 -91L-14 -105H14L24 -91L26 -78Z',grad(c,-25,-105,50,27,[shade31(cap,.66),cap,shade31(cap,-.18)]),darkMetal,1.9);
  shape(c,'M-14 -105H14L21 -92L0 -84L-21 -92Z',shade31(cap,.24),'#fff4de9b',1.2);
  shape(c,'M0 -84L14 -105L21 -92Z',shade31(cap,.5),null);
 }
 if(f.ribbon!=='none'){let k=colors[f.ribbon]||colors.pink;
  shape(c,'M-3 -55Q-40 -76 -43 -53Q-44 -34 -9 -48L-15 -20L-1 -30L3 -53M3 -55Q40 -76 43 -53Q44 -34 9 -48L15 -20L1 -30L-3 -53',grad(c,-45,-71,90,52,[shade31(k,.35),k,shade31(k,-.1)]),'#ad89ac',1.5);
  oval(c,0,-51,7,7,shade31(k,.32),'#ad89ac',1.5);
  c.save();c.translate(11,-48);c.strokeStyle=metal;c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(18,8,14,23);c.stroke();glyph(c,'star',14,26,8,'#ffdf91');c.restore();
 }
 if(!q.empty){c.save();c.globalAlpha=E.quiet?.7:.7+.15*Math.sin(t*2);sparkle(c,-73,-15,9,'#fff4ce');sparkle(c,67,43,7,'#fff8e8');c.restore()}
 c.restore()
}
const thumbs41=new Map();
function thumb41(q,stable=null){let a=artKey44(q);if(a&&!stable)return a;
 let sig=JSON.stringify([q.id,q.color,q.ingredients,q.finish,!!q.empty]),h=2166136261;
 for(let i=0;i<sig.length;i++)h=Math.imul(h^sig.charCodeAt(i),16777619);
 let key=stable||'p41_saved_'+(h>>>0).toString(36);
 if(thumbs41.get(key)===sig)return key;
 let cv=document.createElement('canvas');cv.width=240;cv.height=270;drawBottle(cv.getContext('2d'),q,3,3,234,262);
 ASSET_MANIFEST[key]={file:key+'.png',size:[240,270]};BAY_EMBED[key]=cv.toDataURL('image/png');E.images.delete(key);thumbs41.set(key,sig);
 return key
}
function sample41(k){return{id:'free',color:samples41[k],ingredients:['gold_glitter','star_charm'],finish:{shape:k,seal:'gold',label:'none',ribbon:'none'}}}
function pedestal41(c,x,y,w,h){rounded(c,x,y,w,h,23,grad(c,x,y,0,h,['#a58bbb','#8d70a9','#735887']),'#b7a0cc',3);oval(c,x+w/2,y+h-17,w*.39,13,'#e3c1e4','#f4d9a1',2);for(let i=0;i<4;i++)sparkle(c,x+w*(.12+(i*37%76)/100),y+h*(.12+(i*23%62)/100),5+i%3,'#fff1c6')}
const preview41={x:1090,y:413,w:207,h:285};
function finishArt(k,v){
 let id='p32_'+k+'_'+v,co=colors[v]||'#d3b4e6',body='';
 if(k==='shape'){let n=({round:1,heart:2,star:3,moon:4,gem:6})[v],a=designMap44.get('magic43_bottle_'+String(n).padStart(2,'0'));if(a){ASSET_MANIFEST[id]={file:id+'.webp',size:a.size};BAY_EMBED[id]=a.url;E.images.delete(id);return id}return thumb41(sample41(v),id)}
 else if(k==='seal')body='<rect x="-34" y="-24" width="68" height="48" rx="10" fill="'+co+'" stroke="#af8aa3" stroke-width="3"/><path d="M-24 -15Q0 -24 25 -15" fill="none" stroke="#fff5e9" stroke-width="6" stroke-linecap="round"/>';
 else if(k==='ribbon')body=v==='none'?'<path d="M-28 -28L28 28M28 -28L-28 28" stroke="#bc94b7" stroke-width="8" stroke-linecap="round"/>':'<path d="M-4 -6Q-55 -47 -55 -6Q-53 26 -4 5M4 -6Q55 -47 55 -6Q53 26 4 5" fill="'+co+'" stroke="#af8aa3" stroke-width="3"/><circle r="9" fill="#fff0e9" stroke="#af8aa3" stroke-width="3"/>';
 else{let mark=v==='heart'?'♥':v==='star'?'★':v==='moon'?'☾':v==='flower'?'✿':v==='none'?'×':'♡';body='<circle r="45" fill="#fff6e9" stroke="#d2b2cb" stroke-width="3"/><text x="0" y="18" font-family="sans-serif" font-size="54" text-anchor="middle" fill="#b589c1">'+mark+'</text>'}
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="190" height="220" viewBox="-95 -110 190 220">'+body+'</svg>';ASSET_MANIFEST[id]={file:id+'.svg',size:[190,220]};BAY_EMBED[id]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(id);return id
}
for(let [k,options] of Object.entries(finishOptions))for(let [v] of options)finishArt(k,v);

function store(){saveData.potionShop={orders:shop.orders,guest:shop.guest,served:shop.served,finish:{...draft}};save()}
function toggle(){shop.orders=!shop.orders;if(shop.orders&&!L.mix.length)M.chooseRecipe(order().id);store();S.refresh()}
function next(){setZoom40(1);editIndex=-1;shelf='All';shop.tab='Ingredients';shop.page=0;draft.art='auto';shop.guest=(shop.guest+1)%friends.length;shop.served=false;shop.arrive=E.time;shop.delivery=null;shop.fx=null;if(shop.orders)M.chooseRecipe(order().id);store();S.refresh()}
function select(id){M.chooseRecipe(id);shop.tab='Ingredients';shelf='All';shop.page=0;if(zoomed40())focus40='pot';S.refresh()}
function add(k,p){if(zoomed40())focus40='pot';editIndex=-1;let n=L.mix.length;M.addIngredient(k,p);if(L.mix.length!==n)shop.pour={id:k,at:E.time,p:p||{x:490,y:350}};return L.mix.length!==n}
function stir(){M.stir();if(L.mix.length)shop.stirAt=E.time}
function bottle(){if(!L.mix.length)return null;let col=potionColor();M.bottle();let q=M.selectedPotion();if(q){q.color=col;q.finish={...draft};editIndex=L.selected;if(zoomed40())focus40='bottle';saveFinish();shop.fx={id:q.id,at:E.time,x:1140,y:545,color:q.color};S.refresh()}return q}
function give(i){
 if(!shop.orders||shop.served)return false;if(i==null&&L.mix.length)bottle();
 let ix=i??L.selected,q=L.collection[ix];if(!q)return false;M.replay(ix);q.gifted=(Number(q.gifted)||0)+1;
 setZoom40(1);shop.served=true;shop.delivery={...q,at:E.time};shop.fx={id:q.id,at:E.time+550,x:1450,y:555,color:q.color};
 saveData.magicWorkshop.collection=L.collection.slice(-18);store();S.refresh();return true
}
function empty(){M.empty();editIndex=-1;shop.pour=null;S.refresh()}
const prior={refresh:S.refresh.bind(S),draw:S.draw.bind(S),enter:S.enter.bind(S),exit:S.exit.bind(S),switch:S.switch.bind(S),tap:S.tap.bind(S),start:S.pointerStart?.bind(S),move:S.pointerMove?.bind(S),end:S.pointerEnd?.bind(S),cancel:S.pointerCancel?.bind(S)};
const inPot=p=>zoomed40()&&focus40==='pot'?p.x>625&&p.x<1250&&p.y>270&&p.y<820:p.x>640&&p.x<1090&&p.y>355&&p.y<760,toFriend=p=>p.x>1250&&p.y>380;
const inBottle40=p=>zoomed40()&&focus40==='bottle'?p.x>625&&p.x<1250&&p.y>230&&p.y<820:p.x>1000&&p.x<1280&&p.y>380&&p.y<780;
const css=document.createElement('style');css.textContent='#app.bb-potion-shop #dock .pill{border-radius:23px;border:1px solid #d8b5dc;background:#fff8f0;color:#825a79}#app.bb-potion-shop #dock .pill[aria-pressed=true]{background:#e7c7eb!important}#app.bb-potion-shop #tray .tile{min-width:94px;height:86px;background:linear-gradient(#fffaf4,#f3e3f2);border:1px solid #e1bcde;border-radius:19px}#app.bb-potion-shop #tray .tile img{width:77px;height:60px}#app.bb-potion-shop #tray .tile span{font-size:11px;max-height:24px;white-space:normal}.p28-ghost{position:fixed;pointer-events:none;z-index:19000;transform:translate(-50%,-60%);width:90px;height:105px;object-fit:contain;filter:drop-shadow(0 5px 5px #78536a55)}';document.head.append(css);
function itemTile(n,k,fn,drop){
 let b=tile(n,k,fn);let start=null,ghost=null,skip=false;b.style.touchAction='none';
 const clear=()=>{start=null;ghost?.remove();ghost=null};
 b._magic51Cancel=()=>{skip=true;clear()};
 b.addEventListener('pointerdown',e=>{if(e.button!==0||B.magic51?.trayOwns(e.pointerId))return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft,mode:''};skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!start.mode&&Math.hypot(dx,dy)>10){start.mode=!drop||Math.abs(dx)>Math.abs(dy)*1.7&&Math.abs(dy)<27?'scroll':'drag';skip=true;if(start.mode==='drag'){ghost=document.createElement('img');ghost.className='p28-ghost';ghost.src=BAY_EMBED[k];document.body.append(ghost)}}if(start.mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(ghost){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;let drag=start.mode==='drag',p=E.coords(e),r=canvas.getBoundingClientRect();clear();if(drag&&drop&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){drop(p);e.preventDefault()}});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b
}
S.refresh=function(){
 if(this.mode!=='Potions'){$('app').classList.remove('bb-potion-shop');return prior.refresh()}
 $('app').classList.add('bb-potion-shop');let a=(n,i,f,on=false)=>button(n,f,{icon:i,active:on});
 let d=[a('Cloud Cove','☁',()=>this.switch('Islands')),button('Full view',()=>{B.magic51?.reset();setZoom40(1);this.refresh()},{icon:'⊖',aria:'Reset potion shop zoom'}),a('Orders','♡',toggle,shop.orders)];
 if(shop.orders)d.push(a(shop.served?'Next friend':'Give potion','♡',shop.served?next:()=>give()));
 let z=a(zoomed40()?'Back to shop':'Close-up','⊕',()=>{setZoom40(zoomed40()?1:1.9,shop.tab==='Finish'||shop.tab==='Bottles'?'bottle':'pot');S.refresh()},zoomed40());z.dataset.magic40zoom='1';d.push(z);
 d.push(...['Ingredients','Magic add-ons','Glitter','Charms','Bottle designs','Recipes','Finish','Bottles'].map((k,i)=>a(k,['✿','✦','✧','♡','♧','▤','♡','▣'][i],()=>{shop.tab=k;if(['Ingredients','Magic add-ons','Glitter','Charms'].includes(k)){shelf=k==='Ingredients'?'All':k;shop.page=0;if(zoomed40())focus40='pot'}if(k==='Finish')openFinish(!L.mix.length?L.selected:-1);else if(k==='Bottle designs')openDesign44(L.mix.length?-1:editIndex);else this.refresh()},shop.tab===k)),a('Stir','↻',stir),a('Bottle it','♧',bottle),a('Undo','↶',()=>M.undo()),a('New mix','＋',empty));
 let t=shop.tab==='Bottle designs'?[a('Automatic design','✦',()=>chooseDesign44('auto'),draft.art==='auto'),...designs44.map(d=>{let b=itemTile(d.name,d.key,()=>chooseDesign44(d.key),p=>{if(inBottle40(p))chooseDesign44(d.key)});b.dataset.magic44Design=d.key;if(draft.art===d.key)b.setAttribute('aria-pressed','true');return b}),a('Custom glass','♡',()=>{chooseDesign44('custom');openFinish(editIndex)})]:shop.tab==='Recipes'?[free,...M.recipes].map(r=>itemTile(r.name+(r.subtitle?' '+r.subtitle:''),r.key,()=>select(r.id))):shop.tab==='Bottles'?L.collection.map((q,i)=>itemTile(recipe(q.id).name,thumb41(q),()=>{M.replay(i);setZoom40(1.7,'bottle');openFinish(i)},p=>{if(toFriend(p))give(i)})):shop.tab==='Finish'?[...Object.keys(finishOptions).map(k=>a(({shape:'Shape',seal:'Cap',ribbon:'Bow',label:'Label'})[k],'',()=>{finTab=k;this.refresh()},finTab===k)),...finishOptions[finTab].map(([v,n])=>{let k='p32_'+finTab+'_'+v,b=itemTile(n,k,()=>setFinish(finTab,v),p=>{if(inBottle40(p))setFinish(finTab,v)});if(draft[finTab]===v)b.setAttribute('aria-pressed','true');return b})]:shelfItems().map(i=>{let b=itemTile(i.name,i.key,()=>add(i.id),p=>{if(inPot(p))add(i.id,p)});b.dataset.magic50Item=i.id;return b});
 controls('Magic Potions',d,t);
};
S.switch=function(k){if(k!=='Potions')setZoom40(1);if(k==='Potions'&&shop.orders&&!L.mix.length&&!shop.served)M.chooseRecipe(order().id);return prior.switch(k)};
S.enter=function(){prior.enter();if(this.mode==='Potions'){if(shop.orders&&!L.mix.length&&!shop.served)M.chooseRecipe(order().id);this.refresh()}};
S.exit=function(){setZoom40(1);shop.drag=null;shop.pour=null;shop.delivery=null;$('app').classList.remove('bb-potion-shop');store();prior.exit()};
S.tap=function(p){if(this.mode!=='Potions')prior.tap(p)};
S.pointerStart=function(p,h){if(this.mode!=='Potions')prior.start?.(p,h)};
S.pointerMove=function(p,a){if(this.mode!=='Potions')prior.move?.(p,a)};
S.pointerEnd=function(p,a){if(this.mode!=='Potions')prior.end?.(p,a)};
S.pointerCancel=function(){if(this.mode==='Potions'){shop.drag=null;return}prior.cancel?.()};
function shape(c,p,fill,stroke,w=3){let a=new Path2D(p);c.fillStyle=fill;c.fill(a);if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.stroke(a)}}
function shopBg(c){E.cover('room6_study');c.fillStyle='#e4c5e92a';c.fillRect(0,0,W,H);
 shape(c,'M0 0L166 90V650L0 790Z',grad(c,0,0,166,0,['#eac5df','#c99ecf']),'#b991b5');
 shape(c,'M1672 0L1506 90V650L1672 790Z',grad(c,1506,0,166,0,['#d2add8','#efd3e2']),'#b991b5');
 shape(c,'M0 750L166 625V650L0 785Z','#f9e0ca','#bb98a8',2);
 shape(c,'M1672 750L1506 625V650L1672 785Z','#f9e0ca','#bb98a8',2);
 rounded(c,550,24,565,108,34,grad(c,0,24,0,108,['#fff8e6','#ead1e6']),'#c19bbd',4);
 txt(c,'Moon & Petal',835,64,39,'#835779');txt(c,'Potion shop',835,103,23,'#a5749c');sparkle(c,595,80,19,'#e2b7e6');sparkle(c,1072,80,19,'#ffd892')
}
function potionColor(){if(!L.mix.length)return '#e8d5ee';let a=[0,0,0];for(let k of L.mix){let n=parseInt((lookup.get(k)?.color||'#d5b3ee').slice(1),16);a[0]+=n>>16;a[1]+=(n>>8)&255;a[2]+=n&255}return '#'+a.map(v=>Math.round(v/L.mix.length).toString(16).padStart(2,'0')).join('')}
function bottleImg(q,x,y,w,h){drawBottle(E.ctx,q,x,y,w,h)}
function orderCard(c){let r=shop.orders?order():recipe(L.recipe),g=visitor();
 rounded(c,1158,145,473,253,29,grad(c,0,145,0,253,['#fffaf0','#f8e3ee']),'#c69dc6',4);
 txt(c,shop.orders?(shop.served?'Thank you, Lola!':g[1]+'’s potion'):'Your recipe',1394,175,26,'#895c80');
 E.contain(r.key,1172,192,116,156);txt(c,r.name,1450,217,r.name.length>13?23:29,'#70456f');if(r.subtitle)txt(c,r.subtitle,1450,248,23,'#8e6288');
 let n=r.need.length;if(n)r.need.forEach((k,i)=>{let step=315/n,x=1294+i*step;E.contain(lookup.get(k).key,x,263,step-5,76);if(L.mix.includes(k))oval(c,x+step-16,337,8,8,'#9bc8a5','#fff',2)});
 else txt(c,'Any ingredients',1450,306,22,'#9e7598');
 if(shop.served){rounded(c,1302,350,302,37,17,'#ead4ec','#cea9d1',2);txt(c,'Next friend  ›',1453,368,22);E.hit('p28-next',1302,350,302,37,next)}
 else{E.hit('p28-order',1160,192,470,154,()=>select(r.id));r.need.forEach((k,i)=>{let step=315/r.need.length,x=1294+i*step;E.hit('magic50-recipe-'+k,x,263,step-5,84,()=>{if(!L.mix.includes(k))add(k,{x:x+step/2,y:299})})})}
}
function jars(c){
 // Four large illustrated ingredients rather than nine tiny ones.
 rounded(c,142,169,463,650,30,grad(c,142,169,463,650,['#fae6d9','#e5c4d7','#c79fc1']),'#b58aa9',5);
 rounded(c,158,190,430,611,22,'#d9b8d3','#bd93b4',3);
 txt(c,shelf==='All'?'Potion ingredients':shelf==='Magic add-ons'?'Magical add-ins':shelf,373,213,26,'#815877');
 let list=shelfItems(),per=4,pages=Math.max(1,Math.ceil(list.length/per));
 shop.page=clamp(shop.page,0,pages-1);let shown=list.slice(shop.page*per,shop.page*per+per);
 for(let row=0;row<2;row++){let y=245+row*246;rounded(c,169,y+221,409,14,6,'#edd3b7','#b8959c',2);rounded(c,169,y+237,409,6,3,'#ba94ac',null)}
 shown.forEach((i,j)=>{
  let x=168+j%2*207,y=238+Math.floor(j/2)*246;
  E.contain(i.key,x+13,y+5,181,174);
  let words=i.name.split(' '),lines=[''];
  for(let word of words){let n=lines.length-1;if((lines[n]+' '+word).trim().length>18&&lines[n])lines.push(word);else lines[n]=(lines[n]+' '+word).trim()}
  let shown=lines.length>2?[lines[0],lines.slice(1).join(' ')]:lines;
  shown.forEach((line,k)=>txt(c,line,x+103,y+193+k*21,Math.min(19,185/Math.max(5,line.length*.55)),'#795370'));
  let use=()=>add(i.id,{x:x+103,y:y+92});
  E.hit('p28-jar-'+i.id,x,y,204,225,use,{start:p=>{shop.drag={key:i.key,id:i.id,p,kind:'ingredient'}},move:(p,a)=>{if(a.moved)shop.drag={key:i.key,id:i.id,p,kind:'ingredient'}},end:(p,a)=>{shop.drag=null;if(a.moved&&inPot(p))add(i.id,p)},cancel:()=>{shop.drag=null}})
 });
 rounded(c,175,758,100,40,17,'#fff4ec','#cda8c9',2);txt(c,'‹',225,778,30);
 E.hit('p28-prev',167,751,116,53,()=>{shop.page=(shop.page+pages-1)%pages});
 txt(c,(shop.page+1)+' / '+pages,373,778,20,'#795370');
 rounded(c,471,758,100,40,17,'#fff4ec','#cda8c9',2);txt(c,'›',521,778,30);
 E.hit('p28-more',463,751,116,53,()=>{shop.page=(shop.page+1)%pages})
}
function counter(c){
 oval(c,930,817,338,46,'#78516b29');
 shape(c,'M615 560L1235 560L1262 617L1262 785Q935 831 588 785V617Z',grad(c,0,560,0,250,['#ebc3d8','#d8a6c5','#be91bf']),'#a879a8',4);
 rounded(c,604,594,645,49,21,grad(c,0,594,0,49,['#fff3dc','#eac7ae']),'#c0939d',3);
 for(let i=0;i<3;i++){let x=626+i*210;rounded(c,x,668,189,105,28,grad(c,x,668,0,105,['#f4dce9','#d9aed2']),'#c49abd',3);rounded(c,x+10,676,169,90,23,null,'#fff5ed80',2)}
 shape(c,'M604 593L632 545H1217L1249 593Z',grad(c,0,545,0,48,['#fff9e8','#f3d4bd']),'#cfa6a6',3)
}
function pot(c){
 let color=potionColor(),full=L.mix.length>0,spin=E.quiet?0:Math.max(0,1-(E.time-shop.stirAt)/2100),x=864,y=526;
 oval(c,x,640,214,36,'#76526731');shape(c,'M664 521Q651 619 710 661Q863 714 1018 661Q1077 619 1064 521Z',grad(c,664,521,400,160,['#f3e4fb','#bca1db','#9c77bd','#7b58a5']),'#9674b4',5);
 shape(c,'M688 562Q691 627 746 649Q861 688 981 649Q1033 629 1040 567',null,'#d9b9efaa',3);
 oval(c,x,y,204,66,'#b38bca','#9976b1',5);oval(c,x,y,184,50,full?grad(c,x-184,y-30,368,65,[shade31(color,-.16),shade31(color,.48),color,shade31(color,-.1)]):'#eee1f1','#fff1dd',4);
 if(full){c.save();c.beginPath();c.ellipse(x,y,181,48,0,0,Math.PI*2);c.clip();let swirl=E.quiet?0:E.time*.00045;for(let j=0;j<3;j++){c.beginPath();c.ellipse(x,y,160-j*43,40-j*10,0,swirl+j*.8,swirl+j*.8+4.2);c.strokeStyle=['#fff8e7a0','#e4d4ff9a','#d3f5ed9a'][j];c.lineWidth=3.5-j*.6;c.stroke()}for(let i=0;i<Math.min(42,L.mix.length*5);i++){let a=i*2.4+spin*8+spinPhase,rr=28+(i*19%140),it=lookup.get(L.mix[i%L.mix.length]);if(glitter(it)||charm(it))glyph(c,glitter(it)?'star':it.shape,x+Math.cos(a)*rr,y+Math.sin(a)*rr*.24,glitter(it)?4+i%4:8+i%4*2,it.id==='rainbow_glitter'?['#f6acd0','#f9dc92','#b1e0d0','#addbf1','#d6c1f2'][i%5]:it.color);else oval(c,x+Math.cos(a)*rr,y+Math.sin(a)*rr*.24,5+i%4*2,3+i%3,it.color,'#ffffff8c',1)}
 if(L.mix.includes('rainbow'))for(let i=0;i<6;i++){c.beginPath();c.strokeStyle=['#f4a0bd','#f8d09b','#f3e8a0','#b9dec0','#a2d5ee','#d3b6e9'][i];c.lineWidth=6;c.ellipse(x,y,160-i*19,38-i*4,0,i*.4+spin*7,3.5+i*.4+spin*7);c.stroke()}
 c.restore();for(let i=0;i<8;i++){let t=E.quiet?.4:((E.time/2300+i*.14)%1);oval(c,x+Math.sin(i*2.4)*145,y-25-t*95,5+i%4*4,5+i%4*4,'#f9f0ff99','#fff8f2',1.8)}}
 oval(c,x,y,203,65,null,'#d1a66e',9);oval(c,x,y-2,203,65,null,'#ffe8b7',4);oval(c,x,610,31,27,'#bba0df','#e5c18b',3);sparkle(c,x,610,23,'#f8d99b');sparkle(c,x,610,12,'#fff2c8');
 if(full){for(let i=0;i<5;i++){let t=E.quiet?.35:(E.time*.00034+i*.19)%1,xx=x+Math.sin(i*2.4+t*1.9)*139,yy=y-22-t*121;c.save();c.globalAlpha=.18+.55*Math.sin(Math.PI*t);let g=c.createRadialGradient(xx,yy,1,xx,yy,18);g.addColorStop(0,'#fff5df99');g.addColorStop(1,'#fff5df00');oval(c,xx,yy,18,18,g);sparkle(c,xx,yy,5+i%3*2,i%2?'#fbe4b4':'#fff7f7');c.restore()}}
 if(spin>0||spoonPoint){c.save();c.translate(spoonPoint?clamp(spoonPoint.x,x-130,x+130):x+Math.sin(spin*8)*60,spoonPoint?clamp(spoonPoint.y,y-75,y+10):y-25);c.rotate(Math.sin(spin*8)*.35);E.contain('magic_spoon',-38,-132,76,148);c.restore()}
 E.hit('p28-pot',650,403,435,278,stir,{start:p=>{spoonPoint=p},move:(p,a)=>{if(a.moved){spinPhase+=.12;spoonPoint=p;if(E.time-shop.stirAt>180)stir()}},end:()=>{spoonPoint=null},cancel:()=>{spoonPoint=null}});
}
function drawOutput(c){
 let q=M.selectedPotion(),preview=L.mix.length?{id:M.recognized().id,color:potionColor(),ingredients:L.mix,finish:draft}:q;
 rounded(c,1090,413,207,285,24,'#fff5ed','#d6b4cc',3);pedestal41(c,1100,423,187,216);
 bottleImg(preview||{id:'free',color:samples41[draft.shape],empty:true,finish:draft},1100,424,187,210);
 rounded(c,1100,646,187,43,17,'#ead2e9','#b98ec1',2);txt(c,L.mix.length?'Bottle it':q?'My bottle':'Choose bottle',1194,668,20);
 E.hit('p28-bottle',1090,413,207,285,()=>{if(L.mix.length)bottle();else{setZoom40(1.7,'bottle');openDesign44(q?L.selected:-1)}},{start:p=>{if(q)shop.drag={key:thumb41(q),p,kind:'bottle'}},move:(p,a)=>{if(a.moved&&q)shop.drag={key:thumb41(q),p,kind:'bottle'}},end:(p,a)=>{shop.drag=null;if(a.moved&&toFriend(p))give()},cancel:()=>{shop.drag=null}});
}
function finishingBench(c){
 // Visible workbench below the mixing pot: pick a shape, seal, bow or label without leaving the store.
 rounded(c,614,711,622,109,24,grad(c,0,711,0,109,['#fff3dd','#e8c3b2']),'#c6a0a0',3);
 const cats=[['shape','Bottle'],['seal','Cap'],['ribbon','Bow'],['label','Label']];
 for(let i=0;i<cats.length;i++){let [k,n]=cats[i],x=632+i*149;rounded(c,x,723,139,82,18,shop.tab==='Finish'&&finTab===k?'#edd1ec':'#fff8ee','#d8b5cb',2);E.contain('p32_'+k+'_'+draft[k],x+15,726,109,53);txt(c,n,x+69.5,792,18,'#855c7a');E.hit('p32-finish-'+k,x,723,139,82,()=>{finTab=k;openFinish(!L.mix.length?L.selected:-1)})}
}
function sparks(c,fx){if(!fx)return;let t=(E.time-fx.at)/1900;if(t<0||t>1)return;c.save();c.globalAlpha=E.quiet?.55:Math.sin(Math.PI*t);for(let i=0;i<13;i++){let a=i*2.399,r=35+t*(60+i%3*20);sparkle(c,fx.x+Math.cos(a)*r,fx.y+Math.sin(a)*r-60*t,7+i%3*3,i%2?'#fff2ba':fx.color||'#efd3fa')}c.restore()}

function setZoom40(z,which=focus40){
 if(Number(z)>1.12&&zoom40<=1.12)B.magic51?.resetRoom();
 zoom40=clamp(Number(z)||1,1,3);focus40=which==='bottle'?'bottle':'pot';
 let b=$('dock').querySelector('[data-magic40zoom]');if(b){let n=zoomed40()?'Back to shop':'Close-up';b.textContent=n;b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',String(zoomed40()))}
 return zoom40
}
// Transform just the mixing station and its hit targets, keeping the rack and customer stationary.
function transformed40(c,scale,tx,ty,fn){
 let orig=E.hit,back=p=>({x:(p.x-tx)/scale,y:(p.y-ty)/scale});
 E.hit=function(id,x,y,w,h,action,drag){const wrap=f=>typeof f==='function'?((p,a)=>f(back(p),a)):undefined;return orig.call(E,id,x*scale+tx,y*scale+ty,w*scale,h*scale,wrap(action),drag?{start:wrap(drag.start),move:wrap(drag.move),end:wrap(drag.end),cancel:drag.cancel}:undefined)};
 c.save();c.translate(tx,ty);c.scale(scale,scale);try{fn()}finally{c.restore();E.hit=orig}
}
function panel40(c){
 rounded(c,615,132,637,706,35,grad(c,615,132,0,706,['#fff7f0','#f1e0f6','#e7cee9']),'#d4aed2',3);
 rounded(c,636,195,595,552,30,grad(c,636,195,0,552,['#f9eefb','#fff8ec','#ead9f2']),'#e4cce1',2);
 let cx=934;
 for(let i=0;i<9;i++){let xx=660+(i*97%542),yy=223+(i*81%465);sparkle(c,xx,yy,3+i%3*2,i%2?'#dcbde7':'#efd3a5')}
 txt(c,focus40==='pot'?'Mix your magic':'Your magic bottle',cx,161,25,'#805382');
 let s=focus40==='pot'?.98+zoom40*.155:1;
 if(focus40==='pot'){
  transformed40(c,s,cx-864*s,500-526*s,()=>pot(c));
  rounded(c,746,770,174,48,21,'#fff7eb','#d1a9ce',2);txt(c,'Stir',833,794,23);E.hit('magic40-stir',746,770,174,48,stir);
  rounded(c,942,770,174,48,21,'#ead1ef','#c49acb',2);txt(c,'Bottle it',1029,794,23);E.hit('magic40-fill',942,770,174,48,()=>{if(L.mix.length)bottle();else{focus40='bottle'}});
 }else{
  let q=L.mix.length?{id:M.recognized().id,color:potionColor(),ingredients:L.mix,finish:draft}:editIndex>=0?M.selectedPotion()||{id:'free',color:'#e6d3ed',empty:true,finish:draft}:{id:'free',color:'#e6d3ed',empty:true,finish:draft};
  pedestal41(c,665,205,538,538);let hh=Math.min(510,346+zoom40*56),ww=hh*.94;drawBottle(c,q,cx-ww/2,473-hh/2,ww,hh);
  E.hit('magic40-bottle',650,218,566,510,()=>openDesign44(L.mix.length?-1:editIndex),{start:()=>{},move:()=>{},end:(p,a)=>{if(a.moved&&toFriend(p))give()}});
  rounded(c,680,770,178,48,21,'#fff7eb','#d1a9ce',2);txt(c,'Designs',769,794,22);E.hit('magic40-decorate',680,770,178,48,()=>openDesign44(L.mix.length?-1:editIndex));
  rounded(c,875,770,310,48,21,'#ead1ef','#c49acb',2);txt(c,L.mix.length?'Bottle it':shop.orders?'Give potion':'Back to shop',1030,794,22);E.hit('magic40-complete',875,770,310,48,()=>{if(L.mix.length)bottle();else if(shop.orders)give();else setZoom40(1)});
 }
 for(let [i,k] of ['pot','bottle'].entries()){let xx=650+i*70;rounded(c,xx,146,63,34,14,focus40===k?'#e8c9ec':'#fff7ef','#d5b0cf',1.5);txt(c,k==='pot'?'Mix':'Bottle',xx+31.5,163,14);E.hit('magic40-focus-'+k,xx,140,63,44,()=>{focus40=k})}
 rounded(c,1182,144,52,39,15,'#fff7ef','#d5b0cf',2);txt(c,'×',1208,163,28);E.hit('magic40-close',1175,137,66,52,()=>{setZoom40(1);S.refresh()});
 for(let [i,d] of [[0,-.4],[1,.4]]){let yy=213+i*61;oval(c,1197,yy,23,23,'#fff8ef','#d9b7d0',2);txt(c,d<0?'−':'+',1197,yy,25);E.hit('magic40-step-'+i,1169,yy-28,56,56,()=>setZoom40(zoom40+d))}
}
S.draw=function(c){if(this.mode!=='Potions')return prior.draw(c);
 shopBg(c);jars(c);
 drawRig(E,'ruby',863,565,415,{...rigLook('ruby'),style:'apron'},{pose:E.time-shop.stirAt<1800?'reach':'idle'});
 counter(c);if(zoomed40()){panel40(c);transformed40(c,.77,1262-1158*.77,142-145*.77,()=>orderCard(c))}else{pot(c);drawOutput(c);finishingBench(c);orderCard(c);oval(c,1045,682,25,23,'#fff7f0','#d5b0ce',2);txt(c,'⊕',1045,682,26);E.hit('magic40-open',1013,650,65,63,()=>{setZoom40(1.9,'pot');S.refresh()})}
 if(shop.orders){let g=visitor(),shift=E.quiet?0:Math.max(0,1-(E.time-shop.arrive)/650)*150,gh=isPerson({key:g[0]})?340:260;
  oval(c,1450+shift,805,83,15,'#73516e29');
  if(hasRig(g[0]))drawRig(E,g[0],1450+shift,805,gh,rigLook(g[0]),{flip:true,pose:shop.served?'wave':'idle',expression:'happy'});else E.sprite(g[0],1450+shift,805,gh,{flip:true});
  E.hit('p28-friend',1300,430,350,380,()=>{if(shop.served)next();else give()});
  if(shop.delivery){let t=E.quiet?1:clamp((E.time-shop.delivery.at)/750,0,1);bottleImg(shop.delivery,1108+(1410-1108)*ease(t),470+(620-470)*ease(t),110,120)}
 }
 if(shop.pour){let t=clamp((E.time-shop.pour.at)/650,0,1),p=shop.pour.p,dx=zoomed40()?934:864,dy=zoomed40()?480:490;if(t<1&&!E.quiet){E.contain(lookup.get(shop.pour.id).key,p.x+(dx-p.x)*ease(t)-30,p.y+(dy-p.y)*ease(t)-45-Math.sin(t*Math.PI)*55,60,70);for(let j=0;j<4;j++){let q=(t+j*.10)%1;sparkle(c,p.x+(dx-p.x)*ease(q),p.y+(dy-p.y)*ease(q)-Math.sin(q*Math.PI)*55,4+j,'#fff2bf')}}else shop.pour=null}
 sparks(c,shop.fx);if(shop.drag&&E.pointer?.moved)E.contain(shop.drag.key,shop.drag.p.x-49,shop.drag.p.y-55,98,110)
};
B.potion28={shop,visitors:friends,order,next,toggle,select,add,stir,bottle,give,empty};
B.potion32={finishOptions,draft,setFinish,openFinish,drawBottle,ingredients:M.ingredients,shop,selectShelf:k=>{shelf=k;shop.tab=k==='All'?'Ingredients':k;shop.page=0;S.refresh()}};
B.magic40={setZoom:setZoom40,get zoom(){return zoom40},get focus(){return focus40},drawBottle,inPot,version:'Magic 40'};
B.bottles41={thumb:thumb41,sample:sample41,preview:preview41};
B.magic44={designs:designs44,addOns:M.ingredients.filter(i=>i.supplied44),chooseDesign:chooseDesign44,openDesign:openDesign44,artKey:artKey44,version:'Magic 44'};
B.magic50={ingredients:M.ingredients.filter(i=>i.supplied50),addIns:M.ingredients.filter(i=>i.supplied44),shelfItems,version:'Magic 50'};
if(E.scene===S&&S.mode==='Potions')S.refresh();
})();


/* PLUSH ROOM 29 — a soft, collectable kawaii hangout rather than a toddler playroom. */
(function(){
'use strict';
if(window.__bbPlush29)return;window.__bbPlush29=true;
const B=window.BobaBay,R=B.room24,canvas=$('world');
const specs=[
 ['capy','Honey capybara plush','#e7b38a','#b38369','#fff0d7',192],
 ['axo','Strawberry axolotl plush','#f3accd','#d27fa8','#ffe4e9',210],
 ['plum','Lavender axolotl plush','#c7adea','#977cc3','#f5e8ff',210],
 ['frog','Matcha frog plush','#b2d7aa','#79a887','#edf5d4',185],
 ['cat','Strawberry kitten plush','#ecb7ce','#b984a6','#fff0e8',178],
 ['bunny','Marshmallow bunny plush','#f2d9cf','#caa5b0','#fff6ed',180],
 ['panda','Moon panda plush','#f5eae5','#a99bbf','#fffbf1',185],
 ['seal','Cloud seal plush','#b8dce8','#7baec9','#f5fdff',190],
 ['boba','Taro boba plush','#cbb2e5','#a182bf','#fff0db',165],
 ['star','Sleepy star plush','#f6d696','#d1a668','#fff4bc',185],
 ['berry','Strawberry plush','#ed9fb2','#c96f89','#ffd4de',160],
 ['peach','Peach plush','#f6bfa5','#d89189','#ffe2bf',170],
 ['shroom','Lilac mushroom plush','#cfb2eb','#a887c7','#fff1dc',182],
 ['cloud','Cloud pillow plush','#d3d7f4','#a5a9d0','#fff8f4',208],
 ['duck','Honey duck plush','#f7dc9f','#d9ac72','#fff3c7',174],
 ['dino','Mint dinosaur plush','#aadbc6','#7eae9a','#e9f8dd',195]
];
function makeArt(key,name,cat,width,w,h,body){
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
 ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(key);addDef(key,name,cat,width)
}
function art(spec){
 let [id,n,col,shade,belly]=spec;
 const el=(x,y,rx,ry,f,st=shade,sw=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+sw+'"/>';
 const p=(d,f,st=shade,sw=2.5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
 let a='<defs><radialGradient id="soft" cx=".31" cy=".19" r=".89"><stop stop-color="'+belly+'"/><stop offset=".28" stop-color="'+col+'"/><stop offset=".74" stop-color="'+col+'"/><stop offset="1" stop-color="'+shade+'"/></radialGradient><linearGradient id="belly" x2=".3" y2="1"><stop stop-color="#fffdf6"/><stop offset="1" stop-color="'+belly+'"/></linearGradient><radialGradient id="blush"><stop stop-color="#ed8fa7" stop-opacity=".7"/><stop offset="1" stop-color="#ed8fa7" stop-opacity="0"/></radialGradient><pattern id="fleece" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".8" fill="#fff" opacity=".16"/><circle cx="10" cy="8" r=".6" fill="#6b486a" opacity=".09"/></pattern></defs>';
 let body='M46 181C45 99 82 48 160 48C238 48 275 98 274 181C279 248 236 292 160 292C84 292 41 248 46 181Z';
 a+=el(160,299,111,12,'#76546820','none',0);
 if(id==='capy')a+=el(101,62,26,30,'url(#soft)')+el(219,62,26,30,'url(#soft)')+el(101,62,11,15,shade,'none',0)+el(219,62,11,15,shade,'none',0);
 if(id==='cat')a+=p('M61 112Q40 52 54 24Q91 32 116 76Z','url(#soft)')+p('M204 76Q229 32 266 24Q280 52 259 112Z','url(#soft)')+p('M65 72L61 43Q79 49 96 70Z','#f3a6ba','none')+p('M224 70Q241 49 259 43L255 72Z','#f3a6ba','none');
 if(id==='bunny')a+=el(117,53,26,53,'url(#soft)')+el(203,53,26,53,'url(#soft)')+el(117,50,12,36,'#edb9ca','none',0)+el(203,50,12,36,'#edb9ca','none',0);
 if(id==='panda')a+=el(82,71,35,34,shade)+el(238,71,35,34,shade);
 if(id==='frog')a+=el(101,63,39,42,'url(#soft)')+el(219,63,39,42,'url(#soft)');
 if(id==='axo'||id==='plum')for(let j=0;j<3;j++){let y=89+j*34;a+=p('M75 '+y+'Q10 '+(y-36)+' 14 '+y+'Q24 '+(y+44)+' 78 '+(y+22)+'Z',j%2?belly:shade)+p('M245 '+y+'Q310 '+(y-36)+' 306 '+y+'Q296 '+(y+44)+' 242 '+(y+22)+'Z',j%2?belly:shade)}
 if(id==='dino')a+=p('M236 73Q265 24 281 69L271 111Q313 91 304 130L278 164Q321 153 304 198L268 222Z','#91b6dc');
 if(id==='boba'){body='M45 87Q40 62 62 62H258Q280 62 275 87L253 253Q248 291 160 291Q72 291 67 253Z';a+=p('M171 70L195 8Q200 0 214 6L227 13L202 72Z','#d58bab','#ad7094',3)}
 if(id==='star')body='M160 22Q173 20 187 53L211 104L268 109Q309 112 289 144L247 187L257 249Q264 283 232 276L160 246L91 279Q60 287 65 250L75 187L29 143Q6 115 48 108L111 101L140 48Q149 24 160 22Z';
 if(id==='berry')body='M160 51C224 25 287 83 276 157C267 218 204 285 160 291C116 285 53 218 44 157C33 83 96 25 160 51Z';
 if(id==='peach'){body='M160 60C100 24 35 93 42 181Q46 278 158 291Q269 278 278 181C285 93 222 24 160 60Z';a+=p('M159 65Q162 9 201 17Q199 56 159 65Z','#95bf92','#6e9e7b')}
 if(id==='cloud')body='M57 248C10 230 14 164 49 146C31 100 80 63 119 76C141 23 215 37 228 87C277 71 306 113 288 149C330 178 309 249 267 260Q169 298 57 248Z';
 if(id==='shroom')body='M99 141Q68 223 91 262Q111 291 160 291Q211 291 229 262Q251 223 221 141Z';
 if(id==='duck')a+=el(248,195,42,51,'url(#soft)');
 if(id==='seal')a+=p('M237 220Q302 194 310 235Q296 267 248 273Z','url(#soft)');
 a+=p(body,'url(#soft)',shade,3)+p(body,'url(#fleece)','none',0);
 if(id==='shroom'){a+=p('M32 141Q25 91 76 53Q112 26 160 26Q248 26 286 93Q302 130 286 153Q228 173 160 165Q93 173 32 153Z','url(#soft)',shade,3);for(let [x,y,r] of [[88,101,17],[159,57,20],[233,110,18],[180,127,12]])a+=el(x,y,r,r*.7,belly,'none',0)}
 if(!['star','boba','berry','peach','shroom','cloud'].includes(id)){a+=el(160,216,77,57,'url(#belly)','none',0);if(id!=='seal')a+=el(87,261,31,18,col)+el(232,261,31,18,col)}
 if(id==='berry'){for(let j=0;j<17;j++)a+=el(80+(j*47%162),112+(j*29%119),3,6,'#fff3cd','none',0);a+=p('M90 65Q105 20 145 45Q146 4 168 17Q190 20 186 45Q230 18 241 61Q196 54 160 89Q127 57 90 65Z','#96c58f','#6d9e77')}
 if(id==='peach')a+=p('M160 74Q179 133 169 243','none','#e199a0',2);
 if(id==='boba'){a+=p('M48 82Q160 104 272 82L270 67Q160 49 50 67Z','#fff3df','#b990b0',3);for(let j=0;j<9;j++)a+=el(91+(j*39%140),218+(j*13%49),12,12,'#92718d','none',0)}
 let fy=id==='shroom'?210:id==='star'||id==='boba'?153:160;
 if(id==='panda')a+=el(119,fy,27,30,shade,'none',0)+el(201,fy,27,30,shade,'none',0);
 if(id==='frog'){a+=el(101,65,7,10,'#55474f','none',0)+el(219,65,7,10,'#55474f','none',0);fy=153}
 else if(id==='star'||id==='seal')a+=p('M105 '+fy+'q13 13 26 0M189 '+fy+'q13 13 26 0','none','#78546a',4);
 else a+=el(119,fy,7,10,'#644957','none',0)+el(201,fy,7,10,'#644957','none',0)+el(117,fy-4,2.6,3,'#fff9f0','none',0)+el(199,fy-4,2.6,3,'#fff9f0','none',0);
 a+=el(93,fy+19,23,12,'url(#blush)','none',0)+el(227,fy+19,23,12,'url(#blush)','none',0);
 if(id==='duck')a+=el(160,fy+14,21,11,'#efa66c','#cf9064',2);
 else if(id==='capy')a+=p('M151 '+(fy+11)+'q9 -7 18 0l-9 8Z','#9c7061','none')+p('M160 '+(fy+19)+'v7q-7 7 -14 1M160 '+(fy+26)+'q7 7 14 1','none','#835b59',3);
 else a+=p('M149 '+(fy+17)+'Q160 '+(fy+28)+' 171 '+(fy+17),'none','#805568',3);
 a+=p('M65 195Q64 238 96 259','none','#fff7ee88',3)+p('M264 192Q262 235 239 253','none',shade+'88',2);
 return a
}
const keys=specs.map(v=>{let k='plush29_'+v[0];makeArt(k,v[1],'Toys',v[5],320,316,art(v));return k});
const extras=['decor21_gaming','approved_decor_3_08','approved_decor_3_27','approved_decor_3_22','approved_decor_3_05','approved_decor_3_14','approved_decor_1_14','approved_decor_3_16','approved_decor_1_07','approved_decor_1_02','approved_decor_1_03','approved_decor_1_05','catalog_0_9','catalog_4_10','premium25_daisy_table'].filter(k=>defs.has(k)&&ASSET_MANIFEST[k]);
const css=document.createElement('style');css.textContent='#tray .bb-plush29{touch-action:none!important}.bb-plush29-ghost{position:fixed;pointer-events:none;z-index:18000;width:120px;height:120px;object-fit:contain;transform:translate(-50%,-60%);filter:drop-shadow(0 7px 6px #875e8455)}.bb-plush29-ghost[hidden]{display:none}';document.head.append(css);
const ghost=document.createElement('img');ghost.className='bb-plush29-ghost';ghost.alt='';ghost.hidden=true;document.body.append(ghost);
function toyTile(key){
 let d=defs.get(key),b=tile(d.name,key,()=>R.makeObject(key));b.classList.add('bb-plush29','room24-piece');b.dataset.key=key;let start=null,mode='',skip=false;
 function clear(){start=null;mode='';ghost.hidden=true}
 b.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};skip=false;mode='';try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<26?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=BAY_EMBED[key];ghost.hidden=false}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;let drag=mode==='drag';clear();if(drag&&E.scene===house){let p=E.coords(e),r=canvas.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H)R.makeObject(key,p);e.preventDefault()}});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b
}
function seed(addOnly=false){
 if(house.room!=='playroom')return false;let list=house.list(),r=house.roomState();
 if(list.length&&!addOnly||list.length>66)return false;
 house.snapshot();
 function put(k,x,y,w,wall=null){if(!defs.has(k)||!ASSET_MANIFEST[k])return null;let o={id:objUid(),key:k,x,y,w,layer:0,angle:0,flip:false};if(wall)R.fitWall(o,wall,x,y);else R.fitFloor(o,x,y,false);list.push(o);return o}
 if(!list.length){r.sideColor='#e1bfda';r.depthView=true;
 put('approved_decor_1_05',835,929,640);put('catalog_0_2',835,786,430);put('catalog_4_10',435,738,255);put('catalog_0_9',1320,810,270);put('approved_decor_3_16',1280,922,220);put('premium25_daisy_table',844,898,310);
 put('approved_decor_1_02',135,340,175,'left');put('approved_decor_1_03',1530,335,170,'right');put('approved_decor_1_20',835,230,450,'back');put('decor21_gaming',365,866,230)
 }
 let spots=[[535,922,195],[1090,914,198],[655,820,145],[1015,809,145],[1460,920,172],[248,916,160],[819,841,145],[1110,790,128]];
 for(let i=0;i<spots.length;i++)if(!list.some(o=>o.key===keys[i]))put(keys[i],...spots[i]);
 r.plush29Seeded=true;R.syncAll();save();house.selected=null;return true
}
const refresh=house.refresh.bind(house),enter=house.enter.bind(house);
house.refresh=function(...args){
 let desired=this.category,special=desired==='Plush29'||this.room==='playroom'&&desired==='Toys';
 if(special)this.category='Toys';refresh(...args);this.category=special?'Plush29':desired;
 let d=$('dock'),b=button('Plushies',()=>{this.category='Plush29';this.refresh()},{icon:'♡',active:special,aria:'Plushies'});d.insertBefore(b,d.children[2]||null);
 if(special){$('tray').replaceChildren(...keys.map(toyTile),...extras.map(toyTile));let sub=$('bb-sub');if(sub){let buttons=[button('Soft toys & collectibles',()=>{this.category='Plush29';this.refresh()},{active:true})];if(this.room==='playroom')buttons.push(button('Add cosy collection',()=>{if(seed(true))this.refresh()},{icon:'✿'}));sub.replaceChildren(...buttons)}}
};
house.enter=function(){enter();if(this.room==='playroom'){let r=this.roomState();if(!r.plush29Seeded&&!this.list().length)seed();this.category='Plush29';this.refresh()}};
B.plush29={keys,extras,seed,open:()=>openRoom('playroom'),version:'Plush Room 29'};
if(E.scene===house)house.refresh();
})();


/* WARDROBE 28 — a separate, touch-first dressing room and forgiving table placement. */
(function(){
'use strict';
if(window.__bbWardrobe28)return;window.__bbWardrobe28=true;
const B=window.BobaBay,R=B.room24,canvas=$('world');
const palette=[['Lavender','#c6a5e9','#a379d0'],['Strawberry','#f4acc9','#dc82ab'],['Mint','#b2d6b2','#80ac91'],['Honey','#f6d28b','#dfaa56'],['Sky','#a6cceb','#7ba6d0'],['Cream','#f8e9cd','#d9b890'],['Peach','#f5bd9d','#d88b78'],['Lilac dusk','#b6b4e7','#8788c5'],['Rose','#dfa2b8','#bb7398'],['Pistachio','#d1dfab','#a0b77b'],['Blueberry','#a9b5da','#7688bb'],['Cocoa','#c9ab96','#a48170']];
for(let i=RIG_COLORS.length;i<palette.length;i++)RIG_COLORS.push(palette[i]);
const styles=[['dress','Party dresses','Twirl dress'],['pinafore','Party dresses','Pinafore'],['overalls','Everyday','Dungarees'],['hoodie','Everyday','Cosy hoodie'],['cardigan','Everyday','Cardigan set'],['tee','Everyday','T-shirt set'],['tracksuit','Everyday','Tracksuit'],['pyjamas','Sleepwear','Pyjamas'],['raincoat','Dress-up','Raincoat'],['swimsuit','Dress-up','Swimsuit']];
const motifs=['boba','heart','flower','star','capy','stripe','bow','moon'];
const outfitColors=[0,1,2,3,4,5,6,7];
const outfits=styles.flatMap(([style,group,label],j)=>outfitColors.map((color,i)=>({id:'wd28_'+style+'_'+i,style,group,color,motif:motifs[(i+j)%motifs.length],name:palette[color][0]+' '+label.toLowerCase()})));
/* DRESSING 42 — themed, independently illustrated clothes and coordinated costumes. */
const newLooks=[
 ['strawberry','Strawberry picnic dress','dress',1,'heart'],
 ['fairy','Flower fairy dress','dress',2,'flower'],
 ['princess','Moonlight princess','dress',0,'star'],
 ['ballet','Ribbon ballet tutu','dress',1,'bow'],
 ['sailor','Seaside sailor','tee',4,'star'],
 ['skater','Lilac skater set','tee',0,'stripe'],
 ['denim','Daisy denim set','overalls',4,'flower'],
 ['garden','Garden overalls','overalls',2,'flower'],
 ['rainbow','Rainbow cloud dress','dress',0,'star'],
 ['capy','Mochi cosy onesie','pyjamas',11,'capy','bear'],
 ['axolotl','Bubble axolotl onesie','pyjamas',1,'boba','axo'],
 ['bunny','Bunny bedtime onesie','pyjamas',5,'bow','bunny'],
 ['wizard','Stardust magician','dress',7,'moon','wizard'],
 ['chef','Little bakery chef','apron',1,'flower','chef'],
 ['ocean','Mermaid party dress','dress',4,'star'],
 ['gingham','Pink gingham pinafore','pinafore',1,'heart']
].map(([special,name,style,color,motif,head])=>({id:'wd42_'+special,special,name,style,color,motif,head,group:'New looks'}));
outfits.push(...newLooks);
const wardrobeById=new Map(outfits.map(o=>[o.id,o]));
const shoes=[['sneakers','Sneakers'],['boots','Rain boots'],['slippers','Cosy slippers'],['sandals','Sandals']].flatMap(([type,n])=>[0,1,5].map(i=>({id:'wd28shoe_'+type+'_'+i,type,color:i,name:palette[i][0]+' '+n.toLowerCase()})));
const shoeById=new Map(shoes.map(o=>[o.id,o]));
const accessories=['bow','flower','ears','crown'].flatMap((type,j)=>[0,1,3,4].map(i=>({id:'wd28head_'+type+'_'+i,type,color:i,name:palette[i][0]+' '+({bow:'bow',flower:'flower clip',ears:'bunny ears',crown:'star crown'}[type])})));
const specialHeads=[['bear','Capybara hood',11],['axo','Axolotl hood',1],['bunny','Bunny hood',5],['wizard','Starry wizard hat',0],['chef','Bakery chef hat',5]].map(([type,name,color])=>({id:'wd42head_'+type,type,name,color}));
accessories.push(...specialHeads);
const accessoryById=new Map(accessories.map(o=>[o.id,o]));
function svgKey(key,w,h,body){let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);E.images.delete(key)}
function svgMotif(kind,x,y,s=1,col='#fff7df'){let shape='';
 if(kind==='heart')shape='<path d="M0 12C-28 -8 -13 -21 0 -9C13 -21 28 -8 0 12Z" fill="'+col+'" stroke="#a37495" stroke-width="1.5"/>';
 else if(kind==='star')shape='<path d="M0 -15L5 -5 16 -4 8 4 10 15 0 9 -10 15 -8 4 -16 -4 -5 -5Z" fill="#ffe49c" stroke="#b79282" stroke-width="1.5"/>';
 else if(kind==='flower')shape=Array.from({length:5},(_,i)=>'<circle cx="'+Math.cos(i*6.283/5)*8+'" cy="'+Math.sin(i*6.283/5)*8+'" r="7" fill="'+col+'" stroke="#b48ca9" stroke-width="1"/>').join('')+'<circle r="6" fill="#f6ce83"/>';
 else if(kind==='boba')shape='<rect x="-12" y="-10" width="24" height="24" rx="7" fill="#f8deb2" stroke="#ac8c84" stroke-width="1.5"/><path d="M3 -10L7 -20" stroke="#a285bc" stroke-width="3" stroke-linecap="round"/><g fill="#9a7461"><circle cx="-6" cy="8" r="2.5"/><circle cx="2" cy="9" r="2.5"/><circle cx="7" cy="4" r="2.5"/></g>';
 else if(kind==='capy')shape='<g fill="#d5a780" stroke="#a47866" stroke-width="1.5"><circle cx="-11" cy="-7" r="6"/><circle cx="11" cy="-7" r="6"/><rect x="-18" y="-7" width="36" height="23" rx="10"/></g><g fill="#855b50"><circle cx="-7" cy="1" r="1.8"/><circle cx="7" cy="1" r="1.8"/><ellipse cy="8" rx="3" ry="2"/></g>';
 else if(kind==='bow')shape='<path d="M-3 0Q-21 -18 -20 1Q-19 13 -3 4M3 0Q21 -18 20 1Q19 13 3 4" fill="'+col+'" stroke="#a37495" stroke-width="1.5"/><circle r="4" fill="#f2d4e4" stroke="#a37495" stroke-width="1.2"/>';
 else if(kind==='moon')shape='<path d="M5 -14Q-22 -10 -12 10Q0 22 14 7Q-3 12 5 -14Z" fill="#fff0ae" stroke="#c6a477" stroke-width="1.5"/>';
 else shape='<g stroke="'+col+'" stroke-width="4" stroke-linecap="round"><path d="M-13 -8H13M-13 0H13M-13 8H13"/></g>';
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+shape+'</g>'
}
function outfitThumb(o){
 let [n,col,sh]=palette[o.color],dress=['dress','pinafore','raincoat'].includes(o.style),long=['pyjamas','tracksuit','overalls'].includes(o.style);
 let p=dress?'M48 31L75 18Q100 41 125 18L152 31L143 75L177 149Q100 171 23 149L57 75Z':'M52 32L74 20Q100 39 126 20L148 32L174 61L152 84L137 64V111H63V64L48 84L26 61Z';
 if(o.style==='swimsuit')p='M76 20Q100 38 124 20L138 30L128 74L145 122L113 143L100 125L87 143L55 122L72 74L62 30Z';
 let body='<defs><linearGradient id="cloth" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#fff5e9"/><stop offset=".25" stop-color="'+col+'"/><stop offset="1" stop-color="'+sh+'"/></linearGradient></defs><ellipse cx="100" cy="178" rx="69" ry="8" fill="#79526e18"/>';
 if(!dress&&o.style!=='swimsuit')body+='<path d="M65 106H135L144 '+(long?166:139)+'H107L100 133L93 '+(long?166:139)+'H56Z" fill="'+(long?sh:'#b9c0d7')+'" stroke="#ac819e" stroke-width="2.5"/>';
 body+='<path d="'+p+'" fill="url(#cloth)" stroke="#ac819e" stroke-width="3" stroke-linejoin="round"/><path d="M75 23Q100 45 125 23" fill="none" stroke="#fff7e8" stroke-width="4"/>';
 if(dress)body+='<path d="M57 75Q100 87 143 75M33 146Q100 164 167 146" fill="none" stroke="#fff6e9" stroke-width="3"/>';
 if(o.style==='hoodie')body+='<path d="M80 29L93 52M120 29L107 52M72 90Q100 80 128 90V107H72Z" stroke="#fff6ea" stroke-width="3" fill="none"/>';
 if(o.style==='cardigan'||o.style==='pyjamas'||o.style==='raincoat'||o.style==='tracksuit')body+='<path d="M100 38V111" stroke="#fff6e9" stroke-width="3"/><g fill="#fbe7ad"><circle cx="106" cy="53" r="3"/><circle cx="106" cy="69" r="3"/><circle cx="106" cy="85" r="3"/></g>';
 if(o.style==='overalls'||o.style==='pinafore')body+='<path d="M72 27H83V54H117V27H128V88H72Z" fill="'+sh+'" opacity=".68"/><circle cx="79" cy="56" r="5" fill="#ffe2a0"/><circle cx="121" cy="56" r="5" fill="#ffe2a0"/>';
 body+=svgMotif(o.motif,100,dress?57:78,.82);
 if(dress)body+=svgMotif(o.motif,68,122,.52)+svgMotif(o.motif,132,122,.52);
 return body
}
for(let o of outfits)svgKey(o.id,200,190,outfitThumb(o));
for(let o of shoes){let [n,col,sh]=palette[o.color];svgKey(o.id,200,150,'<defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="'+col+'"/><stop offset="1" stop-color="'+sh+'"/></linearGradient></defs><ellipse cx="104" cy="131" rx="81" ry="9" fill="#79526e22"/>'+[36,105].map((x,i)=>'<g transform="translate('+x+' '+(i?15:0)+')"><path d="M0 '+(o.type==='boots'?23:53)+'Q20 10 41 40L50 70Q77 70 77 92Q76 112 6 108Q-7 104 0 91Z" fill="url(#s)" stroke="#aa839a" stroke-width="3"/><path d="M2 103Q36 113 73 100" stroke="#fff6e8" stroke-width="6" fill="none"/>'+svgMotif(o.type==='slippers'?'capy':o.type==='sandals'?'flower':'star',33,76,.55)+'</g>').join(''))}
for(let o of accessories){let col=palette[o.color][1],body=o.type==='ears'?'<path d="M61 91Q24 5 64 6Q90 13 95 78M107 78Q113 3 143 9Q181 25 141 91" fill="'+col+'" stroke="#a47a9d" stroke-width="4"/><path d="M52 96Q100 64 148 96" fill="none" stroke="'+col+'" stroke-width="12"/>':o.type==='crown'?'<path d="M39 100L28 43L68 69L100 28L132 69L172 43L161 100Z" fill="'+col+'" stroke="#a47a9d" stroke-width="4"/>'+svgMotif('star',100,73,.8):svgMotif(o.type,100,75,3.3,col);svgKey(o.id,200,150,body)}
function outfitPattern(c,o,base,shade){
 let n=o.motif,cream='#fff5e1';
 function motif(x,y,z){if(n==='flower')rigFlower(c,x,y,z,cream);else if(n==='heart')rigHeart(c,x,y,z,cream);else if(n==='boba'){rigRound(c,x-z*.65,y-z*.5,z*1.3,z*1.45,z*.27,'#f2d5aa',rigInk,2);rigPath(c,'M'+(x+2)+' '+(y-z*.55)+'l4 -8',null,'#a48aba',3);for(let j=0;j<3;j++)rigOval(c,x-4+j*4,y+z*.65,2,2,'#9c735f',null)}
 else if(n==='capy'){rigOval(c,x-z*.65,y-z*.4,z*.30,z*.30,'#d6a47f','#ad7d6a',1.4);rigOval(c,x+z*.65,y-z*.4,z*.30,z*.30,'#d6a47f','#ad7d6a',1.4);rigRound(c,x-z,y-z*.34,z*2,z*1.3,z*.55,'#d6a47f','#ad7d6a',1.4);rigOval(c,x-z*.4,y,1.8,1.8,'#80564f',null);rigOval(c,x+z*.4,y,1.8,1.8,'#80564f',null);rigOval(c,x,y+z*.45,3,2,'#80564f',null)}
 else if(n==='bow'){rigPath(c,'M'+x+' '+y+'q-18 -15 -18 0q0 12 18 3q18 9 18 -3q0 -15 -18 0Z',cream,'#b48aa7',1.7);rigOval(c,x,y,3,4,shade,null)}
 else if(n==='moon'){c.save();c.translate(x,y);rigPath(c,'M5 -11Q-16 -9 -10 8Q0 15 10 3Q-3 8 5 -11Z','#ffe9a3','#bb9b79',1.4);c.restore()}
 else if(n==='star')sparkle(c,x,y,z,cream);
 else{for(let j=-1;j<=1;j++)rigPath(c,'M'+(x-z)+' '+(y+j*6)+'H'+(x+z),null,cream,3)}}
 motif(150,322,11);
 if(['dress','pinafore'].includes(o.style)){motif(125,374,7);motif(175,374,7)}
 if(o.style==='pyjamas'){motif(119,347,6);motif(180,347,6)}
}
function costumeHead42(c,o){
 const col=palette[o.color][1],ink='#856079';
 if(['bear','axo','bunny'].includes(o.type)){
  let co=o.type==='bear'?'#d8a779':o.type==='axo'?'#f0a3c8':'#fff1db';
  rigPath(c,'M45 116Q39 47 105 22Q150 4 195 22Q261 47 255 116L236 106Q223 49 150 49Q77 49 64 106Z',grad(c,45,24,210,100,[co,'#fff6e5',co]),ink,3);
  if(o.type==='bear')for(let x of [84,216]){rigOval(c,x,33,19,20,co,ink,3);rigOval(c,x,33,9,10,'#b98565',null)}
  if(o.type==='bunny')for(let x of [105,195]){rigOval(c,x,12,19,48,co,ink,3);rigOval(c,x,8,8,33,'#f4b8ca',null)}
  if(o.type==='axo')for(let d of [-1,1])for(let j=0;j<3;j++){let x=150+d*(98+j*4),y=38+j*25;c.save();c.translate(x,y);c.rotate(d*(.7-j*.25));rigOval(c,0,-19,11,25,'#ed92c0',ink,2);rigPath(c,'M0 -34V-7',null,'#fff0f0',2);c.restore()}
 }else if(o.type==='wizard'){
  rigPath(c,'M87 74L133 -9Q156 -31 184 -7L202 76Z',grad(c,87,-15,115,100,['#cfb0ed','#966bc8','#7548a4']),ink,3);
  rigOval(c,150,78,98,21,'#b28bd8',ink,3);rigPath(c,'M93 63Q150 81 201 63',null,'#f6d38c',8);sparkle(c,151,24,15,'#ffdc91');sparkle(c,174,49,8,'#fff2b2')
 }else{
  for(let j=0;j<5;j++)rigOval(c,90+j*30,32+(j%2)*5,25,27,'#fff7ec',ink,2.5);rigRound(c,79,44,142,32,9,'#fff7ec',ink,3);rigHeart(c,150,60,11,'#eea6c7')
 }
}
function drawWardrobeHead(c,o){if(o.id.startsWith('wd42head_')){costumeHead42(c,o);return}let col=palette[o.color][1];if(o.type==='bow'){rigPath(c,'M233 92Q197 58 201 92Q204 118 233 99Q265 120 269 89Q270 56 233 92Z',col,rigInk,3);rigRound(c,226,85,15,17,5,'#fff3e7',rigInk,2)}else if(o.type==='flower')rigFlower(c,230,91,16,col);else if(o.type==='ears'){rigOval(c,111,33,17,51,col,rigInk,3);rigOval(c,185,33,17,51,col,rigInk,3);rigOval(c,111,32,7,35,'#fff2e7',null);rigOval(c,185,32,7,35,'#fff2e7',null);rigPath(c,'M92 62Q150 32 205 62',null,col,12)}else{rigPath(c,'M102 62L92 23L130 42L150 9L172 42L209 23L198 62Z',col,rigInk,3);sparkle(c,150,40,13,'#fff2b4')}}
const oldShoe=rigShoe;
rigShoe=function(c,type,col,shade){let q=shoeById.get(type);if(q){let p=palette[q.color];oldShoe(c,q.type,p[1],p[2]);return}return oldShoe(c,type,col,shade)};
/* LOLA 35 — Align the original illustrated face over the body, with relaxed shoulders,
   continuous standing legs, balanced feet and independently articulated action poses. */
const stance35=Object.freeze({bodyScale:1.16,headX:-24,headY:-5,hips:[124,176],hipY:388,shoulders:[107,193],shoulderY:291,upper:43,forearm:36,shoeScale:.84});
/* CORE 46 — keep the original portrait pixels. All actions share joint geometry,
   pose blending, hand sockets and seat anchors, independently of outfit selection. */
const core46={bodyScale:1.16,headX:-24,headY:-5,hipY:388,shoulderY:289,upper:43,fore:36};
const pose46Cache=new Map();
const smooth46=t=>t*t*(3-2*t);
const interp46=(a,b,t)=>{let v={...b};for(let k of ['arm','elbow','leg','knee'])v[k]=a[k].map((n,i)=>n+(b[k][i]-n)*t);for(let k of ['head','bob','tilt'])v[k]=a[k]+(b[k]-a[k])*t;return v};
const clone46=p=>({...p,arm:p.arm.slice(),elbow:p.elbow.slice(),leg:p.leg.slice(),knee:p.knee.slice()});
function idle46(t,quiet){let a=quiet?0:Math.sin(t*1.85);return poseKey([.28+a*.018,-.28+a*.018],[.055,-.055],[.018,-.018],[0,0],-.7*a,0,a*.014)}
function target46(name,t,quiet,key='ruby',hands=[]){
 let p=clone46(name==='idle'||!POSE_TRACKS[name]?key==='ruby'?idle46(t,quiet):rigPose('idle',t,quiet):rigPose(name,t,quiet));
 if(name==='walk'&&!quiet){let a=t*2*Math.PI/.94;p.arm=[.30+.25*Math.sin(a),-.30-.25*Math.sin(a)];p.elbow=[.13,-.13];p.leg=[.36*Math.sin(a),-.36*Math.sin(a)];p.knee=[-.38*Math.max(0,-Math.sin(a)),.38*Math.max(0,Math.sin(a))];p.bob=-2.5*Math.abs(Math.cos(a));p.tilt=Math.sin(a)*.018;p.head=-p.tilt*.5}
 if(name==='sit'||name==='floor_sit'){p.seat=true;p.leg=[.78,-.78];p.knee=[-.9,.9];p.arm=[.30,-.30];p.elbow=[.48,-.48];p.bob=0;p.tilt=0}
 if(name==='nursery_hold'||name==='nursery_seated'||name==='carry'){p.arm=[-.32,.32];p.elbow=[-1.13,1.13];p.prop=false}
 if(name==='sip'||name==='eat'){p.prop=false}
 for(let i of hands){if(i!==0&&i!==1)continue;let sign=i===0?1:-1;
  p.arm[i]=sign*.26;p.elbow[i]=sign*(name==='sip'||name==='eat'?2.06:1.10);if(name==='sip'||name==='eat')p.arm[i]=-sign*.35;
 }
 return p
}
function characterPose46(name,time,quiet,key='ruby',hands=[],token=null){
 let t=time/1000,p=target46(name,t,quiet,key,hands);
 if(!token||quiet)return p;
 let sig=name+'|'+hands.join(','),v=pose46Cache.get(token);
 if(!v||time<v.time||time-v.time>1000){pose46Cache.set(token,{sig,time,at:time,from:p,last:p});return p}
 if(v.sig!==sig){v={sig,time,at:time,from:v.last,last:v.last};pose46Cache.set(token,v)}
 let u=smooth46(clamp((time-v.at)/145,0,1));
 let out=u>=1?p:interp46(v.from,p,u);
 // Keep seated state categorical; the furniture anchor supplies the stable contact point.
 v.last=out;v.time=time;if(pose46Cache.size>180)pose46Cache.delete(pose46Cache.keys().next().value);return out
}
function arm46(key,p,i,pose){let lola=key==='ruby',ax=lola?stance35.shoulders[i]:(i?192:108),ay=lola?core46.shoulderY:284,upper=lola?43:38,lower=lola?36:33,angle=p.arm[i],elbow=p.elbow[i];let bx=ax-Math.sin(angle)*upper,by=ay+Math.cos(angle)*upper,cx=bx-Math.sin(angle+elbow)*lower,cy=by+Math.cos(angle+elbow)*lower;return{ax,ay,bx,by,cx,cy,angle,elbow}}
function project46(key,x,y,h,p,flip=false,angle=0,lx=150,ly=388){
 let scale=h/500,bs=key==='ruby'?core46.bodyScale:1,dx=(lx-150)*bs,dy=ly-500+p.bob+(p.seat?37:0),rot=angle+p.tilt,co=Math.cos(rot),si=Math.sin(rot);return{x:x+(dx*co-dy*si)*scale*(flip?-1:1),y:y+(p.seat?-h*.07:0)+(dx*si+dy*co)*scale}
}
function sockets46(key,x,y,h,p,flip=false,angle=0){return [0,1].map(i=>{let j=arm46(key,p,i);return project46(key,x,y,h,p,flip,angle,j.cx,j.cy+3)})}
B.core46={pose:characterPose46,arm:arm46,project:project46,sockets:sockets46,identityKeys:['rig_head_ruby','rig_head_ruby_happy','rig_head_ruby_excited','rig_head_ruby_curious','rig_head_ruby_focused','rig_head_ruby_silly','rig_head_ruby_worried','rig_head_ruby_upset','rig_head_ruby_apologetic','rig_head_ruby_sleepy','rig_head_ruby_delighted','rig_head_ruby_halfblink','rig_head_ruby_blink'],version:'Core 46'};

function naturalPose35(key,pose,time,quiet){
 const p=rigPose(pose,time,quiet);
 if(key!=='ruby'||(pose!=='idle'&&POSE_TRACKS[pose]))return p;
 return {...p,arm:[.28,-.28],elbow:[.055,-.055],leg:[.022,-.022],knee:[0,0],head:p.head*.35,bob:p.bob*.35,tilt:0};
}
B.lola35={geometry:stance35,idle:()=>naturalPose35('ruby','idle',0,true),version:'Lola 35'};
drawRig=function(engine,key,x,y,h,look={},opts={}){
 const custom=wardrobeById.get(look.style);if(custom)look={...look,style:custom.style,color:custom.color};
 const c=engine.ctx,pose=opts.pose||'idle',p=opts.pose46||characterPose46(pose,opts.time??engine.time,engine.quiet,key,opts.hands46||[],opts.token46),k=hasRig(key)?key:'ruby',skin=RIG_SKINS[k],palette=RIG_COLORS[look.color]||RIG_COLORS[0],base=palette[1],shade=palette[2],style=look.style||RIG_DEFAULTS[k][0],shoe=look.shoe||'sneakers',s=h/500;
 let floorY=y+(p.seat?-h*.07:0);c.save();c.translate(x,floorY);c.scale(s*(opts.flip?-1:1),s);c.rotate((opts.angle||0)+p.tilt);c.translate(-150,-500+p.bob);let shift=p.seat?37:0; c.translate(0,shift);
 const cloth=(a,b=0)=>grad(c,0,0,110,110,[a,'#fff1f3',b||a]);
 const lola=k==='ruby',relaxed=lola&&!p.seat&&p.leg.every(a=>Math.abs(a)<.06)&&p.knee.every(a=>Math.abs(a)<.06);
 c.save();
 if(lola){c.translate(150,0);c.scale(stance35.bodyScale,1);c.translate(-150,0)}
 // Back-mounted bag, separately attached to the torso.
 if(look.bag==='backpack') {rigRound(c,80,282,54,94,18,'#b79ce2');rigRound(c,81,319,39,41,13,'#f6c6e6');rigPath(c,'M87 290 Q94 273 104 281',null,rigInk,3)}
 // Hip and knee joints. Standing legs are a single continuous silhouette, not two visibly joined blocks.
 for(let i=0;i<2;i++){
  let side=i?1:-1,long=['overalls','pyjamas','raincoat','tracksuit'].includes(style);
  c.save();c.translate(relaxed?stance35.hips[i]:(i?169:131),relaxed?stance35.hipY:383-shift*.45);c.rotate(p.leg[i]);
  if(relaxed){
   rigRound(c,-15,-5,30,96,12,long?grad(c,-15,0,30,88,[base,shade]):skin[0],rigInk,3);
   if(long)rigPath(c,'M-9 6V77',null,shade,2);
   if(!long&&shoe==='sneakers'){rigRound(c,-14,68,28,23,6,'#fff7ed',rigInk,2.5);rigPath(c,'M-10 74H10',null,shade,2)}
   c.translate(0,91);c.scale(side*stance35.shoeScale,1);
  }else{
   rigRound(c,-16,-7,32,55,12,long?shade:skin[0]);
   if(long)rigPath(c,'M-10 7V39',null,base,2.5);
   c.translate(0,46);c.rotate(p.knee[i]);rigRound(c,-14,-5,28,49,10,long?base:skin[0]);
   if(!long&&shoe==='sneakers'){rigRound(c,-13,21,26,22,5,'#fff7ed');rigPath(c,'M-10 26H10',null,shade,2.5)}
   c.translate(0,43);if(lola)c.scale(side*.93,1);
  }
  rigShoe(c,shoe==='bare'?'bare':shoe,shoe==='bare'?skin[0]:base,shade);c.restore();
 }
 // Neck; sleeves and hands pivot around the shoulders, then elbow.
 rigRound(c,137,lola?267:260,26,lola?30:31,11,skin[0],skin[1],2.5);
 let short=['tee','dress','overalls','swimsuit','apron','pinafore'].includes(style);
 // Smooth linked shoulders, elbows and hands, rather than separate bulky rounded blocks.
 for(let i=0;i<2;i++){
  let side=i?1:-1,{ax,ay,bx,by,cx,cy,angle,elbow}=arm46(k,p,i,pose);
  c.save();c.lineCap='round';c.lineJoin='round';
  function strokeArm(points,color,width){c.beginPath();c.moveTo(points[0][0],points[0][1]);if(points.length===3)c.quadraticCurveTo(points[1][0],points[1][1],points[2][0],points[2][1]);else c.lineTo(points[1][0],points[1][1]);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  strokeArm([[ax,ay],[bx,by],[cx,cy]],rigInk,lola?24:26);
  strokeArm([[ax,ay],[bx,by],[cx,cy]],short?grad(c,ax-10,ay,20,by-ay+25,[skin[0],'#ffe2bb',skin[1]]):grad(c,ax-12,ay,24,cy-ay+12,[base,base,shade]),lola?18:19);
  if(short&&style!=='swimsuit'){
   let mx=ax+(bx-ax)*.55,my=ay+(by-ay)*.55;
   strokeArm([[ax,ay],[mx,my]],rigInk,27);
   strokeArm([[ax,ay],[mx,my]],base,20)
  }else if(!short){
   let mx=cx+(bx-cx)*.17,my=cy+(by-cy)*.17;
   strokeArm([[mx,my],[cx,cy]],shade,20)
  }
  rigOval(c,cx,cy+3,11.2,12.4,grad(c,cx-8,cy-9,16,24,['#ffe3bd',skin[0],skin[1]]),rigInk,2.3);
  rigPath(c,'M'+(cx-4)+' '+(cy+4)+'q2 -4 4 -1',null,skin[1],1.6);
  if(i===1&&p.prop&&!opts.hands46?.length){c.translate(cx+9,cy+2);rigRound(c,-15,-31,30,40,7,'#ffd4e4',rigInk,2.8);rigRound(c,-17,-34,34,8,3,'#f9f3e8',rigInk,2.2);rigPath(c,'M4 -35L11 -50',null,'#cf82b0',5);for(let q=0;q<4;q++)rigOval(c,-8+q*5,1+(q%2)*3,2.3,2.3,'#725067',null)}
  c.restore()
 }
 // Torso garments with different silhouettes. Garment colours remain across every pose.
 const topFill=grad(c,95,280,205,390,[base,shade]);
 if(custom?.special){drawCostume42(c,custom,base,shade)}
 else if(style==='hoodie'){rigPath(c,'M99 280 Q109 263 133 269 L150 288 L167 269 Q191 263 201 280 L207 366 Q150 397 93 366Z',topFill);rigPath(c,'M107 278Q128 298 150 286Q172 298 193 278',null,rigInk,3);rigPath(c,'M138 289V314M162 289V314',null,'#fff0ed',3);rigPath(c,'M112 350Q150 341 188 350L181 366H119Z',shade,rigInk,2.5);rigAxolotl(c,150,326);rigRound(c,98,364,104,15,5,shade);rigRound(c,107,378,86,21,6,'#fff0df');rigPath(c,'M150 379V396',null,rigInk,2.6)}
 else if(style==='cardigan'){rigPath(c,'M99 280L128 270L150 292L172 270L201 280L205 377H95Z',topFill);rigPath(c,'M128 270L150 292L172 270L174 376H126Z','#fff1df');rigPath(c,'M150 298V374',null,shade,3);for(let i=0;i<4;i++)rigOval(c,162,305+i*17,3,3,'#e5b769',rigInk,1.4);rigPath(c,'M104 345H125M175 345H196',null,shade,3);rigRound(c,103,376,94,24,6,'#99accf');rigPath(c,'M150 378V398',null,rigInk,2.8)}
 else if(style==='dress'){rigPath(c,'M102 280L128 273Q150 294 172 273L198 280L189 338L224 401Q150 426 76 401L111 338Z',topFill);rigPath(c,'M111 338Q150 351 189 338',null,shade,5);rigFlower(c,150,310,9);for(let a of [-1,-.5,.5,1])rigPath(c,`M${150+a*25} 350L${150+a*55} 396`,null,shade,2.2);rigPath(c,'M84 396Q150 419 216 396',null,'#fff2ec',3)}
 else if(style==='overalls'){rigPath(c,'M100 280L128 272Q150 296 172 272L200 280L204 355H96Z','#fff0df');rigPath(c,'M111 279H127V309H173V279H189V351L204 388L154 399L150 378L146 399L96 388L111 351Z',topFill);rigOval(c,120,313,5,5,'#ffd481');rigOval(c,180,313,5,5,'#ffd481');rigRound(c,130,330,40,29,6,shade);rigHeart(c,150,343,8,'#fff0e2')}
 else if(style==='swimsuit'){rigPath(c,'M117 277L133 274Q150 294 167 274L183 277L190 346Q195 373 180 391H156L150 380L144 391H120Q105 373 110 346Z',topFill);for(let i=0;i<3;i++)rigFlower(c,130+i*20,330+(i%2)*17,8,'#fff1db');}
 else if(style==='apron'){rigPath(c,'M101 280L127 272Q150 295 173 272L199 280L201 367H99Z','#fff1de');rigRound(c,107,367,86,26,5,'#bbabd3');rigPath(c,'M117 276H132V308H168V276H183L186 343L209 392Q150 411 91 392L114 343Z',topFill);rigRound(c,128,347,44,31,7,'#fff0e5');rigHeart(c,150,362,10,base);}
 else if(style==='raincoat'){rigPath(c,'M100 279L128 269Q150 291 172 269L200 279L221 397Q150 419 79 397Z',topFill);rigPath(c,'M128 270L150 291L172 270M150 291V400',null,shade,4);for(let i=0;i<4;i++)rigOval(c,159,305+i*20,3.7,3.7,'#fff0bc');rigRound(c,98,346,34,25,8,shade);rigRound(c,168,346,34,25,8,shade);rigPath(c,'M86 393Q150 411 214 393',null,'#fff6e8',3)}
 else if(style==='pinafore'){rigPath(c,'M99 279L128 271Q150 294 172 271L201 279L205 367H95Z','#fff4e1');rigPath(c,'M116 276H130V308H170V276H184L189 339L220 406Q150 422 80 406L111 339Z',topFill);rigOval(c,124,309,4.7,4.7,'#ffd58f');rigOval(c,176,309,4.7,4.7,'#ffd58f');rigRound(c,132,324,36,28,7,shade);rigPath(c,'M88 401Q150 414 212 401',null,'#fff1ed',3)}
 else if(style==='tracksuit'){rigPath(c,'M100 279L128 271Q150 292 172 271L200 279L204 376H96Z',topFill);rigPath(c,'M150 288V376',null,'#fff6e9',3);rigPath(c,'M107 342H130M170 342H193',null,shade,4);rigRound(c,104,376,92,22,6,shade);rigPath(c,'M150 378V397',null,rigInk,2.5)}
 else if(style==='pyjamas'){rigPath(c,'M100 280L128 271L150 292L172 271L200 280L205 377H95Z',topFill);rigPath(c,'M128 272L150 292L172 272M150 292V377',null,rigInk,3);for(let i=0;i<4;i++)rigOval(c,158,306+16*i,3.2,3.2,'#ffdc97',rigInk,1.4);for(let i=0;i<5;i++)rigHeart(c,115+i%2*69,314+Math.floor(i/2)*22,5,'#fff2e6');}
 else {rigPath(c,'M99 280L128 272Q150 296 172 272L201 280L205 370Q150 392 95 370Z',topFill);rigFlower(c,150,327,16);rigRound(c,106,374,88,24,6,'#b3b8db');rigPath(c,'M150 376V395',null,rigInk,2.6)}
 if(custom&&!custom.special)outfitPattern(c,custom,base,shade);
 // Bag strap follows the torso. Hair/head is always above the garment.
 if(look.bag==='heart_bag'){rigPath(c,'M108 278L191 359',null,'#ae6da1',7);rigHeart(c,191,365,23,'#f4b6d1')}
 c.restore();
 c.save();c.translate(150,269);c.rotate(p.head);c.translate(-150,-269);if(lola)c.translate(stance35.headX,stance35.headY);let expression=opts.expression||(look.expression&&look.expression!=='auto'?look.expression:({dance:'excited',wave:'delighted',reach:'focused',sip:'happy',slide:'excited',swim:'happy',sit:'happy'}[pose]||'happy'));if(k==='ruby'&&expression==='happy'&&!engine.quiet){let blink=(engine.time+147)%4870;if(blink<55||blink>4815)expression='halfblink';else if(blink<135)expression='blink';else if(blink<195)expression='halfblink';}let faceKey='rig_head_'+k+(k==='ruby'?'_'+expression:'');if(!ASSET_MANIFEST[faceKey])faceKey='rig_head_'+k;engine.img(faceKey,0,0,300,340);if(accessoryById.has(look.head)){drawWardrobeHead(c,accessoryById.get(look.head))}else if(look.head==='flower')rigFlower(c,230,91,15,'#f8c5de');else if(look.head==='bow'){rigPath(c,'M236 85Q202 54 205 94Q204 116 236 96Q269 117 268 88Q266 54 236 85Z','#f5afd0');rigRound(c,230,83,12,14,5,'#ec8fbc')}else if(look.head){let v=look.head;let box=v==='bucket_hat'?[53,11,194,118]:v==='cat_ears'?[53,-1,194,107]:[27,73,246,160];engine.img(v,...box)}if(look.face==='sunglasses')engine.img('sunglasses',57,146,187,71);c.restore();c.restore();
 const actualH=h*(p.seat?.87:1);return{x:x-h*.30,y:y-actualH,w:h*.60,h:actualH,hands:sockets46(k,x,y,h,p,!!opts.flip,opts.angle||0),pose:p};
};

function drawCostume42(c,o,base,shade){
 const k=o.special,cream='#fff6e7',ink='#855e78',gold='#f6d291';
 const cloth=grad(c,100,276,115,139,[base,shade]),light=grad(c,100,276,115,139,[cream,base]);
 const body='M100 280Q116 270 130 273Q150 292 170 273Q184 270 200 280L204 365Q150 383 96 365Z';
 const skirt='M109 337Q150 346 191 337L223 407Q150 431 77 407Z';
 const shirt=()=>rigPath(c,body,cloth,ink,3);
 const bow=(x,y,col=cream)=>{rigPath(c,'M'+x+' '+y+'q-23 -19 -24 -1q0 15 24 5q24 10 24 -5q-1 -18 -24 1Z',col,ink,1.7);rigOval(c,x,y,4,5,gold,ink,1)};
 const collar=()=>{rigPath(c,'M126 273Q150 294 174 273L176 292L150 311L124 292Z',cream,ink,2);bow(150,303,base)};
 if(['fairy','princess','ballet','rainbow','ocean','strawberry','gingham'].includes(k)){
  rigPath(c,body,k==='gingham'?cream:cloth,ink,3);rigPath(c,skirt,cloth,ink,3);
  if(k==='fairy'){
   for(let i=0;i<5;i++){let x=82+i*27;rigPath(c,'M'+(x+16)+' 338Q'+(x+34)+' 362 '+(x+27)+' 396Q'+(x+12)+' 419 '+x+' 394Z',i%2?'#c5e2ba':'#f3b6d3',ink,1.7)}
   rigFlower(c,150,302,15,'#f6bbd3');bow(150,337,cream)
  }else if(k==='princess'){
   rigPath(c,'M111 337Q150 360 189 337L207 393Q150 414 93 393Z',light,ink,2.2);for(let j=-2;j<=2;j++)rigPath(c,'M'+(150+j*16)+' 350L'+(150+j*25)+' 397',null,shade,1.8);bow(150,337,gold);for(let j=0;j<5;j++)sparkle(c,106+j*22,385+(j%2)*11,5,gold)
  }else if(k==='ballet'){
   for(let i=0;i<3;i++){let yy=361+i*16;rigPath(c,'M'+(107-i*10)+' '+yy+'Q150 '+(yy+22)+' '+(193+i*10)+' '+yy+'L'+(204+i*8)+' '+(yy+13)+'Q150 '+(yy+37)+' '+(96-i*8)+' '+(yy+13)+'Z',i%2?base:'#ffe1ef',ink,1.7)}bow(150,337,cream)
  }else if(k==='rainbow'||k==='ocean'){
   let colors=k==='rainbow'?['#ed9dbd','#f5ce92','#f9e6a6','#b7d9bb','#a8c8e8','#c9a5df']:['#d6eefa','#9ad5dd','#77bfcf','#a1b7e3','#bea4e2'];
   c.save();c.clip(new Path2D(skirt));for(let i=0;i<colors.length;i++)rigPath(c,'M70 '+(341+i*14)+'Q150 '+(359+i*14)+' 230 '+(341+i*14),null,colors[i],16);c.restore();rigPath(c,skirt,null,ink,2);rigFlower(c,150,306,11,cream)
  }else{
   c.save();c.clip(new Path2D(skirt));for(let i=78;i<225;i+=23){c.fillStyle='#fff8ed55';c.fillRect(i,334,10,96)}for(let i=340;i<428;i+=23){c.fillStyle='#fff8ed55';c.fillRect(75,i,151,10)}c.restore();collar();bow(150,338,cream);
   if(k==='strawberry')for(let x of [115,150,185]){rigOval(c,x,382,8,10,'#ec7f9e',ink,1);rigPath(c,'M'+(x-6)+' 372l6 4 6 -4',null,'#83a97b',2.4)}
  }
 }else if(k==='denim'||k==='garden'){
  rigPath(c,body,cream,ink,3);rigPath(c,'M111 278H127V307H173V278H189V351L204 392L155 400L150 379L145 400L96 392L111 351Z',cloth,ink,3);
  for(let x of [120,180])rigOval(c,x,310,5,5,gold,ink,1.5);
  rigRound(c,125,329,50,35,8,shade,ink,1.5);rigFlower(c,150,346,9,cream);
  rigPath(c,'M111 368Q123 376 133 368M167 368Q177 376 189 368',null,cream,2.2)
 }else if(k==='sailor'||k==='skater'){
  shirt();rigPath(c,'M109 360L191 360L215 399Q150 412 85 399Z',k==='sailor'?'#879cc5':shade,ink,3);
  if(k==='sailor'){collar();for(let i=0;i<2;i++)rigPath(c,'M100 '+(384+i*7)+'Q150 '+(397+i*7)+' 200 '+(384+i*7),null,cream,3)}
  else{for(let i=0;i<3;i++)rigPath(c,'M105 '+(302+i*15)+'Q150 '+(312+i*15)+' 195 '+(302+i*15),null,cream,3);rigHeart(c,150,348,11,'#f4b3ce')}
 }else if(k==='chef'){
  rigPath(c,body,cream,ink,3);rigRound(c,103,367,94,30,5,'#c8add8',ink,2.2);
  rigPath(c,'M117 277H132V308H168V277H183L186 345L210 395Q150 415 90 395L114 345Z',cloth,ink,3);
  rigRound(c,120,350,60,32,8,'#fff3e8',ink,2);rigFlower(c,150,365,8,base);bow(150,342,gold)
 }else if(k==='wizard'){
  rigPath(c,body,cloth,ink,3);rigPath(c,'M126 274L100 283L78 409Q150 430 222 409L200 283L174 274L150 301Z',grad(c,78,280,144,140,['#bca3e9','#9271c2','#7662a9']),ink,3);
  rigPath(c,'M150 301V415M88 404Q150 422 212 404',null,gold,3);for(let i=0;i<8;i++)sparkle(c,105+i%3*42,321+Math.floor(i/3)*28,5+i%2*2,gold);rigOval(c,150,303,9,9,'#f7dfa3',ink,1.5)
 }else{
  shirt();rigRound(c,98,360,104,36,10,shade,ink,3);rigPath(c,'M150 290V390',null,cream,3);
  rigOval(c,150,335,31,35,k==='capy'?'#f1ca9d':cream,ink,1.6);
  if(k==='capy'){rigOval(c,141,329,4,4,'#865d47',null);rigOval(c,160,329,4,4,'#865d47',null);rigOval(c,150,343,6,4,'#865d47',null)}
  if(k==='axolotl'){rigOval(c,150,334,15,11,'#ed9cbd',ink,1);for(let side of [-1,1])for(let z=0;z<3;z++)rigOval(c,150+side*19,324+z*9,5,3,'#ee9fc8',ink,.8)}
  if(k==='bunny')rigHeart(c,150,334,15,'#edb4d1');
 }
}
function wardrobeThumb42(o,isHead=false){
 let cv=document.createElement('canvas');cv.width=240;cv.height=230;let c=cv.getContext('2d'),co=RIG_COLORS[o.color]||RIG_COLORS[0];
 c.save();if(isHead){c.translate(120,125);c.scale(.86,.86);c.translate(-150,-37);costumeHead42(c,o)}
 else{c.translate(120,118);c.scale(1.24,1.24);c.translate(-150,-348);
  if(['pyjamas','overalls'].includes(o.style)){rigRound(c,114,369,32,65,9,co[1],'#855e78',2);rigRound(c,154,369,32,65,9,co[1],'#855e78',2)}
  drawCostume42(c,o,co[1],co[2]);
 }
 c.restore();ASSET_MANIFEST[o.id]={file:o.id+'.png',size:[240,230]};BAY_EMBED[o.id]=cv.toDataURL('image/png');E.images.delete(o.id)
}
for(let o of newLooks)wardrobeThumb42(o);
for(let o of specialHeads)wardrobeThumb42(o,true);
B.wardrobe42={looks:newLooks,accessories:specialHeads,version:'Dressing 42'};
B.core46.wardrobePreview=function(id){
 let o=wardrobeById.get(id);if(!o)return null;
 let k='core46_preview_'+id;if(BAY_EMBED[k])return k;
 let cv=document.createElement('canvas');cv.width=360;cv.height=360;let c=cv.getContext('2d');
 let engine={ctx:c,time:0,quiet:true,img(){return true}};
 // A body-only preview comes from the same clothing renderer as Lola, not a generic clothing silhouette.
 c.save();c.translate(-8,-285);
 drawRig(engine,'ruby',180,650,605,{style:id,color:o.color,shoe:'sneakers'},{pose:'idle'});
 c.restore();ASSET_MANIFEST[k]={file:k+'.png',size:[360,360]};BAY_EMBED[k]=cv.toDataURL('image/png');E.images.delete(k);return k
};
function current(){return rigLook('ruby')}
let tab='New looks',page=0,history=[],drag=null;
function wear(type,id){
 let v=current();history.push({...v});if(history.length>40)history.shift();
 if(type==='outfit'){let o=wardrobeById.get(id);if(!o)return false;v.style=o.id;v.color=o.color;if(o.head)v.head='wd42head_'+o.head;else if(String(v.head||'').startsWith('wd42head_'))v.head=null}
 else if(type==='shoe'){if(id!=='bare'&&!shoeById.has(id))return false;v.shoe=id}
 else if(type==='head'){if(id!=null&&!accessoryById.has(id))return false;v.head=id}
 else if(type==='bag'){v.bag=id}
 else return false;
 saveData.wardrobe.ruby=v;save();if(E.scene?.id==='dressing')dressing.refresh();return true
}
function undo(){let v=history.pop();if(!v)return;saveData.wardrobe.ruby=v;save();dressing.refresh()}
const ghost=document.createElement('img');ghost.style.cssText='position:fixed;pointer-events:none;z-index:20000;width:112px;height:112px;object-fit:contain;transform:translate(-50%,-65%);filter:drop-shadow(0 4px 6px #80587455)';ghost.hidden=true;document.body.append(ghost);
function draggableTile(n,k,fn,drop){let b=tile(n,k,fn),a=null,mode='',skip=false;b.style.touchAction='none';b.dataset.wardrobe28=k;
 function clean(){a=null;mode='';ghost.hidden=true}
 b.addEventListener('pointerdown',e=>{if(e.button!=null&&e.button!==0)return;a={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!a||e.pointerId!==a.id)return;let dx=e.clientX-a.x,dy=e.clientY-a.y;if(!mode&&Math.hypot(dx,dy)>10){mode=Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<28?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=BAY_EMBED[k];ghost.hidden=false}}if(mode==='scroll')$('tray').scrollLeft=a.scroll-dx;else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!a||e.pointerId!==a.id)return;let d=mode==='drag',r=canvas.getBoundingClientRect(),p=E.coords(e);clean();if(d&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){drop(p);e.preventDefault()}});
 b.addEventListener('pointercancel',clean);b.addEventListener('lostpointercapture',clean);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b}
const outfitGroup=()=>tab==='Shoes'?shoes:tab==='Accessories'?accessories:outfits.filter(o=>o.group===tab);
function itemType(){return tab==='Shoes'?'shoe':tab==='Accessories'?'head':'outfit'}
const lolaTarget=p=>p.x>675&&p.x<1115&&p.y>170&&p.y<865;
const dressing={enter(){this.refresh()},exit(){drag=null;ghost.hidden=true},
 refresh(){let d=[button('Home',()=>go('housemap'),{icon:'⌂'}),...['New looks','Party dresses','Everyday','Sleepwear','Dress-up','Shoes','Accessories'].map(k=>button(k,()=>{tab=k;page=0;this.refresh()},{active:tab===k})),button('Undo',undo,{icon:'↶'})],t=[],type=itemType(),v=current(),key=type==='outfit'?v.style:type==='shoe'?v.shoe:v.head;
 for(let o of outfitGroup()){let visual=type==='outfit'?B.core46.wardrobePreview(o.id)||o.id:o.id,b=draggableTile(o.name,visual,()=>wear(type,o.id),p=>{if(lolaTarget(p))wear(type,o.id)});b.dataset.wardrobe28=o.id;if(o.id===key)b.setAttribute('aria-pressed','true');t.push(b)}
 if(tab==='Shoes')t.push(tile('Bare feet',null,()=>wear('shoe','bare'),'♡'));
 if(tab==='Accessories'){t.push(tile('No head accessory',null,()=>wear('head',null),'×'));for(let [k,n] of [['heart_bag','Heart bag'],['backpack','Backpack']])t.push(draggableTile(n,k,()=>wear('bag',k),p=>{if(lolaTarget(p))wear('bag',k)}));t.push(tile('No bag',null,()=>wear('bag',null),'×'))}
 controls('Lola’s Dressing Room',d,t)
 },
 draw(c){
  E.cover('room6_bedroom');c.fillStyle='#f2d8e726';c.fillRect(0,0,W,H);
  const gold='#d2ae91',ink='#a77e9e';
  // Angled wall panels and built-in wardrobes, with independently selectable clothes.
  function panel(p,col){let q=new Path2D(p);c.fillStyle=col;c.fill(q);c.strokeStyle=ink;c.lineWidth=3;c.stroke(q)}
  panel('M0 0L170 96V659L0 790Z',grad(c,0,0,170,0,['#ead3e8','#d5b4d7']));
  panel('M1672 0L1502 96V659L1672 790Z',grad(c,1502,0,170,0,['#d2acd1','#efd8e4']));
  oval(c,875,861,372,69,'#d8bbdf55');oval(c,875,846,345,57,'#fae5ea','#d9b5d8',4);
  rounded(c,102,150,532,650,38,grad(c,102,150,0,650,['#fff3e1','#e7c7cf']),'#b58ba3',5);
  rounded(c,127,185,482,585,24,'#d8b7ce','#b58ba3',3);
  for(let y of [206,452,733])rounded(c,142,y,452,14,6,'#efd7b9',gold,2);
  let shown=outfitGroup().slice(page*8,page*8+8),type=itemType();
  shown.forEach((o,i)=>{let x=142+i%4*113,y=i<4?230:469;
   if(type==='outfit'){c.strokeStyle='#c2997b';c.lineWidth=3;c.beginPath();c.moveTo(x+53,y);c.quadraticCurveTo(x+70,y-15,x+55,y-17);c.quadraticCurveTo(x+40,y-21,x+45,y-29);c.stroke()}
   E.contain(type==='outfit'?B.core46.wardrobePreview(o.id)||o.id:o.id,x+3,y,110,185);let use=()=>wear(type,o.id);
   E.hit('wardrobe28-rack-'+i,x,y,112,198,use,{start:p=>{drag={o,type,p}},move:(p,a)=>{if(a.moved)drag={o,type,p}},end:(p,a)=>{drag=null;if(a.moved&&lolaTarget(p))use()},cancel:()=>{drag=null}})
  });
  if(outfitGroup().length>8){let pg=Math.ceil(outfitGroup().length/8);rounded(c,152,738,120,38,16,'#fff5ea',ink,2);txt(c,'‹',212,756,32);E.hit('wardrobe28-prev',152,738,120,38,()=>{page=(page+pg-1)%pg});rounded(c,465,738,120,38,16,'#fff5ea',ink,2);txt(c,'›',525,756,32);E.hit('wardrobe28-next',465,738,120,38,()=>{page=(page+1)%pg})}
  // Tall arched mirror, warm light and a small vanity stool.
  let mirror=new Path2D('M1130 660V306Q1130 172 1325 172Q1520 172 1520 306V660Z');c.fillStyle=grad(c,1130,172,390,490,['#f7e7dc','#e3c1ca']);c.fill(mirror);c.strokeStyle='#bb929e';c.lineWidth=7;c.stroke(mirror);
  let glass=new Path2D('M1153 632V310Q1153 197 1325 197Q1497 197 1497 310V632Z');c.fillStyle=grad(c,1153,197,344,435,['#f4eef8','#dfd7ed','#fff8e9']);c.fill(glass);c.strokeStyle='#fff5e6';c.lineWidth=5;c.stroke(glass);
  c.save();c.clip(glass);c.globalAlpha=.52;drawRig(E,'ruby',1325,640,405,current(),{flip:true,pose:'idle'});c.restore();
  E.contain('catalog_0_4',1174,660,260,245);E.contain('approved_decor_1_09',1510,700,135,170);
  oval(c,875,841,107,17,'#75506e2a');
  drawRig(E,'ruby',875,825,645,current(),{pose:'idle',expression:'happy'});
  if(drag&&E.pointer?.moved)E.contain(drag.o.id,drag.p.x-67,drag.p.y-80,134,160)
 }
};
E.register('dressing',dressing);
const houseMap=E.scenes.get('housemap'),mapEnter=houseMap.enter.bind(houseMap);
houseMap.enter=function(){mapEnter();let b=button('Dressing room',()=>go('dressing'),{icon:'👗',aria:'Dressing room'});b.className='bb-suite-entry';b.style.cssText='right:15px;top:68px';$('overlay').append(b);$('tray').append(tile('Dressing room','wd28_dress_1',()=>go('dressing')))};
const oldRefresh=house.refresh.bind(house);
function tableCatalog(){
 let ds=[...defs.values()].filter(d=>ASSET_MANIFEST[d.key]&&d.cat!=='Archive'&&d.width<=245&&['Decor','Lights','Toys'].includes(d.cat)&&!R.isWall({key:d.key,w:d.width,layer:0})&&!/floor lamp|wall|hanging/i.test(d.name));
 let keys=['art_cupcake','art_cake','boba_pink','boba_mango','cake','bottle','notebook','camera','teddy','art_macarons'];
 for(let k of keys){let d=defs.get(k);if(!d&&ASSET_MANIFEST[k]){addDef(k,({art_macarons:'Macarons',boba_mango:'Mango boba',bottle:'Bottle',notebook:'Notebook'})[k]||k.replaceAll('_',' '),'Toys',100);d=defs.get(k)}if(d&&!ds.includes(d))ds.push(d)}
 return ds
}
function showTables(){house.category='TableThings';house.refresh()}
house.refresh=function(...args){
 let table=this.category==='TableThings';if(table)this.category='NewDecor';oldRefresh(...args);if(table)this.category='TableThings';
 const d=$('dock'),b=button('Dressing room',()=>go('dressing'),{icon:'👗',aria:'Dressing room'}),t=button('Table things',showTables,{icon:'✿',active:table,aria:'Table things'});d.insertBefore(t,d.children[3]||null);d.insertBefore(b,d.children[4]||null);
 if(table){$('bb-sub')?.replaceChildren();$('tray').replaceChildren(...tableCatalog().map(o=>draggableTile(o.name,o.key,()=>R.makeObject(o.key),p=>{if(E.scene===house)R.makeObject(o.key,p)})))}
};
B.wardrobe28={outfits,shoes,accessories,wear,open:()=>go('dressing'),tableCatalog};
if(E.scene===house)house.refresh();else if(E.scene===houseMap)houseMap.enter();
})();


/* WORLD 30 — direct, open-ended dollhouse play, character hands and real cupboard storage. */
(function(){
'use strict';
if(window.__bbWorld30)return;window.__bbWorld30=true;
const B=window.BobaBay,R=B.room24,app=$('app'),canvas=$('world'),stage=$('stage'),header=app.querySelector('.top');
saveData.world30=saveData.world30&&typeof saveData.world30==='object'?saveData.world30:{};
const model=saveData.world30;
if(!Array.isArray(model.pocket))model.pocket=[];
let play=model.play!==false,drawer=null,openCabinet=null,down=null,dragMoved=false,carryPoint=null;
const actor=o=>!!o&&(isPerson(o)||isPet(o)),name=o=>defs.get(o?.key)?.name||'';
const cabinet=o=>o&&!actor(o)&&/wardrobe|cupboard|dresser|drawers|cabinet|pantry|toy box|toy chest|fridge|storage box|storage unit|sideboard/i.test(name(o));
const seat=o=>o&&!actor(o)&&!R.isWall(o)&&defs.get(o.key)?.cat!=='Toys'&&/sofa|loveseat|armchair|chair|pouffe|stool|beanbag|bed|daybed|couch|nest|bench/i.test(name(o));
const prop=o=>!!o&&!actor(o)&&!R.isWall(o)&&!R.isFurniture(o)&&defs.get(o.key)?.cat!=='Rugs'&&o.w<=255;
const food=o=>/boba|drink|bottle|cupcake|cake|cookie|macaron|donut|doughnut|fruit|snack|milk|pearls|tea|juice/i.test(name(o))&&!/lamp|cart|display|machine|neon|ornament|cushion|pillow|plush|light|sign|picture|wall|figurine/i.test(name(o));
const current=id=>house.list().find(o=>o.id===id);
const roomStorage=()=>{let r=house.roomState();if(!r.world30Storage||typeof r.world30Storage!=='object'||Array.isArray(r.world30Storage))r.world30Storage={};return r.world30Storage};
const clampToRoom=p=>({x:clamp(p.x,85,W-85),y:clamp(p.y,480,H-25)});
/* HOME 48 — open actual illustrated furniture, independent shelf contents and bed care.
   Furniture pixels are cropped from the approved raster originals; existing room data remains valid. */
const cabinets48={
 approved33_f_03_01:{x:.145,y:.217,w:.72,h:.515,door:'pair',shelves:3,cols:3},
 approved33_f_04_03:{x:.085,y:.055,w:.83,h:.84,door:'fridge',shelves:3,cols:3},
 approved33_f_04_06:{x:.125,y:.155,w:.75,h:.58,door:'pair',shelves:3,cols:3},
 approved33_f_04_02:{x:.072,y:.48,w:.85,h:.386,door:'pair',shelves:2,cols:3},
 approved33_f_02_07:{x:.13,y:.50,w:.73,h:.35,door:'drawer',shelves:2,cols:2},
 approved33_f_02_08:{x:.10,y:.19,w:.80,h:.61,door:'drawer',shelves:3,cols:3},
 approved33_t_02_06:{x:.14,y:.25,w:.73,h:.56,door:'pair',shelves:2,cols:2},
 approved33_f_05_04:{x:.09,y:.39,w:.82,h:.40,door:'chest',shelves:1,cols:4}
};
const beds48={
 approved33_f_02_03:{u:.50,v:.31,foot:.82,face:.52,length:.61},
 approved33_f_02_04:{u:.36,v:.27,foot:.85,face:.34,length:.57},
 approved33_f_02_05:{u:.27,v:.59,foot:.68,face:.31,length:.65,side:true},
 approved33_f_02_06:{u:.40,v:.55,foot:.83,face:.32,length:.42}
};
let door48=null,doorAt48=0,openedHits48=[],storageDrag48=null,bedHits48=new Map();
const project48=(o,g,x,y)=>({x:o.x+(x-o.x)*g.sx,y:o.y+(x-o.x)*g.sh+(y-o.y)*g.sy});
function local48(o,p){let g=R.geometry(o),dx=(p.x-o.x)/g.sx;return{u:dx/o.w+.5,v:(p.y-o.y-dx*g.sh)/(g.sy*g.h)+1}}
function rect48(o,u,v,w,h){let g=R.geometry(o),pts=[[u,v],[u+w,v],[u+w,v+h],[u,v+h]].map(([x,y])=>project48(o,g,o.x-o.w/2+x*o.w,o.y-g.h+y*g.h));let xs=pts.map(q=>q.x),ys=pts.map(q=>q.y);return{x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)}}
function cabinetDrop48(p){let o=current(openCabinet),q=o&&cabinets48[o.key];if(!q||!p)return false;let v=local48(o,p);return v.u>q.x-.09&&v.u<q.x+q.w+.09&&v.v>q.y-.12&&v.v<q.y+q.h+.10}
function seedFridge48(o){
 let st=roomStorage();if(o.key!=='approved33_f_04_03'||Object.hasOwn(st,o.id))return;
 house.snapshot();st[o.id]=[];
 const items=[['art_drink_strawberry','Strawberry boba',68],['art_drink_taro','Taro boba',68],['art_cupcake','Cupcake',94],['art_macarons','Macarons',100]];
 for(let [k,n,w] of items){if(!ASSET_MANIFEST[k])continue;if(!defs.has(k))addDef(k,n,'Toys',w);st[o.id].push({id:objUid(),key:k,x:o.x,y:o.y,w:Math.min(w,defs.get(k).width),layer:0,angle:0,flip:false,surface:'floor'})}
 save()
}
function cabinetArt48(c,o,x,y,w,h){
 const q=cabinets48[o.key],im=E.load(o.key);if(!q||!im.complete||!im.naturalWidth)return;
 const t=E.quiet?1:ease(clamp((E.time-doorAt48)/230,0,1));if(t<.02)return;
 const g=R.geometry(o),sx=x+q.x*w,sy=y+q.y*h,sw=q.w*w,sh=q.h*h;
 c.save();c.translate(o.x,o.y);c.transform(g.sx,g.sh,0,g.sy,0,0);c.translate(-o.x,-o.y);
 // Use the original painted door pixels as the moving front panels. The shadowed cavity
 // and shelves are drawn behind them, and all stored props remain separate sprites.
 const trim=q.door==='fridge'?'#d8a7a9':'#b98db5';
 rounded(c,sx,sy,sw,sh,Math.max(4,sw*.035),grad(c,sx,sy,sw*.45,sh,['#89637f','#c6a8c5','#ead5d8']),trim,Math.max(2,w*.009));
 c.save();c.beginPath();c.rect(sx+3,sy+3,sw-6,sh-6);c.clip();
 let rows=q.shelves,cols=q.cols,rowH=sh/rows,items=storageItems(o.id);
 for(let i=1;i<=rows;i++){let yy=sy+i*rowH;rounded(c,sx+4,yy-Math.max(5,h*.017),sw-8,Math.max(5,h*.017),3,grad(c,sx,yy,0,8,['#fff3df','#c79bad']),'#c79bad',1)}
 // All stored items are visible in the room, with overflow still reachable in the tray.
 for(let i=0;i<Math.min(items.length,rows*cols);i++){let item=items[i],ix=i%cols,iy=Math.floor(i/cols),cw=(sw-12)/cols,px=sx+6+ix*cw,py=sy+iy*rowH,iw=cw*.88,ih=rowH*.78;
  E.contain(item.key,px+(cw-iw)/2,py+rowH-ih-8,iw,ih);
  if(t>.83){let rect=rect48(o,(px-x)/w,(py-y)/h,cw/w,rowH/h);openedHits48.push({id:'home48-slot-'+o.id+'-'+item.id,...rect,action:()=>{let n=storageItems(o.id).findIndex(v=>v.id===item.id);if(n>=0)takeOut(o.id,n)},drag:{
   start:p=>{storageDrag48={id:item.id,key:item.key,p}},move:(p,a)=>{if(a.moved&&storageDrag48)storageDrag48.p=p},end:(p,a)=>{storageDrag48=null;if(a.moved&&!cabinetDrop48(p)){let n=storageItems(o.id).findIndex(v=>v.id===item.id);if(n>=0)takeOut(o.id,n,p)}},cancel:()=>{storageDrag48=null}}})}
 }
 c.restore();
 const crop=(u,v,du,dv,dx,dy,dw,dh)=>{c.drawImage(im,u*im.naturalWidth,v*im.naturalHeight,du*im.naturalWidth,dv*im.naturalHeight,dx,dy,dw,dh)};
 const compress=1-.84*t;
 if(q.door==='pair'){
  const half=sw/2,dw=half*compress;
  crop(q.x,q.y,q.w/2,q.h,sx,sy,dw,sh);
  crop(q.x+q.w/2,q.y,q.w/2,q.h,sx+sw-dw,sy,dw,sh);
  if(t>.5){rounded(c,sx+dw-2,sy,4,sh,2,'#aa7d9d');rounded(c,sx+sw-dw-2,sy,4,sh,2,'#aa7d9d')}
 }else if(q.door==='fridge'){
  for(let [v,hh] of [[0,.47],[.47,.53]])crop(q.x,q.y+q.h*v,q.w,q.h*hh,sx+sw*(1-compress),sy+sh*v,sw*compress,sh*hh);
 }else if(q.door==='drawer'){
  for(let i=0;i<rows;i++){let yy=sy+i*rowH;crop(q.x,q.y+q.h*i/rows,q.w,q.h/rows,sx,yy+rowH*(1-compress),sw,rowH*compress)}
 }else crop(q.x,q.y,q.w,q.h,sx,sy,sw,sh*compress);
 c.restore()
}
function bedLayout48(o,a){
 let q=beds48[o.key],g=R.geometry(o),h=g.h,w=o.w,x=o.x-w/2,y=o.y-h,top=a.seat33?.bunk==='top',u=q.u;
 if(o.key==='approved33_f_02_04'&&a.seat33?.u>0)u=.65;
 let v=top?.20:q.v,foot=top?.31:q.foot,headW=w*q.face;
 let hp=project48(o,g,x+w*u,y+h*v),fp=project48(o,g,x+w*(q.side?.75:u),y+h*foot);
 let hw=headW*g.sx,hh=hw*1.13,bodyH=Math.min(h*g.sy*q.length,w*g.sx*(q.side?.67:.95));
 return{head:hp,foot:fp,hw,hh,bodyH,side:!!q.side}
}
function lieAt48(a,o,p,record=true){
 if(!actor(a)||!beds48[o?.key]||!house.list().includes(a)||!house.list().includes(o))return false;
 if(record)house.snapshot();
 for(let v of house.list().filter(v=>v.heldBy===a.id)){delete v.heldBy;delete v.hand;R.fitFloor(v,o.x+o.w*.55,o.y+25,false)}
 house.motion.delete(a.id);let q=p?local48(o,p):{u:.5,v:.65};
 a.seat33={id:o.id,kind:'bed',u:clamp(q.u-.5,-.32,.32),tucked:true,bunk:o.key==='approved33_f_02_05'&&q.v<.42?'top':'bottom'};
 delete a.heldBy;delete a.hand;house.selected=a.id;syncSeats();syncHeld();save();house.refresh(false);return true
}
function tuck48(a,on){
 if(!a?.seat33||a.seat33.kind!=='bed'||!current(a.seat33.id))return false;
 house.snapshot();a.seat33.tucked=on==null?!a.seat33.tucked:!!on;save();house.refresh(false);return true
}
function wake48(a){
 if(!a?.seat33||a.seat33.kind!=='bed')return false;house.snapshot();let o=current(a.seat33.id);
 delete a.seat33;house.poses.delete(a.id);house.motion.delete(a.id);
 R.fitFloor(a,o?o.x+o.w*.58:a.x,o?o.y+18:a.y,false);house.selected=a.id;syncHeld();save();house.refresh(false);return true
}
function sleepingArt48(c,a,o,oldRig,look,opts){
 let z=bedLayout48(o,a),key=a.key==='ruby'?'rig_head_ruby_sleepy':'rig_head_'+a.key;
 if(a.seat33.tucked&&ASSET_MANIFEST[key]){
  let im=E.load(key),hh=z.hw*(im.naturalHeight&&im.naturalWidth?im.naturalHeight/im.naturalWidth:1.13);
  c.save();c.translate(z.head.x,z.head.y);if(z.side)c.rotate(-Math.PI/2);
  E.contain(key,-z.hw/2,-hh/2,z.hw,hh);c.restore();
  let bounds={x:z.head.x-z.hw*.66,y:z.head.y-hh*.66,w:z.hw*1.32,h:hh*1.32};
  bedHits48.set(a.id,bounds);return bounds
 }
 const bh=Math.max(55,z.bodyH),fx=z.foot.x,fy=z.foot.y;
 oldRig(E,a.key,fx,fy,bh,look,{...opts,pose:'idle',pose46:B.core46.pose('idle',0,true,a.key),expression:'sleepy',angle:z.side?-Math.PI/2:0,flip:false,hands46:[]});
 let bounds=z.side?{x:fx-bh,y:fy-bh*.35,w:bh,h:bh*.7}:{x:fx-bh*.35,y:fy-bh,w:bh*.7,h:bh};
 bedHits48.set(a.id,bounds);return bounds
}

const css=document.createElement('style');
css.textContent=
'#app.bb-world30-play .top{height:62px;flex-basis:62px;gap:5px;padding:2px 5px}'+
'#app.bb-world30-play #dock,#app.bb-world30-play #bb-sub,#app.bb-world30-play #bb-premium-carousel{display:none!important}'+
'#app.bb-world30-play #stage{max-height:calc(100dvh - 85px);border-radius:19px;flex-shrink:0}'+
'#app.bb-world30-play #overlay>.bb-tools,#app.bb-world30-play #overlay>.room24-tools,#app.bb-world30-play #overlay>#bb-direct-basket{display:none!important}'+
'#bb-world30-quick{display:flex;align-items:center;gap:5px;min-width:0;margin-left:auto;flex:1 1 auto;justify-content:flex-end}'+
'#bb-world30-quick .bb-world30-control{display:inline-flex;align-items:center;justify-content:center;flex-direction:column;min-height:46px;min-width:62px;border:1px solid #e8ccd9;background:#fff7ef;color:#946078;border-radius:17px;font-size:11px;font-weight:850;gap:0;box-shadow:0 2px 4px #8f607c20;padding:4px 7px;flex-shrink:0}'+
'#bb-world30-quick .bb-world30-control .ico{font-size:22px;line-height:1}#bb-world30-quick[hidden]{display:none}'+
'#bb-world30-quick .bb-world30-control[aria-pressed=true]{background:#e5c9eb!important;border-color:#c59acc!important}'+
'#bb-world30-drawer,#bb-world30-storage{position:absolute;z-index:22;pointer-events:auto;display:flex;flex-direction:column;background:linear-gradient(160deg,#fff8edfa,#f2dfeefb);border:2px solid #dcb9d7;border-radius:22px;box-shadow:0 5px 15px #8b5b802d;padding:8px;gap:6px;backdrop-filter:blur(6px)}'+
'#bb-world30-drawer{bottom:9px;left:50%;transform:translateX(-50%);width:min(94%,1050px);max-height:42%;overflow:hidden}'+
'#bb-world30-drawer[hidden],#bb-world30-storage[hidden]{display:none!important}'+
'.world30-panelhead{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:34px;padding:0 6px;color:#966380;font-weight:900;font-size:14px}'+
'.world30-close{width:35px;height:35px;min-width:35px;background:#fff7ed;border:1px solid #e1bfd5;border-radius:50%;font-size:23px;color:#a57493}'+
'.world30-list{display:flex;gap:7px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;min-height:73px;padding:1px 3px 4px}'+
'.world30-list .tile{width:89px;min-width:89px;height:77px;min-height:77px;background:linear-gradient(#fffaf3,#f7e5ec);border:1px solid #e8cbd8;border-radius:17px;box-shadow:0 2px 4px #9e71861e;touch-action:none}'+
'.world30-list .tile img{width:71px;height:52px;object-fit:contain;pointer-events:none}'+
'.world30-list .tile span{font-size:10px;line-height:1.05;color:#986780}'+
'#bb-world30-storage{right:10px;top:9px;width:min(43%,380px);max-height:75%;overflow:auto}'+
'#bb-world30-storage .world30-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-height:100px;padding:6px;border-radius:13px;background:linear-gradient(#dfb6ce,#f2d8d7);border:2px solid #cda4c0;box-shadow:inset 0 0 10px #94688028}'+
'#bb-world30-storage .world30-grid .tile{width:100%;height:65px;min-height:65px;background:#fff7ebaa;border:1px solid #e4cad8;border-radius:12px;box-shadow:0 2px 0 #bd91ae;touch-action:none}'+
'#bb-world30-storage .world30-grid .tile img{max-width:90%;max-height:47px;object-fit:contain}'+
'.world30-slot{height:65px;border:1px dashed #fff6e5bb;border-radius:12px;background:#fff7ed33}'+
'.world30-take{min-height:35px;padding:6px 10px;border-radius:13px;background:#fff4ed;border:1px solid #d9b1cf;font-size:12px;font-weight:800;color:#976583;white-space:nowrap}'+
'.world30-ghost{position:fixed;pointer-events:none;z-index:21000;transform:translate(-50%,-60%);width:112px;height:120px;object-fit:contain;filter:drop-shadow(0 5px 6px #80526c55)}'+
'@media(max-width:760px){#bb-world30-quick{gap:3px}#bb-world30-quick .bb-world30-control{min-width:43px;font-size:9px;min-height:39px;padding:3px 5px}#bb-world30-quick .bb-world30-control .ico{font-size:18px}#app.bb-world30-play .top{height:53px;flex-basis:53px}#bb-world30-drawer{max-height:56%;padding:5px;bottom:4px}#bb-world30-drawer .world30-list .tile{width:66px;min-width:66px;height:65px;min-height:65px}#bb-world30-drawer .world30-list .tile img{width:53px;height:41px}#bb-world30-storage{width:39%;padding:4px;top:4px;right:4px}#bb-world30-storage .world30-grid{gap:3px;padding:3px}#bb-world30-storage .world30-grid .tile,.world30-slot{height:45px;min-height:45px}#bb-world30-storage .world30-grid .tile img{max-height:31px} .world30-panelhead{min-height:25px;font-size:11px}.world30-close{width:28px;height:28px;min-width:28px;font-size:19px}}';
document.head.append(css);
const quick=document.createElement('div');quick.id='bb-world30-quick';quick.hidden=true;
header.insertBefore(quick,$('quiet'));
const drawerEl=document.createElement('section');drawerEl.id='bb-world30-drawer';drawerEl.hidden=true;drawerEl.setAttribute('aria-label','Play inventory');stage.append(drawerEl);
const storageEl=document.createElement('section');storageEl.id='bb-world30-storage';storageEl.hidden=true;storageEl.setAttribute('aria-label','Open cupboard');stage.append(storageEl);
function inside(e,el){if(!el||el.hidden)return false;let r=el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
function screenPoint(e){let r=canvas.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return null;let p=E.coords(e);return p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H?p:null}
function closeDrawer(){drawer=null;drawerEl.hidden=true;drawerEl.replaceChildren();syncUI()}
function closeStorage(){openCabinet=null;door48=null;storageDrag48=null;storageEl.hidden=true;storageEl.classList.remove('bb-inline48');storageEl.replaceChildren()}
function setPlay(on){play=!!on;model.play=play;closeStorage();drawer=null;drawerEl.hidden=true;save();if(E.scene===house){house.selected=null;house.refresh()}syncUI();return play}
function tiny(n,ico,fn,active=false){let b=button(n,fn,{icon:ico,active,aria:n});b.className='bb-world30-control';return b}
let lastUI='';
function syncUI(){
 let home=E.scene===house;
 app.classList.toggle('bb-world30-play',home&&play);
 quick.hidden=!home;
 if(!home){lastUI='';quick.replaceChildren();drawerEl.hidden=true;storageEl.hidden=true;return}
 const state=[play,drawer,model.pocket.length,house.room].join('|');
 if(state===lastUI)return;
 lastUI=state;
 if(play){quick.replaceChildren(tiny('Rooms','⌂',()=>go('housemap')),tiny('Friends','♡',()=>showDrawer('friends'),drawer==='friends'),tiny('Things','✿',()=>showDrawer('things'),drawer==='things'),tiny('Decorate','▤',()=>setPlay(false)))}
 else quick.replaceChildren(tiny('Play','▶',()=>setPlay(true),true));
 E.resize()
}
function panelHeader(title,close){let row=document.createElement('div');row.className='world30-panelhead';let label=document.createElement('span');label.textContent=title;let b=button('',close,{aria:'Close '+title});b.className='world30-close';b.textContent='×';row.append(label,b);return row}
function wire(b,key,drop,click){
 let start=null,mode='',ghost=null,skip=false;
 function clean(){start=null;mode='';ghost?.remove();ghost=null}
 b.style.touchAction='none';
 b.addEventListener('pointerdown',e=>{if(e.button!=null&&e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:b.parentElement?.scrollLeft||0};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>9){mode=b.parentElement?.classList.contains('world30-list')&&Math.abs(dx)>Math.abs(dy)*1.8&&Math.abs(dy)<24?'scroll':'drag';skip=true;if(mode==='drag'){ghost=document.createElement('img');ghost.className='world30-ghost';ghost.src=BAY_EMBED[key]||'assets/'+ASSET_MANIFEST[key]?.file;document.body.append(ghost)}}if(mode==='scroll')b.parentElement.scrollLeft=start.scroll-dx;else if(ghost){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;let d=mode==='drag',p=screenPoint(e);clean();if(d&&p){drop(p);e.preventDefault()}});
 b.addEventListener('pointercancel',clean);b.addEventListener('lostpointercapture',clean);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 if(click)b.onclick=click;return b
}
const renderedPose46=new Map();
function poseFor46(a){let m=house.motion.get(a.id),pose=m?.kind||house.poses.get(a.id)||'idle',hands=house.list().filter(o=>o.heldBy===a.id).map(o=>o.hand===-1?0:1).sort();if(hands.length&&pose==='idle')pose='carry';if(a.seat33&&pose==='carry')pose='sit';let time=m?E.time-m.start:E.time;let p=B.core46.pose(pose,time,E.quiet,a.key,hands,'home:'+house.room+':'+a.id);return{pose,p,hands}}
function syncHeld(){
 const list=house.list();renderedPose46.clear();
 for(let o of list){if(!o.heldBy)continue;let a=list.find(v=>v.id===o.heldBy&&actor(v));
  if(!a){delete o.heldBy;delete o.hand;R.fitFloor(o,o.x,o.y,false);continue}
  if(o.parentId){delete o.parentId;delete o.attachU;delete o.attachV}
  let hh=objectHeight(a),g=a.flip?-1:1,dir=(o.hand===-1?-1:1)*g;
  if(isPerson(a)&&hasRig(a.key)){let q=renderedPose46.get(a.id)||poseFor46(a);renderedPose46.set(a.id,q);let at=B.core46.sockets(a.key,a.x,a.y,hh,q.p,!!a.flip)[o.hand===-1?0:1];o.x=at.x;o.y=at.y+objectHeight(o)*.42}else{o.x=a.x+dir*hh*.175;o.y=a.y-hh*.225}o.surface='held';o.layer=(a.layer||0)+(a.y-o.y)/1000+.085;
 }
}
function hold(o,a,hand=1,record=true){
 if(!prop(o)||!actor(a)||o===a||!house.list().includes(o)||!house.list().includes(a))return false;
 if(record)house.snapshot();
 let occupied=house.list().find(v=>v!==o&&v.heldBy===a.id&&v.hand===hand);
 if(occupied){delete occupied.heldBy;delete occupied.hand;R.fitFloor(occupied,a.x+hand*100,a.y+30,false)}
 delete o.parentId;delete o.attachU;delete o.attachV;
 o.heldBy=a.id;o.hand=hand;o.surface='held';syncHeld();save();return true
}
function releaseProp(o,p,record=true){
 if(!o||!o.heldBy)return false;if(record)house.snapshot();delete o.heldBy;delete o.hand;
 R.placeAt(o,p||{x:o.x,y:o.y+120});R.syncAll();save();return true
}
function personAt(p,exclude){let best=null;
 for(let a of house.list()){if(a===exclude||!actor(a))continue;let h=objectHeight(a),w=isPerson(a)?h*.62:a.w;let dx=Math.abs(a.x-p.x),dy=Math.abs((a.y-h*.43)-p.y);if(dx<w*.55+32&&dy<h*.49+26){let score=dx+dy*.55;if(!best||score<best.score)best={a,score,hand:(p.x<a.x?-1:1)*(a.flip?-1:1)}}}return best
}
function interactFood(o,a){
 if(!food(o)||!actor(a))return;
 if(isPet(a)){house.feed(a);return}
 house.gesture(a,'sip');
}
function applyDrop(o,p){
 if(!o||!p)return false;
 if(prop(o)){let t=personAt(p,o);if(t){hold(o,t.a,t.hand,false);if(food(o)&&p.y<t.a.y-objectHeight(t.a)*.43)interactFood(o,t.a);return true}}
 return false
}
function addThing(key,p){if(E.scene!==house||!defs.has(key))return null;
 let o=R.makeObject(key,p);if(o&&p)applyDrop(o,p);syncHeld();house.refresh();return o
}
function take(a){
 if(!actor(a)||!house.list().includes(a)||model.pocket.length>=12)return false;
 let list=house.list(),items=list.filter(o=>o.heldBy===a.id).map(o=>({...o}));
 model.pocket.push({actor:{...a},items});for(let o of list.filter(o=>o===a||o.heldBy===a.id))list.splice(list.indexOf(o),1);
 house.selected=null;house.motion.delete(a.id);house.poses.delete(a.id);save();house.refresh();if(drawer==='friends')renderDrawer();return true
}
function put(i,p){
 let entry=model.pocket[i];if(!entry||!actor(entry.actor)||house.list().length+entry.items.length>=80)return null;
 let list=house.list(),a={...entry.actor},pt=clampToRoom(p||{x:835,y:840});
 if(list.some(o=>o.id===a.id))a.id=objUid();
 let oldId=entry.actor.id;delete a.parentId;delete a.heldBy;delete a.seat33;R.fitFloor(a,pt.x,pt.y,false);
 list.push(a);for(let old of entry.items||[]){if(!defs.has(old.key))continue;let o={...old};if(list.some(q=>q.id===o.id))o.id=objUid();o.heldBy=a.id;list.push(o)}
 model.pocket.splice(i,1);house.selected=a.id;syncHeld();save();house.refresh();if(drawer==='friends')renderDrawer();return a
}
function spawnActor(k,p){
 let existing=house.list().find(o=>actor(o)&&o.key===k);
 if(existing){if(p){house.snapshot();let q=clampToRoom(p);existing.x=q.x;existing.y=q.y;house.poses.delete(existing.id);syncHeld();save()}house.selected=existing.id;house.refresh();return existing}
 return addThing(k,p)
}
function showDrawer(k){if(drawer===k){closeDrawer();return}closeStorage();drawer=k;renderDrawer();syncUI()}
function renderDrawer(){
 if(!play||E.scene!==house||!drawer){drawerEl.hidden=true;return}
 drawerEl.hidden=false;let row=panelHeader(drawer==='friends'?'Friends':'Things to play with',closeDrawer),list=document.createElement('div');list.className='world30-list';
 if(drawer==='friends'){
  let a=house.selectedObj;if(actor(a)){let b=button('Take along',()=>{take(a);renderDrawer()},{icon:'♡'});b.className='world30-take';row.insertBefore(b,row.lastElementChild)}
  model.pocket.forEach((e,i)=>{let key=e.actor.key,b=tile((defs.get(key)?.name||'Friend')+' · with you',key,()=>put(i));list.append(wire(b,key,p=>put(i,p)))});
  for(let d of defs.values())if((d.cat==='People'||d.cat==='Pets')&&ASSET_MANIFEST[d.key]&&!/^classic_/.test(d.key)){let b=tile(d.name,d.key,()=>spawnActor(d.key));list.append(wire(b,d.key,p=>spawnActor(d.key,p)))}
 }else{
  let ds=B.wardrobe28?.tableCatalog?.()||[],featured=['art_drink_strawberry','art_drink_taro','art_drink_matcha','art_cupcake','art_donut','art_cake','art_macarons','bottle','teddy','toy_train','camera','notebook','bubble_wand','boba_pink','approved_decor_3_09','approved_decor_3_14'];
  for(let k of featured){if(!defs.has(k)&&ASSET_MANIFEST[k])addDef(k,({art_drink_strawberry:'Strawberry boba',art_drink_taro:'Taro boba',art_drink_matcha:'Matcha boba',art_cupcake:'Cupcake',art_donut:'Doughnut',art_cake:'Cake',art_macarons:'Macarons',bubble_wand:'Bubble wand'})[k]||k.replaceAll('_',' '),'Toys',105);let d=defs.get(k);if(d&&!ds.some(x=>x.key===k))ds.unshift(d)}
  ds=[...ds].sort((a,b)=>{let i=featured.indexOf(a.key),j=featured.indexOf(b.key);return(i<0?999:i)-(j<0?999:j)});
  for(let d of ds){if(!ASSET_MANIFEST[d.key])continue;let b=tile(d.name,d.key,()=>addThing(d.key));list.append(wire(b,d.key,p=>addThing(d.key,p)))}
 }
 drawerEl.replaceChildren(row,list)
}
function storageItems(id){let st=roomStorage();if(!Array.isArray(st[id]))st[id]=[];return st[id]}
function repairStorage(){
 let st=house.roomState().world30Storage;if(!st||typeof st!=='object')return;
 for(let [id,items] of Object.entries(st)){if(current(id)||!Array.isArray(items))continue;for(let o of items){if(!defs.has(o.key))continue;delete o.heldBy;delete o.hand;delete o.parentId;delete o.attachU;delete o.attachV;R.fitFloor(o,clamp(o.x,100,W-100),clamp(o.y,720,H-20),false);if(!current(o.id))house.list().push(o)}delete st[id]}
}
function cabinetOpen(o){
 if(!cabinet(o)||!house.list().includes(o))return false;
 if(openCabinet===o.id){closeStorage();return true}drawer=null;drawerEl.hidden=true;openCabinet=o.id;door48=o.id;doorAt48=E.time;seedFridge48(o);renderStorage();syncUI();return true
}
function storeIn(o,id=openCabinet){
 let target=current(id);if(!cabinet(target)||!prop(o)||!house.list().includes(o)||storageItems(id).length>=12)return false;
 house.snapshot();let a={...o};delete a.heldBy;delete a.hand;delete a.parentId;delete a.attachU;delete a.attachV;storageItems(id).push(a);
 house.list().splice(house.list().indexOf(o),1);house.selected=null;save();house.refresh();renderStorage();return true
}
function takeOut(id,i,p){
 let target=current(id),items=storageItems(id),o=items[i];if(!target||!o||house.list().length>=80)return null;
 house.snapshot();items.splice(i,1);if(current(o.id))o.id=objUid();house.list().push(o);
 R.placeAt(o,p||{x:target.x+target.w*.6,y:Math.min(H-20,target.y+90)});applyDrop(o,p);house.selected=o.id;syncHeld();save();house.refresh();renderStorage();return o
}
function renderStorage(){
 let o=current(openCabinet);if(!play||E.scene!==house||!cabinet(o)){closeStorage();return}
 storageEl.hidden=false;storageEl.classList.toggle('bb-inline48',!!cabinets48[o.key]);let grid=document.createElement('div');grid.className='world30-grid';let items=storageItems(o.id);
 items.forEach((q,i)=>{let b=tile(name(q)||'Item',q.key,()=>takeOut(o.id,i));grid.append(wire(b,q.key,p=>takeOut(o.id,i,p)))});
 for(let i=items.length;i<(cabinets48[o.key]?Math.max(3,items.length):Math.max(6,Math.ceil(items.length/3)*3));i++){let slot=document.createElement('div');slot.className='world30-slot';grid.append(slot)}
 storageEl.replaceChildren(panelHeader(name(o)||'Cupboard',closeStorage),grid)
}
function syncSeats(){
 for(let a of house.list()){
  if(!actor(a)||!a.seat33)continue;
  const o=current(a.seat33.id);
  if(!seat(o)){delete a.seat33;a.layer=0;house.poses.delete(a.id);continue}
  if(a.seat33.kind==='bed'&&beds48[o.key]){let z=bedLayout48(o,a);a.x=z.foot.x;a.y=z.foot.y;a.layer=(o.layer||0)+(o.y-a.y)/1000+.060;house.poses.set(a.id,isPerson(a)?'sleep':'rest');continue}
  const g=R.geometry(o),n=name(o),d=defs.get(o.key);
  const ratio=d?.seat33??(/hanging chair/i.test(n)?.38:/bed|daybed/i.test(n)?.31:/stool|pouffe|beanbag/i.test(n)?.57:.30);
  const u=clamp(Number(a.seat33.u)||0,-.34,.34),offset=u*o.w;
  a.x=o.x+offset*g.sx;
  let cushion=o.y-g.h*g.sy*ratio+offset*g.sh;
  a.y=clamp(cushion+(isPerson(a)?objectHeight(a)*.222:6),340,H-12);
  a.layer=(o.layer||0)+(o.y-a.y)/1000+.045;
  house.poses.set(a.id,isPerson(a)?'sit':'rest');
 }
}
function sitAt(a,o,p){
 if(!actor(a)||!seat(o)||!house.list().includes(a)||!house.list().includes(o))return false;
 if(isPerson(a)&&beds48[o.key])return lieAt48(a,o,p);
 house.snapshot();house.motion.delete(a.id);
 let g=R.geometry(o),u=p?clamp((p.x-o.x)/(g.sx*o.w),-.32,.32):0;
 a.seat33={id:o.id,u};delete a.heldBy;delete a.hand;
 syncSeats();syncHeld();save();return true
}
function seatAt(p,a){let best=null;for(let o of house.list()){if(o===a||!seat(o))continue;if(isPerson(a)&&beds48[o.key]){let q=local48(o,p);if(q.u>.05&&q.u<.95&&q.v>.14&&q.v<.94){let score=Math.abs(q.u-.5)*o.w+Math.abs(q.v-.5)*objectHeight(o)*.25;if(!best||score<best.score)best={o,score};continue}}let g=R.geometry(o);if(!g)continue;let dx=Math.abs(p.x-o.x),dy=Math.abs(p.y-(o.y-g.h*g.sy*.36));if(dx<g.w*g.sx*.49+28&&dy<g.h*g.sy*.50+30){let score=dx+dy;if(!best||score<best.score)best={o,score}}}return best?.o}
const oldDraw=house.draw.bind(house),oldRefresh=house.refresh.bind(house),oldEnter=house.enter.bind(house),oldExit=house.exit.bind(house);
house.draw=function(c){
 syncSeats();syncHeld();let oldRig=drawRig,oldImg=E.img;openedHits48=[];bedHits48.clear();
 E.img=function(k,x,y,w,h,opts={}){let v=oldImg.call(this,k,x,y,w,h,opts),o=current(openCabinet);if(o&&play&&cabinets48[o.key]&&k===o.key&&Math.abs(x+w/2-o.x)<3&&Math.abs(y+h-o.y)<4)cabinetArt48(c,o,x,y,w,h);return v};
 // Match each rendered character to the exact frame used by its held items.
 drawRig=function(engine,k,x,y,hh,look,opts={}){
  let a=house.list().find(v=>isPerson(v)&&v.key===k&&Math.abs(v.x-x)<1&&Math.abs(v.y-y)<1);
  if(a){let bed=a.seat33?.kind==='bed'&&current(a.seat33.id);if(bed&&beds48[bed.key])return sleepingArt48(c,a,bed,oldRig,look,opts);let q=renderedPose46.get(a.id)||poseFor46(a);return oldRig(engine,k,x,y,hh,look,{...opts,pose:q.pose,pose46:q.p,hands46:q.hands})}
  return oldRig(engine,k,x,y,hh,look,opts)
 };
 try{oldDraw(c)}finally{drawRig=oldRig;E.img=oldImg}
 for(let h of E.hits){let rect=bedHits48.get(h.id);if(rect)Object.assign(h,rect)}
 for(let h of openedHits48)E.hits.push(h);
 if(storageDrag48&&E.pointer?.moved)E.contain(storageDrag48.key,storageDrag48.p.x-45,storageDrag48.p.y-58,90,105)
};
B.core46.homePose=poseFor46;
house.refresh=function(...args){repairStorage();oldRefresh(...args);syncUI();if(play&&drawer==='friends'&&!drawerEl.hidden)renderDrawer();if(openCabinet&&!current(openCabinet))closeStorage()};
house.enter=function(){oldEnter();drawer=null;drawerEl.hidden=true;closeStorage();syncUI()};
house.exit=function(){drawer=null;drawerEl.hidden=true;closeStorage();down=null;dragMoved=false;oldExit()};
const originalGo=E.go.bind(E);E.go=function(id){let v=originalGo(id);if(E.scene!==house){drawer=null;closeStorage();drawerEl.hidden=true}syncUI();return v};
const prev={down:E.down.bind(E),move:E.move.bind(E),up:E.up.bind(E),cancel:E.cancel.bind(E)};
function targetAt(p){let hit=E.pick(p);return hit?current(hit.id):null}
E.down=function(e){
 if(E.scene===house&&play&&!down){let p=this.coords(e),o=targetAt(p);down={id:e.pointerId,p,o,held:!!o?.heldBy,seated:!!o?.seat33,room:house.room};dragMoved=false}
 prev.down(e)
};
E.move=function(e){
 if(down&&down.id===e.pointerId&&E.scene===house&&play){let p=this.coords(e);if(Math.hypot(p.x-down.p.x,p.y-down.p.y)>8){dragMoved=true}}
 prev.move(e);
 if(down&&down.id===e.pointerId&&dragMoved&&down.seated&&down.o?.seat33){delete down.o.seat33;down.o.layer=0;down.seated=false;house.poses.delete(down.o.id)}
 // Touch26 records the undo snapshot on the first movement. Clear the hand binding afterwards.
 if(down&&down.id===e.pointerId&&dragMoved&&down.held&&down.o?.heldBy){delete down.o.heldBy;delete down.o.hand;down.held=false;R.placeAt(down.o,{x:down.o.x,y:down.o.y})}
};
E.up=function(e){
 let d=down&&down.id===e.pointerId?down:null,p=d?this.coords(e):null,was=dragMoved;
 if(d){down=null;dragMoved=false}
 prev.up(e);
 if(!d||!play||E.scene!==house||house.room!==d.room||!d.o||!house.list().includes(d.o))return;
 let o=d.o;
 if(was){
  if(actor(o)){
   let q=quick.querySelector('[aria-label="Friends"]');if(inside(e,q)){take(o);return}
   let f=seatAt(p,o);if(f)sitAt(o,f,p);else{delete o.seat33;o.layer=0;house.poses.delete(o.id)}
  }else if(prop(o)){
   if(openCabinet&&(inside(e,storageEl)||cabinetDrop48(p))){if(storeIn(o,openCabinet))return}
   if(p&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H)applyDrop(o,p)
  }
  syncHeld();save();house.refresh()
 }else if(!B.touch26?.active()){
  if(cabinet(o)){cabinetOpen(o);return}
  if(o.heldBy&&food(o)){let a=current(o.heldBy);if(a)interactFood(o,a);return}
  if(seat(o)&&actor(house.list().find(a=>a.id===model.lastActor))){sitAt(current(model.lastActor),o);return}
  if(actor(o)){model.lastActor=o.id;save();if(drawer==='friends')renderDrawer()}
 }
};
E.cancel=function(){down=null;dragMoved=false;prev.cancel()};
B.world30={setPlay,get play(){return play},showDrawer,hold,releaseProp,syncHeld,cabinetOpen,storeIn,takeOut,storageItems,take,put,spawnActor,addThing,sitAt,syncSeats,version:'World 30'};
B.home48={cabinets:cabinets48,beds:beds48,lieAt:lieAt48,tuck:tuck48,wake:wake48,layout:bedLayout48,get openCabinet(){return openCabinet},get visibleContents(){return openedHits48.length},version:'Home 48'};
const style48=document.createElement('style');style48.textContent='#bb-world30-storage.bb-inline48{top:auto;bottom:8px;left:50%;right:auto;transform:translateX(-50%);width:min(65%,580px);max-height:25%;gap:3px;padding:4px}#bb-world30-storage.bb-inline48 .world30-grid{display:flex;min-height:0;overflow-x:auto;padding:3px;gap:4px;background:#ead6e7;border:0}#bb-world30-storage.bb-inline48 .world30-grid .tile,#bb-world30-storage.bb-inline48 .world30-slot{width:66px;min-width:66px;height:53px;min-height:53px}#bb-world30-storage.bb-inline48 .world30-grid .tile img{max-height:35px}#bb-world30-storage.bb-inline48 .world30-panelhead{min-height:26px;font-size:12px}#bb-world30-storage.bb-inline48 .world30-close{height:28px;width:28px;min-width:28px}';document.head.append(style48);

if(E.scene===house)house.refresh();else syncUI();
})();


/* RECOVERY 31 — stable access to every place and clean, consistent animal sprites.
   No rooms, saved furniture, wardrobe, nursery data or potions are reset. */
(function(){
'use strict';
if(window.__bbRecovery31)return;window.__bbRecovery31=true;
const B=window.BobaBay,app=$('app'),map=E.scenes.get('map');
function path(d,fill,stroke='none',sw=3){return '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function el(x,y,rx,ry,fill,stroke='none',sw=0){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>'}
function circle(x,y,r,col,stroke='none',sw=0){return el(x,y,r,r,col,stroke,sw)}
function gradDef(id,light,dark){return '<radialGradient id="'+id+'" cx="34%" cy="22%" r="92%"><stop stop-color="'+light+'"/><stop offset=".62" stop-color="'+dark+'"/><stop offset="1" stop-color="'+dark+'"/></radialGradient>'}
function capy(kind,mode='idle',frame=0){
 let baby=kind==='capy_baby',honey=kind==='capy_cream',sleep=mode==='rest',swim=mode==='swim',step=mode==='walk'?[-5,0,5,0][frame]:0;
 let ink='#936748',light=baby?'#f6cfaa':honey?'#f8ddb7':'#edbc89',dark=baby?'#d7a475':honey?'#deb586':'#cc925f',nose=honey?'#c49a74':'#b6815f',cheek='#eda89a';
 let d='<defs>'+gradDef('fur',light,dark)+gradDef('muzzle','#eac29c',nose)+gradDef('ear',light,nose)+'</defs>';
 let shift=baby?8:0;
 d+='<g transform="translate(0 '+(swim?[-2,1,2,0][frame]:0)+')">';
 if(!swim)d+=el(199,273,143,12,'#79523c20');
 // Four short legs; the far pair remains behind the body.
 if(!sleep&&!swim){d+=path('M112 208Q98 239 '+(99+step)+' 262Q108 270 133 267L144 225Z',dark,ink,3.5);d+=path('M254 210Q251 239 '+(254-step)+' 265Q268 272 285 265L291 223Z',dark,ink,3.5)}
 d+=path(sleep?'M38 218C34 166 85 130 159 135C227 140 284 173 312 216C322 252 279 272 180 269C96 271 46 254 38 218Z':'M40 190C35 132 77 87 145 84C218 80 278 117 302 175C326 230 287 264 195 265C110 267 47 245 40 190Z','url(#fur)',ink,4);
 if(!sleep&&!swim){d+=path('M95 214Q100 239 '+(112-step)+' 263Q131 274 151 264L158 228','url(#fur)',ink,3.6);d+=path('M232 211Q235 244 '+(248+step)+' 265Q271 273 283 262L289 218','url(#fur)',ink,3.6);d+=path('M123 263v5M135 263v5M261 263v5M273 263v5','none','#a67b57',2)}
 // Small ears, gently flattened skull and the characteristic wide, blunt snout.
 d+=el(213,94+shift,22,24,'url(#ear)',ink,3.5)+el(213,95+shift,11,13,'#bd8e70');
 d+=el(288,87+shift,18,20,'url(#ear)',ink,3.3)+el(288,88+shift,8,10,'#bd8e70');
 d+=path(baby?'M174 151Q172 101 220 88Q269 70 310 103Q344 111 359 139L362 185Q358 218 319 228Q279 247 227 223Q185 207 174 151Z':'M177 155Q174 105 217 93Q254 77 291 99L329 112Q355 126 361 155L361 184Q353 210 326 220L290 231Q247 235 217 217Q185 200 177 155Z','url(#fur)',ink,4);
 d+=path('M304 128Q328 117 348 134Q363 150 361 178Q355 202 336 204Q310 205 300 188Q291 159 304 128Z','url(#muzzle)','#a87755',2.6);
 if(sleep)d+=path('M229 149Q239 158 250 149','none','#654936',4.5);
 else{d+=el(240,149,5.6,baby?8.2:6.6,'#523c31');d+=circle(238.4,146.5,1.8,'#fff9ec')}
 d+=el(272,177,13,7,cheek+'b0');
 d+=path('M340 145Q346 140 352 145M347 151Q347 168 340 172Q331 175 324 171','none','#77513d',3.1);
 d+=path('M73 147Q81 123 111 113M79 157Q85 147 90 143M198 124Q211 107 229 105','none','#fff0d890',5);
 for(let i=0;i<7;i++){let x=76+(i*27%95),y=172+(i*17%60);d+=path('M'+x+' '+y+'q4 -3 8 -2','none','#a7775140',2.2)}
 if(kind==='capy'){d+=el(255,78,22,16,'#efaa55','#ba8245',2.5)+el(247,72,8,3,'#ffe5a6');d+=path('M254 64Q258 51 276 55Q267 66 254 64Z','#8ab66d','#648c54',2.2)}
 if(honey){for(let i=0;i<5;i++){let t=i*6.283/5;d+=el(212+Math.cos(t)*9,91+Math.sin(t)*9,7,7,'#f6c0d4','#c18ba7',1.4)}d+=circle(212,91,5,'#f6d386','#c6a260',1.3)}
 if(swim){d+=path('M29 221Q70 210 112 221T195 221T279 221T369 221L369 270Q280 285 198 270T29 270Z','#a1dfe7b8');d+=path('M28 221Q70 210 112 221T195 221T279 221T369 221M48 251Q74 244 107 251M249 250Q282 244 310 250','none','#f8ffff',3.5)}
 return d+'</g>'
}
function axo(kind,mode='idle',frame=0){
 let lilac=kind==='axo_lilac',sleep=mode==='rest',swim=mode==='swim',ink=lilac?'#9b79b5':'#b77e99',light=lilac?'#f2e6ff':'#ffe3e9',dark=lilac?'#c1a9e7':'#edafc7',gill=lilac?'#e0b2e6':'#f3a0bc';
 let d='<defs>'+gradDef('skin',light,dark)+gradDef('gill','#fff2ed',gill)+gradDef('tail',light,dark)+'</defs>';
 let tail=swim?[-9,1,9,1][frame]:0;
 d+='<g transform="translate(0 '+(swim?[-2,0,2,0][frame]:0)+')">';
 if(!swim)d+=el(202,268,131,11,'#815d9320');
 d+=path('M134 181Q72 '+(172+tail)+' 42 '+(126+tail)+'Q31 168 62 210Q81 239 142 241L179 217Z','url(#tail)',ink,3.7);
 d+=path('M48 '+(140+tail)+'Q84 191 143 207','none','#fff2f4a0',5);
 d+=el(173,213,83,49,'url(#skin)',ink,3.5);
 if(!swim){d+=path('M132 225Q113 247 124 264Q138 276 154 265L165 245','url(#skin)',ink,3);d+=path('M202 232Q188 254 204 268Q222 278 234 259L239 244','url(#skin)',ink,3)}
 // Three feather-shaped external gills on each side, separate from the head.
 for(let i=0;i<3;i++){
  let y=113+i*34;
  d+=path('M147 '+(y+16)+'Q97 '+(y-17)+' 87 '+(y-41)+'Q67 '+(y-64)+' 72 '+(y-18)+'Q89 '+(y+12)+' 145 '+(y+31)+'Z','url(#gill)',ink,3);
  d+=path('M302 '+(y+16)+'Q350 '+(y-17)+' 361 '+(y-41)+'Q382 '+(y-64)+' 376 '+(y-18)+'Q360 '+(y+12)+' 304 '+(y+31)+'Z','url(#gill)',ink,3);
  d+=path('M92 '+(y-22)+'Q104 '+(y-3)+' 129 '+(y+12)+'M357 '+(y-22)+'Q345 '+(y-3)+' 322 '+(y+12),'none','#fff4edb0',3.1)
 }
 d+=path('M126 161Q126 83 222 75Q311 75 325 151Q344 216 269 235Q198 255 146 215Q125 197 126 161Z','url(#skin)',ink,4);
 d+=path('M153 132Q164 100 208 92','none','#fff7f6b0',6);
 if(sleep)d+=path('M174 161Q184 169 194 161M265 161Q275 169 285 161','none','#70526f',4);
 else{for(let x of [185,275]){d+=el(x,160,7,9,'#51394e');d+=circle(x-2.5,156.5,2.5,'#fff')}}
 d+=el(166,184,13,7,'#f29abbad')+el(292,184,13,7,'#f29abbad');
 d+=path('M215 180Q226 191 231 181Q239 191 248 180','none','#78556d',3.5);
 return d+'</g>'
}
function smallPet(kind,mode='idle',frame=0){
 let bunny=kind==='bunny',sleep=mode==='rest',ink='#9c7663';
 let light=bunny?'#fff0da':'#fff6e8',dark=bunny?'#e5ba91':'#d7b5a1';
 let d='<defs>'+gradDef('body',light,dark)+gradDef('patch','#ebc39d','#c99a79')+'</defs>';
 d+=el(200,276,99,10,'#7a536d20');
 if(!bunny)d+=path('M267 234Q350 210 333 155Q327 140 315 150Q306 161 316 181Q323 212 271 214Z','url(#patch)',ink,4);
 d+=el(200,219,77,54,'url(#body)',ink,3.6);
 if(bunny){d+=path('M136 104Q79 60 100 28Q119 12 145 45Q166 82 166 118Z','url(#body)',ink,4);d+=path('M264 104Q321 60 300 28Q281 12 255 45Q234 82 234 118Z','url(#body)',ink,4);d+=el(127,65,13,30,'#efb8b3');d+=el(273,65,13,30,'#efb8b3')}
 else{d+=path('M127 127L117 51Q120 38 135 48L187 86M273 127L283 51Q280 38 265 48L213 86','url(#body)',ink,4);d+=path('M133 69L140 107L166 91ZM267 69L260 107L234 91Z','#efb5b5')}
 d+=path('M110 153Q109 89 200 82Q291 89 290 153Q300 214 200 224Q100 214 110 153Z','url(#body)',ink,4);
 if(!bunny){d+=path('M116 137Q123 100 158 91Q188 104 178 129Q150 150 116 137Z','#bda18d');d+=path('M231 92Q276 100 284 145Q266 150 245 136Q227 118 231 92Z','#e0ad86')}
 for(let x of [170,230]){if(sleep)d+=path('M'+(x-10)+' 153Q'+x+' 161 '+(x+10)+' 153','none','#60483e',3.7);else{d+=el(x,154,6,9,'#58443b');d+=circle(x-2,151,2,'#fff')}}
 d+=el(151,174,12,6,'#f2b4af')+el(249,174,12,6,'#f2b4af');
 d+=path('M194 169Q200 165 206 169L200 175Z','#a97572');
 d+=path('M200 175V181Q194 188 188 181M200 181Q206 188 212 181','none','#795448',3);
 if(!bunny){for(let y of [169,182])d+=path('M126 '+y+'L98 '+(y-4)+'M274 '+y+'L302 '+(y-4),'none','#987660',2)}
 let step=mode==='walk'?[-5,0,5,0][frame]:0;
 d+=el(162+step,258,29,18,'url(#body)',ink,3)+el(238-step,258,29,18,'url(#body)',ink,3);
 return d
}
const keys=['capy','capy_baby','capy_cream','axo_pink','axo_lilac','cat','bunny'];
function install(key,body,w=400,h=300){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);ASSET_MANIFEST[key]={file:key+'.svg',size:[w,h]};E.images.delete(key)}
function drawPet(key,mode='idle',frame=0){return key.startsWith('capy')?capy(key,mode,frame):key.startsWith('axo')?axo(key,mode,frame):smallPet(key,mode,frame)}
for(let key of keys){
 install(key,drawPet(key));
 install('pet_'+key+'_rest',drawPet(key,'rest'));
 for(let i=0;i<4;i++){install('pet_'+key+'_walk_'+i,drawPet(key,'walk',i));install('pet_'+key+'_swim_'+i,drawPet(key,'swim',i));install('pet_'+key+'_slide_'+i,drawPet(key,'swim',i))}
}
for(let [k,v] of [['classic_capy','capy'],['classic_axo_pink','axo_pink'],['classic_axo_lilac','axo_lilac'],['classic_cat','cat'],['classic_bunny','bunny']])install(k,drawPet(v));
for(let [k,v] of [['capy','capy'],['axo','axo_pink'],['plum','axo_lilac']])for(let i=0;i<4;i++)install('swim_'+k+'_'+i,drawPet(v,'swim',i));
let family=capy('capy').replaceAll('id="fur"','id="familyfur"').replaceAll('url(#fur)','url(#familyfur)').replaceAll('id="muzzle"','id="familymuzzle"').replaceAll('url(#muzzle)','url(#familymuzzle)').replaceAll('id="ear"','id="familyear"').replaceAll('url(#ear)','url(#familyear)');
function unique(s,p){for(let k of ['fur','muzzle','ear'])s=s.replaceAll('id="'+k+'"','id="'+p+k+'"').replaceAll('url(#'+k+')','url(#'+p+k+')');return s}
install('capy_family','<g transform="translate(5 5) scale(.70)">'+family+'</g><g transform="translate(230 6) scale(.66)">'+unique(capy('capy_cream'),'mum')+'</g><g transform="translate(150 126) scale(.46)">'+unique(capy('capy_baby'),'baby')+'</g>',520,270);
// Keep established names and the original saved identifiers. Adjust only default size for new pets.
for(let [k,n] of [['capy','Mochi'],['capy_baby','Pip'],['capy_cream','Honey'],['axo_pink','Bubbles'],['axo_lilac','Plum'],['cat','Miso'],['bunny','Bunny']])if(defs.has(k))defs.get(k).name=n;
// Keep the map on-screen in landscape and portrait. The old full-width override could hide its lower edge.
const style=document.createElement('style');
style.textContent='#app #stage[data-scene="map"]{width:min(100%,calc((100dvh - 74px)*1.3333))!important;max-height:calc(100dvh - 74px)!important;aspect-ratio:4/3;margin:0 auto}#app #stage[data-scene="map"] .bb-map-nursery,#app #stage[data-scene="map"] .bb-cosy-map,#app #stage[data-scene="map"] .bb-recovery-pot{min-height:43px;background:#fff8eef2;border:2px solid #d0a6d8;border-radius:22px;box-shadow:0 2px 5px #8a5d892a;color:#865878;font-weight:850;padding:6px 11px;font-size:13px;white-space:nowrap}#app #stage[data-scene="map"] .bb-map-nursery{bottom:auto;top:10px;left:10px}#app #stage[data-scene="map"] .bb-cosy-map{bottom:auto;top:10px;right:10px}#app #stage[data-scene="map"] .bb-recovery-pot{position:absolute;right:10px;bottom:10px}#app .bb-recovery-places{display:flex;gap:5px;align-items:center;flex-shrink:0}#app .bb-recovery-places[hidden]{display:none!important}#app .bb-recovery-places button{background:#fff8ef;border:1px solid #e0bfd8;border-radius:18px;min-height:41px;padding:6px 9px;color:#875a79;font-size:12px;font-weight:800;white-space:nowrap}@media(max-width:650px){#app #stage[data-scene="map"]{max-height:none!important;width:100%!important}#app .bb-recovery-places button{font-size:10px;padding:4px 6px;min-height:38px}#app #stage[data-scene="map"] .bb-map-nursery,#app #stage[data-scene="map"] .bb-cosy-map,#app #stage[data-scene="map"] .bb-recovery-pot{font-size:10px;min-height:35px;padding:4px 7px}}';
document.head.append(style);
function openPotions(){cloud.mode='Potions';go('cloud');if(cloud.mode!=='Potions')cloud.switch('Potions')}
const map0=map.enter.bind(map);
map.enter=function(){map0();let n=$('overlay').querySelector('.bb-map-nursery');if(!n){n=button('Nursery',()=>go('nursery'),{icon:'♡',aria:'Capybara Nursery'});n.classList.add('bb-map-nursery');$('overlay').append(n)}
 let p=button('Potions',openPotions,{icon:'✦',aria:'Potion shop'});p.className='bb-recovery-pot';$('overlay').append(p);
};
const header=app.querySelector('.top'),quick=document.createElement('div');quick.className='bb-recovery-places';quick.hidden=true;
quick.append(button('Nursery',()=>go('nursery'),{aria:'Open nursery'}),button('Potions',openPotions,{aria:'Open potion shop'}));header.insertBefore(quick,$('quiet'));
function nav(){quick.hidden=E.scene?.id!=='map'}
const go0=E.go.bind(E);E.go=function(id){let v=go0(id);nav();this.resize();return v};
B.recovery31={keys,openNursery:()=>go('nursery'),openPotions,version:'Recovery 31'};
if(E.scene===map)map.enter();else E.scene?.refresh?.();nav();
})();


/* ART 33 — approved image-sheet import, original character face, natural seated poses.
   Imported artwork is local to this browser; existing saved room objects remain untouched. */
(function(){
'use strict';
if(window.__bbArt33)return;window.__bbArt33=true;
const B=window.BobaBay,R=B.room24,app=$('app'),canvas=$('world'),storeKey='boba-approved-art33';
POSE_TRACKS.sit={period:3.2,loop:true,frames:[poseKey([.37,-.37],[-.58,.58],[.94,-.94],[-.94,.94],0,0,.025,true),poseKey([.37,-.37],[-.58,.58],[.94,-.94],[-.94,.94],-1,0,.015,true)]};
let approved=[],activeGroup='Furniture',loading=false;
const groups=['Furniture','Room toys','Lighting','Soft furnishings','Storage','Tables & kitchen','All'];
const chairRatios={'approved33_f_01_01':.32,'approved33_f_01_02':.31,'approved33_f_01_03':.30,'approved33_f_01_04':.40,'approved33_f_01_05':.29,'approved33_f_02_03':.31,'approved33_f_02_04':.31,'approved33_f_02_05':.23,'approved33_f_02_06':.23,'approved33_f_03_04':.42,'approved33_f_03_07':.38,'approved33_f_03_08':.77,'approved33_f_05_07':.60,'approved33_f_05_08':.63,'approved33_t_01_10':.42};
function validPack(p){
 if(!p||p.version!==33||!Array.isArray(p.items)||p.items.length!==90)return false;
 const ids=new Set();
 for(let d of p.items){
  if(!d||!/^approved33_[ft]_0[1-5]_(0[1-9]|10)$/.test(d.key)||ids.has(d.key)||typeof d.name!=='string'||d.name.length>80||!['Furniture','Bedroom','Dining','Kitchen','Storage','Rugs','Lights','Decor','Toys'].includes(d.category)||!Number.isFinite(d.width)||d.width<45||d.width>650||!Array.isArray(d.size)||d.size.length!==2||!d.size.every(v=>Number.isInteger(v)&&v>20&&v<1000)||typeof d.url!=='string'||d.url.length>100000||!/^data:image\/(?:webp|png);base64,[A-Za-z0-9+/=]+$/.test(d.url))return false;
  ids.add(d.key)
 }
 return ids.size===90
}
function install(p){
 if(!validPack(p))return false;
 approved=p.items.map(d=>({...d}));
 for(let d of approved){
  ASSET_MANIFEST[d.key]={file:d.key+'.webp',size:d.size};
  BAY_EMBED[d.key]=d.url;E.images.delete(d.key);
  addDef(d.key,d.name,d.category,d.width);let def=defs.get(d.key);
  def.art33=true;def.approvedWall=!!d.wall;if(chairRatios[d.key])def.seat33=chairRatios[d.key]
 }
 return true
}
try{if(window.__bbBundledArt33)install(window.__bbBundledArt33);else{const saved=localStorage.getItem(storeKey);if(saved)install(JSON.parse(saved))}}catch{}
function belongs(d,g){
 if(g==='All')return true;
 if(g==='Room toys')return d.key.includes('_t_');
 if(g==='Lighting')return d.category==='Lights';
 if(g==='Soft furnishings')return d.category==='Rugs'||/cushion|plush|beanbag|pouffe/.test(d.name.toLowerCase());
 if(g==='Storage')return d.category==='Storage';
 if(g==='Tables & kitchen')return ['Dining','Kitchen'].includes(d.category)||/desk|vanity/.test(d.name.toLowerCase());
 return d.key.includes('_f_')
}
const css=document.createElement('style');css.textContent='#bb-art33-file{display:none!important}.bb-art33-entry{border:1px solid #d9b3d8!important;background:#fff7ef!important;border-radius:17px!important;color:#835676!important;min-height:44px;padding:7px 12px;font-size:13px;font-weight:850;white-space:nowrap}.bb-art33-header{display:flex;gap:5px;align-items:center;flex-shrink:0}.bb-art33-header[hidden]{display:none!important}#tray .bb-art33-tile{touch-action:none;min-width:105px;width:105px;height:91px;background:linear-gradient(#fffaf5,#f9e9ec);border:1px solid #e6c5d9;border-radius:17px}#tray .bb-art33-tile img{width:94px;height:67px;object-fit:contain}#tray .bb-art33-tile span{font-size:11px;line-height:1.05;color:#80586f}.bb-art33-ghost{position:fixed;pointer-events:none;width:130px;height:130px;z-index:21000;object-fit:contain;transform:translate(-50%,-60%);filter:drop-shadow(0 4px 6px #78516b66)}.bb-art33-ghost[hidden]{display:none!important}@media(max-width:760px){.bb-art33-entry{min-height:37px;padding:5px 8px;font-size:11px}#tray .bb-art33-tile{min-width:79px;width:79px;height:73px}#tray .bb-art33-tile img{width:71px;height:51px}}';
document.head.append(css);
const input=document.createElement('input');input.id='bb-art33-file';input.type='file';input.accept='.json,application/json';document.body.append(input);
const ghost=document.createElement('img');ghost.className='bb-art33-ghost';ghost.alt='';ghost.hidden=true;document.body.append(ghost);
async function importPack(file){
 if(!file||file.size>2500000||loading)return false;
 loading=true;
 try{
  let p=JSON.parse(await file.text());if(!validPack(p))throw Error('Not the 90-piece artwork collection.');
  // Decode every supplied sprite before changing the catalogue or writing persistent data.
  let ready=await Promise.all(p.items.map(d=>new Promise(resolve=>{let im=new Image();im.onload=()=>resolve(im.naturalWidth===d.size[0]&&im.naturalHeight===d.size[1]);im.onerror=()=>resolve(false);im.src=d.url})));
  if(!ready.every(Boolean))throw Error('An artwork could not be opened.');
  localStorage.setItem(storeKey,JSON.stringify(p));install(p);refreshEntry();
  if(E.scene===house){B.world30.setPlay(false);house.category='Approved33';house.refresh()}else openRoom('bedroom');
  notice('90 new furniture pieces and toys are ready.');return true
 }catch(e){notice(e?.name==='QuotaExceededError'?'This device has run out of local artwork storage.':String(e.message||'The artwork could not be imported.'));return false}
 finally{loading=false;input.value=''}
}
input.onchange=()=>importPack(input.files?.[0]);
function chooseFile(){input.click()}
function openArt(){if(!approved.length){chooseFile();return}if(E.scene!==house){openRoom('bedroom')}B.world30.setPlay(false);house.category='Approved33';house.refresh()}
function entry(n,fn){let b=button(n,fn,{aria:n});b.className='bb-art33-entry';return b}
const header=app.querySelector('.top'),headerArt=document.createElement('div');headerArt.className='bb-art33-header';header.insertBefore(headerArt,$('quiet'));
function refreshEntry(){headerArt.hidden=E.scene?.id!=='map'||!!window.__bbBundledArt33;headerArt.replaceChildren(entry(approved.length?'New furniture':'Import furniture',openArt))}
function item(d){
 let b=tile(d.name,d.key,()=>R.makeObject(d.key));b.classList.add('bb-art33-tile');b.dataset.key=d.key;
 let start=null,mode='',skip=false;
 function clear(){start=null;mode='';ghost.hidden=true}
 b.addEventListener('pointerdown',e=>{if(e.button!=null&&e.button!==0)return;start={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:$('tray').scrollLeft};mode='';skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
 b.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!mode&&Math.hypot(dx,dy)>9){mode=Math.abs(dx)>Math.abs(dy)*1.7&&Math.abs(dy)<25?'scroll':'drag';skip=true;if(mode==='drag'){ghost.src=d.url;ghost.hidden=false}}if(mode==='scroll')$('tray').scrollLeft=start.scroll-dx;else if(mode==='drag'){e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
 b.addEventListener('pointerup',e=>{if(!start||e.pointerId!==start.id)return;let drag=mode==='drag',rect=canvas.getBoundingClientRect(),p=E.coords(e);clear();if(drag&&E.scene===house&&e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom&&p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H){R.makeObject(d.key,p);e.preventDefault()}});
 b.addEventListener('pointercancel',clear);b.addEventListener('lostpointercapture',clear);b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 return b
}
const oldRefresh=house.refresh.bind(house);
house.refresh=function(...args){
 let custom=approved.length&&this.category==='Approved33';
 if(custom)this.category='NewDecor';
 oldRefresh(...args);
 if(custom)this.category='Approved33';
 let dock=$('dock');dock.insertBefore(entry(approved.length?'New furniture':'Import furniture',openArt),dock.children[1]||null);
 if(custom){
  $('tray').replaceChildren(...approved.filter(d=>belongs(d,activeGroup)).map(item));
  $('bb-sub')?.replaceChildren(...groups.map(g=>button(g,()=>{activeGroup=g;this.refresh()},{active:g===activeGroup})),entry('Older items',()=>{this.category='NewDecor';this.refresh()}))
 }
 if(approved.length&&this.category==='Plush29'){
  $('tray').replaceChildren(...approved.filter(d=>belongs(d,'Room toys')).map(item))
 }
};
const oldEnter=house.enter.bind(house);
house.enter=function(){oldEnter();if(approved.length){this.category='Approved33';activeGroup=this.room==='playroom'?'Room toys':'Furniture';this.refresh()}};
const tc=B.wardrobe28.tableCatalog;
B.wardrobe28.tableCatalog=function(){return approved.length?approved.filter(d=>['Toys','Decor','Lights'].includes(d.category)&&!d.wall&&d.width<=245).map(d=>defs.get(d.key)):tc()};
const go0=E.go.bind(E);E.go=function(id){let r=go0(id);refreshEntry();return r};
B.art33={validPack,install,importPack,openArt,get count(){return approved.length},get items(){return approved},version:'Art 33'};
refreshEntry();if(E.scene===house)house.refresh();
})();



/* CAFE 37 — original illustrated counter, correctly scaled drink art, and a close-up workbench. */
function BobaCafeFront37(c){
 c.save();c.clip(new Path2D('M258 532Q258 514 370 490H1312Q1428 515 1428 537L1416 708Q1411 730 1382 731H291Q268 725 270 701Z'));E.cover('cafe_master');c.restore()
}
/* HOME 36 — one illustrated home map, with the potion shop inside Cloud Cove. */
(function(){
'use strict';
if(window.__bbHome36)return;window.__bbHome36=true;
const B=window.BobaBay,app=$('app'),map=E.scenes.get('map');
const css=document.createElement('style');css.textContent=
'#app.bb-home36 .top #home{display:none!important}'+
'#app.bb-home36 .top #location{visibility:hidden;flex:1}'+
'#app.bb-home36 .bb-recovery-places,#app.bb-home36 .bb-art33-header{display:none!important}'+
'#app.bb-home36 #stage[data-scene="map"] .bb-map-nursery{display:flex;align-items:center;gap:5px;padding:5px 10px 5px 5px;border:2px solid #e4b9d8;background:#fff8eff5;border-radius:24px;min-height:44px;font-size:13px;color:#75466f;box-shadow:0 3px 5px #78506c26}'+
'#app.bb-home36 .bb-map-nursery img{width:39px;height:34px;object-fit:contain;pointer-events:none}'+
'#app.bb-home36 .bb-map-nursery span{white-space:nowrap}'+
'#app.bb-cove36 #tray .bb-cove-potions{width:106px;min-width:106px;border-color:#b99bd1;background:#f4e5fb}'+
'@media(max-width:650px){#app.bb-home36 #stage[data-scene="map"] .bb-map-nursery{font-size:10px;min-height:38px;padding:3px 7px 3px 3px}#app.bb-home36 .bb-map-nursery img{width:30px;height:28px}}';
document.head.append(css);
function cove(){go('cloud');if(cloud.mode!=='Islands')cloud.switch('Islands')}
function potions(){cloud.switch('Potions')}
const enter0=map.enter.bind(map);
map.enter=function(){
 enter0();const overlay=$('overlay');
 for(const el of overlay.querySelectorAll('.bb-map-nursery,.bb-recovery-pot,.bb-cosy-map'))el.remove();
 // Nursery has no separate painted building on the current map; retain one visible illustrated entrance.
 const n=button('Nursery',()=>go('nursery'),{aria:'Open nursery'});n.className='bb-map-nursery';
 const im=document.createElement('img');im.alt='';im.src=BAY_EMBED.capy_baby;n.prepend(im);overlay.append(n);
 app.classList.add('bb-home36');
};
const mapDraw=map.draw.bind(map);
map.draw=function(c){mapDraw(c);const h=E.hits.find(q=>q.id==='cloud');if(h)h.action=cove};
const coveRefresh=cloud.refresh.bind(cloud);
cloud.refresh=function(){
 coveRefresh();
 if(this.mode!=='Islands')return;
 const tray=$('tray');
 for(const b of tray.querySelectorAll('[aria-label="Potions"],[aria-label="Potion shop"]'))b.remove();
 const p=tile('Potion shop','magic_recipe_rainbow',potions);p.classList.add('bb-cove-potions');tray.prepend(p);
 $('location').textContent='Cloud Cove';
};
const coveDraw=cloud.draw.bind(cloud);
cloud.draw=function(c){
 coveDraw(c);if(this.mode!=='Islands')return;
 // Put the sign on the existing illustrated potion cottage, not on the home map.
 const h=E.hits.find(q=>q.id==='island-Potions');
 if(h){h.x=16;h.y=390;h.w=430;h.h=395;h.action=potions}
 else E.hit('island-Potions',16,390,430,395,potions);
 rounded(c,126,594,228,72,32,'#fff5fafc','#c37cd2',4);
 txt(c,'Potion shop',240,630,27,'#653278');
};
function sync(){app.classList.toggle('bb-home36',E.scene===map);app.classList.toggle('bb-cove36',E.scene===cloud)}
const go0=E.go.bind(E);
E.go=function(id){const result=go0(id);sync();return result};
B.home36={openCove:cove,version:'Home 36'};
if(E.scene===map)map.enter();else if(E.scene===cloud)cloud.refresh();sync();
})();



/* LANDSCAPE 39 — a tablet-first layout that fits the entire illustrated scene,
   preserves exact touch coordinates, and uses the available height for play. */
(function(){
'use strict';
if(window.__bbLandscape39)return;window.__bbLandscape39=true;
const B=window.BobaBay,app=$('app'),stage=$('stage'),canvas=$('world'),mq=matchMedia('(orientation: landscape) and (min-width: 800px) and (min-height: 460px)');
const style=document.createElement('style');style.textContent=
'@media (orientation:landscape) and (min-width:800px) and (min-height:460px){'+
'body:has(#app.bb-landscape39){overflow:hidden;background:#f9edf2}'+
'#app.bb-landscape39{width:100%!important;max-width:none!important;height:100dvh!important;min-height:0!important;max-height:100dvh!important;overflow:hidden;gap:4px!important;padding:max(4px,env(safe-area-inset-top,0px)) max(7px,env(safe-area-inset-right,0px)) max(5px,env(safe-area-inset-bottom,0px)) max(7px,env(safe-area-inset-left,0px))!important;background:radial-gradient(ellipse at 50% 0,#fff6eb,#f6e8ed 56%,#e9ddec);align-items:stretch}'+
'#app.bb-landscape39 .top{height:48px!important;min-height:48px!important;flex:0 0 48px!important;gap:5px!important;padding:1px 4px!important;background:transparent!important;border-radius:17px!important;box-shadow:none!important;max-width:none!important;width:100%!important;margin:0!important;min-width:0}'+
'#app.bb-landscape39 .topbtn{height:44px!important;min-height:44px!important;min-width:44px!important;width:44px!important;flex:0 0 44px!important;padding:0!important;border-radius:15px!important;border:1px solid #e0bfd8!important;background:#fff8f0!important;box-shadow:0 1px 3px #8f607a14!important;font-size:20px!important;color:#95627f}'+
'#app.bb-landscape39 .topbtn span{display:none!important}'+
'#app.bb-landscape39.bb-premium-house #home .bb-logo-icon{height:33px;width:28px}#app.bb-landscape39.bb-premium-house #home .bb-logo-word{display:none}'+
'#app.bb-landscape39 #location{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:20px;line-height:1.2;color:#875875}'+
'#app.bb-landscape39 #boba-build-version{display:none!important}'+
'#app.bb-landscape39 #dock,#app.bb-landscape39 #bb-sub{height:auto;min-height:0!important;gap:5px!important;padding:1px 3px 2px!important;justify-content:flex-start!important;align-items:center;scrollbar-width:none;overflow-x:auto;overflow-y:hidden;flex:0 0 auto;min-width:0}'+
'#app.bb-landscape39 .top #dock{flex:1 1 0!important;min-width:0!important;max-height:48px!important;height:auto!important}'+
'#app.bb-landscape39 #dock .pill,#app.bb-landscape39 #dock .tool,#app.bb-landscape39 #dock .bb-art33-entry,#app.bb-landscape39 #bb-sub .pill,#app.bb-landscape39 #bb-sub .bb-art33-entry{height:42px!important;min-height:42px!important;padding:5px 11px!important;font-size:13px!important;border:1px solid #e4c6d8!important;border-radius:17px!important;background:#fff8f2;box-shadow:0 1px 3px #94678310!important;flex-shrink:0;line-height:1.06}'+
'#app.bb-landscape39 #dock .pill[aria-pressed=true],#app.bb-landscape39 #bb-sub .pill[aria-pressed=true]{background:#ead1ea!important;color:#81536f!important;border-color:#c8a3cd!important}'+
'#app.bb-landscape39 #dock .ico,#app.bb-landscape39 #bb-sub .ico{font-size:19px!important}#app.bb-landscape39 #dock img,#app.bb-landscape39 #bb-sub img{height:25px!important;width:25px!important;object-fit:contain}'+
'#app.bb-landscape39 #bb-sub .pill,#app.bb-landscape39 #bb-sub .bb-art33-entry{height:38px!important;min-height:38px!important;font-size:12px!important;padding:4px 11px!important}'+
'#app.bb-landscape39 #dock:empty,#app.bb-landscape39 #bb-sub:empty,#app.bb-landscape39 #tray:empty{display:none!important}'+
'#app.bb-landscape39 #stage,#app.bb-landscape39 #stage[data-scene="map"]{flex:0 0 auto!important;width:var(--bb39-w,100%)!important;height:var(--bb39-h,calc(100dvh - 183px))!important;min-height:0!important;min-width:0!important;max-height:none!important;max-width:100%!important;aspect-ratio:auto!important;margin:auto!important;isolation:isolate;border:1px solid #e2c6db!important;border-radius:16px!important;background:#e9d8e6!important;box-shadow:0 2px 7px #88647b15!important;overflow:hidden}'+
'#app.bb-landscape39 #world{display:block;width:100%!important;height:100%!important;touch-action:none!important;object-fit:contain}'+
'#app.bb-landscape39 #tray{height:79px!important;min-height:79px!important;max-height:79px!important;flex:0 0 auto;gap:6px!important;padding:3px 5px 4px!important;background:#fff9f1b8!important;border:1px solid #e5cbdb!important;border-radius:17px!important;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;min-width:0}'+
'#app.bb-landscape39 #bb-premium-carousel{height:82px!important;min-height:82px!important;max-height:82px!important;flex:0 0 82px!important;padding:2px 5px!important;background:#fff8f1b8!important;border:1px solid #e5cbdb!important;border-radius:18px!important;box-shadow:none!important;gap:5px}'+
'#app.bb-landscape39 #bb-premium-carousel #tray{height:74px!important;min-height:74px!important;max-height:74px!important;border:none!important;padding:1px 3px!important;background:transparent!important;flex:1 1 0!important}'+
'#app.bb-landscape39 #tray .tile{width:91px!important;min-width:91px!important;max-width:91px!important;height:70px!important;min-height:70px!important;max-height:70px!important;padding:2px 4px!important;border:1px solid #e2c6d9!important;border-radius:14px!important;background:#fff9f2!important;box-shadow:0 1px 3px #92678612!important;gap:2px}'+
'#app.bb-landscape39 #tray .tile img{width:81px!important;height:48px!important;max-height:48px!important;object-fit:contain;filter:none!important}'+
'#app.bb-landscape39 #tray .tile span{font-size:11px!important;line-height:1.05!important;max-height:20px!important;white-space:normal!important;color:#885f76!important}'+
'#app.bb-landscape39 #tray .pill,#app.bb-landscape39 #tray .tool{min-height:43px!important;max-height:62px!important;padding:6px 10px!important;font-size:13px!important;border-radius:15px!important}'+
'#app.bb-landscape39 #bb-world30-quick{flex:1 1 auto;min-width:0;justify-content:flex-end;gap:4px;overflow-x:auto;scrollbar-width:none}'+
'#app.bb-landscape39 #bb-world30-quick .bb-world30-control{height:44px!important;min-height:44px!important;min-width:58px!important;padding:3px 7px!important;border-radius:14px!important;font-size:11px!important}'+
'#app.bb-landscape39 #bb-world30-quick .ico{font-size:19px!important}'+
'#app.bb-landscape39.bb-world30-play #bb-premium-carousel,#app.bb-landscape39.bb-world30-play #dock,#app.bb-landscape39.bb-world30-play #bb-sub,#app.bb-landscape39.bb-hide-tray #tray,#app.bb-landscape39.bb-hide-tray #bb-sub,#app.bb-landscape39.bb-hide-tray #bb-premium-carousel{display:none!important}'+
'#app.bb-landscape39.bb-home36 .top #home,#app.bb-landscape39.bb-home36 .bb-recovery-places,#app.bb-landscape39.bb-home36 .bb-art33-header{display:none!important}'+
'#app.bb-landscape39.bb-home36 .top #location{visibility:hidden}'+
'#app.bb-landscape39.bb-home36 #dock,#app.bb-landscape39.bb-home36 #tray,#app.bb-landscape39.bb-home36 #bb-sub{display:none!important}'+
'}'+
'@media (orientation:landscape) and (min-width:1200px) and (min-height:850px){'+
'#app.bb-landscape39 #tray .tile{width:104px!important;min-width:104px!important;max-width:104px!important}'+
'#app.bb-landscape39 #tray .tile img{width:94px!important}'+
'}';
document.head.append(style);
let frame=0,last='',observed=new Set();
const visible=el=>{let st=getComputedStyle(el);return st.display!=='none'&&st.position!=='fixed'&&st.position!=='absolute'&&el.getBoundingClientRect().height>0};
function fit(){
 if(frame){cancelAnimationFrame(frame);frame=0}
 const enabled=mq.matches;app.classList.toggle('bb-landscape39',enabled);
 if(!enabled){if(last){last='';stage.style.removeProperty('--bb39-w');stage.style.removeProperty('--bb39-h');E.resize()}return null}
 let cs=getComputedStyle(app),padX=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight),padY=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
 let rows=[...app.children].filter(el=>el!==stage&&visible(el)),height=app.clientHeight-padY-rows.reduce((n,el)=>{let st=getComputedStyle(el);return n+el.getBoundingClientRect().height+(parseFloat(st.marginTop)||0)+(parseFloat(st.marginBottom)||0)},0)-(parseFloat(cs.rowGap)||0)*rows.length;
 let width=app.clientWidth-padX;
 let sc=getComputedStyle(stage),bx=(parseFloat(sc.borderLeftWidth)||0)+(parseFloat(sc.borderRightWidth)||0),by=(parseFloat(sc.borderTopWidth)||0)+(parseFloat(sc.borderBottomWidth)||0),ratio=E.W/E.H;
 let ch=Math.max(50,Math.floor(Math.min(height-by,(width-bx)/ratio))),cw=Math.floor(ch*ratio),w=cw+bx,h=ch+by,key=[w,h,E.W,E.H].join('|');
 if(last!==key){last=key;stage.style.setProperty('--bb39-w',w+'px');stage.style.setProperty('--bb39-h',h+'px');E.resize()}
 if(ro)for(let el of rows){if(!observed.has(el)){observed.add(el);ro.observe(el)}}
 return{width:w,height:h,availableWidth:width,availableHeight:height,scene:E.scene?.id,ratio,rows:rows.map(el=>el.id||el.className)}
}
function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;fit()})}
const ro=typeof ResizeObserver==='function'?new ResizeObserver(queue):null;
if(ro){ro.observe(app);observed.add(app)}
const observer=new MutationObserver(queue);observer.observe(app,{childList:true,attributes:true,attributeFilter:['hidden','class','data-scene'],subtree:true});
window.addEventListener('resize',queue);window.addEventListener('orientationchange',queue);mq.addEventListener?.('change',queue);
window.visualViewport?.addEventListener('resize',queue);
const prevGo=E.go.bind(E);
E.go=function(id){let v=prevGo(id);fit();queue();return v};
B.landscape39={fit,active:()=>mq.matches&&app.classList.contains('bb-landscape39'),version:'Landscape 39'};
fit();
})();


/* MAGIC 51 — a real shop-wide camera. Two fingers zoom and pan any part of the
   scene, with inverse hit mapping so all existing drag, stir and serving actions
   continue to work. The dedicated workbench remains an optional close-up. */
(function(){
'use strict';
const B=window.BobaBay,cv=$('world'),tray=$('tray'),app=$('app');
const active=()=>E.scene===cloud&&cloud.mode==='Potions';
const camera={z:1,x:0,y:0};let trayZoom=1;
const fingers=new Map(),owned=new Set(),trayFingers=new Map(),trayOwned=new Set();let pinch=null,pan=null,trPinch=null,trSuppress=0;
const prev={coords:E.coords.bind(E),down:E.down.bind(E),move:E.move.bind(E),up:E.up.bind(E),cancel:E.cancel.bind(E),draw:cloud.draw.bind(cloud),exit:cloud.exit.bind(cloud),switch:cloud.switch.bind(cloud)};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
function capture(el,id){try{el.setPointerCapture(id)}catch{}}
function release(el,id){try{if(el.hasPointerCapture(id))el.releasePointerCapture(id)}catch{}}
function toWorld(p){return{x:(p.x-camera.x)/camera.z,y:(p.y-camera.y)/camera.z}}
function toScreen(p){return{x:p.x*camera.z+camera.x,y:p.y*camera.z+camera.y}}
function setRoom(z,anchor={x:E.W/2,y:E.H/2},world=toWorld(anchor)){
 camera.z=clamp(Number(z)||1,1,3.5);
 camera.x=clamp(anchor.x-world.x*camera.z,E.W*(1-camera.z),0);
 camera.y=clamp(anchor.y-world.y*camera.z,E.H*(1-camera.z),0);
 return camera.z
}
function resetRoom(){camera.z=1;camera.x=camera.y=0;return 1}
function applyTraySize(){
 const baseH=106,limit=matchMedia('(orientation:landscape)').matches?Math.max(106,Math.floor(innerHeight*.29)):260;
 const h=Math.round(Math.min(limit,baseH*trayZoom)),width=Math.round(114*trayZoom);
 app.style.setProperty('--magic51-h',h+'px');app.style.setProperty('--magic51-w',width+'px');app.style.setProperty('--magic51-img-h',Math.max(62,h-39)+'px');app.style.setProperty('--magic51-img-w',Math.max(90,width-12)+'px');app.style.setProperty('--magic51-font',Math.round(12+Math.min(7,(trayZoom-1)*5))+'px');
}
function setTray(z,anchor=null){
 const rect=tray.getBoundingClientRect(),p=anchor==null?rect.width/2:anchor-rect.left;
 const old=Math.max(1,tray.scrollWidth),u=(tray.scrollLeft+p)/old;
 trayZoom=clamp(Number(z)||1,1,2.4);applyTraySize();
 tray.scrollLeft=Math.max(0,u*tray.scrollWidth-p);return trayZoom
}
function reset(){resetRoom();setTray(1);return 1}
E.coords=function(e){let p=prev.coords(e);return active()?toWorld(p):p};
cloud.draw=function(c){
 if(!active()||camera.z===1)return prev.draw(c);
 c.save();c.beginPath();c.rect(0,0,E.W,E.H);c.clip();c.translate(camera.x,camera.y);c.scale(camera.z,camera.z);
 try{return prev.draw(c)}finally{c.restore()}
};
function clearRoom(){fingers.clear();owned.clear();pinch=null;pan=null}
cloud.exit=function(){clearRoom();reset();return prev.exit()};
cloud.switch=function(k){if(k!=='Potions'){clearRoom();reset()}return prev.switch(k)};
E.down=function(e){
 if(!active()||e.pointerType==='mouse')return prev.down(e);
 owned.delete(e.pointerId);let p=prev.coords(e);fingers.set(e.pointerId,p);
 if(pinch){owned.add(e.pointerId);capture(cv,e.pointerId);e.preventDefault();return}
 if(fingers.size===2){
  const entries=[...fingers],a=entries[0][1],b=entries[1][1],center=mid(a,b),world=toWorld(center);
  prev.cancel();pan=null;pinch={ids:entries.map(v=>v[0]),d:Math.max(12,dist(a,b)),z:camera.z,world};
  for(let id of fingers.keys()){owned.add(id);capture(cv,id)}e.preventDefault();return
 }
 // A finger on empty background pans an enlarged shop; an ingredient or control
 // is still handled by the normal direct-touch engine.
 if(camera.z>1.01&&!E.pick(toWorld(p))){pan={id:e.pointerId,screen:p,x:camera.x,y:camera.y};owned.add(e.pointerId);capture(cv,e.pointerId);e.preventDefault();return}
 return prev.down(e)
};
E.move=function(e){
 if(active()&&fingers.has(e.pointerId)){
  const p=prev.coords(e);fingers.set(e.pointerId,p);
  if(pinch){let [a,b]=pinch.ids.map(id=>fingers.get(id));if(a&&b)setRoom(pinch.z*dist(a,b)/pinch.d,mid(a,b),pinch.world);e.preventDefault();return}
  if(pan?.id===e.pointerId){camera.x=clamp(pan.x+p.x-pan.screen.x,E.W*(1-camera.z),0);camera.y=clamp(pan.y+p.y-pan.screen.y,E.H*(1-camera.z),0);e.preventDefault();return}
 }
 if(owned.has(e.pointerId)){e.preventDefault();return}return prev.move(e)
};
E.up=function(e){
 fingers.delete(e.pointerId);
 if(owned.has(e.pointerId)){pinch=null;if(pan?.id===e.pointerId)pan=null;e.preventDefault();release(cv,e.pointerId);return}
 return prev.up(e)
};
E.cancel=function(){clearRoom();return prev.cancel()};
cv.addEventListener('lostpointercapture',e=>{if(owned.delete(e.pointerId)){e.stopImmediatePropagation();fingers.delete(e.pointerId);pinch=null;if(pan?.id===e.pointerId)pan=null}},true);
// The separate inventory is a real scrollable list: pinch changes tile size,
// preserving the position under the fingers and cancelling any pending item drag.
tray.addEventListener('pointerdown',e=>{
 if(!active()||e.pointerType==='mouse')return;
 trayOwned.delete(e.pointerId);trayFingers.set(e.pointerId,{x:e.clientX,y:e.clientY,tile:e.target.closest?.('button')});
 if(trPinch){trayOwned.add(e.pointerId);capture(tray,e.pointerId);e.preventDefault();e.stopImmediatePropagation();return}
 if(trayFingers.size===2){
  let entries=[...trayFingers],a=entries[0][1],b=entries[1][1];
  trPinch={ids:entries.map(v=>v[0]),d:Math.max(12,dist(a,b)),z:trayZoom};
  for(let [id,v] of entries){v.tile?._magic51Cancel?.();trayOwned.add(id);capture(tray,id)}
  trSuppress=performance.now()+300;e.preventDefault();e.stopImmediatePropagation()
 }
},true);
tray.addEventListener('pointermove',e=>{
 if(!active()||!trayFingers.has(e.pointerId))return;
 let old=trayFingers.get(e.pointerId);trayFingers.set(e.pointerId,{...old,x:e.clientX,y:e.clientY});
 if(trPinch){let [a,b]=trPinch.ids.map(id=>trayFingers.get(id));if(a&&b)setTray(trPinch.z*dist(a,b)/trPinch.d,(a.x+b.x)/2)}
 if(trayOwned.has(e.pointerId)){trSuppress=performance.now()+300;e.preventDefault();e.stopImmediatePropagation()}
},true);
function endTray(e){
 trayFingers.delete(e.pointerId);
 if(trayOwned.delete(e.pointerId)){trPinch=null;trSuppress=performance.now()+300;e.preventDefault();e.stopImmediatePropagation();release(tray,e.pointerId)}
}
tray.addEventListener('pointerup',endTray,true);tray.addEventListener('pointercancel',endTray,true);
tray.addEventListener('lostpointercapture',e=>{if(e.target===tray){trayFingers.delete(e.pointerId);trayOwned.delete(e.pointerId);if(!trayFingers.size)trPinch=null}},true);
tray.addEventListener('click',e=>{if(active()&&performance.now()<trSuppress&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}},true);
window.addEventListener('resize',applyTraySize);
B.magic51={get zoom(){return camera.z},get trayZoom(){return trayZoom},get pinching(){return !!pinch},get camera(){return{...camera}},setRoom,setTray,reset,resetRoom,toWorld,toScreen,trayOwns:id=>trayOwned.has(id),version:'Magic 51'};
applyTraySize();
})();


/* HOME 41 — empty furniture, independent tabletop pieces and safe, undoable removal. */
(function(){
'use strict';
const B=window.BobaBay,R=B.room24,app=$('app'),map41={
 'approved33_f_01_06':'empty41_coffee','approved33_f_01_07':'empty41_side','approved33_f_03_05':'empty41_tea','approved33_f_03_06':'empty41_dining','approved33_f_03_03':'empty41_desk','approved33_t_02_04':'empty41_mini'
};
const specs=[
 ['empty41_coffee','Empty coffee table','oval',310,'#f9dfca','#e5a98c',.69],
 ['empty41_side','Empty heart side table','side',210,'#f8e0d3','#e7b1a4',.73],
 ['empty41_tea','Empty scalloped tea table','tea',320,'#f6cbdf','#d896c0',.72],
 ['empty41_dining','Empty wooden dining table','dining',410,'#f7c58b','#d8a06d',.76],
 ['empty41_desk','Empty pastel desk','desk',360,'#e4c7ee','#bd96d0',.78],
 ['empty41_mini','Empty little round table','oval',165,'#f9e6cd','#d9ad89',.69]
];
function tableArt(kind,col,shade){
 let wood='#b77f56',edge='#a67569',body='';
 let leg=(x,y,w=20,lean=0)=>'<path d="M'+x+' '+y+'l'+w+' 0 '+lean+' 104q-4 7 -15 4Z" fill="url(#wood)" stroke="'+wood+'" stroke-width="3" stroke-linejoin="round"/>';
 if(kind==='oval'||kind==='side'||kind==='tea'){
  body+='<ellipse cx="150" cy="210" rx="112" ry="10" fill="#a3798e" opacity=".14"/>';
  if(kind==='tea')body+='<path d="M128 85Q144 144 121 183Q150 194 179 183Q156 144 172 85Z" fill="url(#wood)" stroke="'+wood+'" stroke-width="3"/><ellipse cx="150" cy="195" rx="62" ry="17" fill="url(#wood)" stroke="'+wood+'" stroke-width="3"/>';
  else body+=leg(60,94,24,-10)+leg(218,94,24,7)+leg(132,91,18,2);
  if(kind==='side')body+='<path d="M51 75Q150 110 249 75L239 132Q150 153 61 132Z" fill="url(#body)" stroke="'+edge+'" stroke-width="3"/><path d="M66 103Q150 122 234 103" fill="none" stroke="#c997a1" stroke-width="3"/><path d="M150 123C123 109 140 99 150 109C160 99 177 109 150 123Z" fill="#ea98b8" stroke="#bd8198" stroke-width="2"/>';
  body+='<path d="M23 62Q150 17 277 62L277 82Q268 113 150 118Q32 113 23 82Z" fill="url(#body)" stroke="'+edge+'" stroke-width="4"/>';
  if(kind==='tea')body+='<path d="M24 77Q35 105 49 93Q65 114 81 100Q98 119 115 104Q132 123 150 106Q168 123 185 104Q202 119 219 100Q235 114 251 93Q265 105 276 77" fill="none" stroke="#b97a9f" stroke-width="3"/>';
  body+='<ellipse cx="150" cy="61" rx="127" ry="39" fill="url(#top)" stroke="'+edge+'" stroke-width="4"/><path d="M43 54Q150 1 257 54" fill="none" stroke="#fff8ec" stroke-width="5" stroke-linecap="round"/>';
 }else{
  body+='<ellipse cx="150" cy="209" rx="125" ry="9" fill="#9a718b" opacity=".13"/>'+leg(40,87,24,-6)+leg(239,87,24,6)+leg(88,85,18,1);
  if(kind==='desk')body+='<rect x="185" y="85" width="75" height="107" rx="9" fill="url(#body)" stroke="'+edge+'" stroke-width="3"/><path d="M190 119H255M190 153H255" stroke="#a77fa6" stroke-width="2"/>'+[104,137,172].map(yy=>'<path d="M222 '+yy+'c-14 -10 -5 -17 0 -10 5 -7 14 0 0 10Z" fill="#f7d08f" stroke="#b78b5e" stroke-width="1.7"/>').join('');
  body+='<path d="M22 56L55 21H247L278 56V83Q276 92 266 92H34Q23 92 22 83Z" fill="url(#body)" stroke="'+edge+'" stroke-width="3.5"/><path d="M22 56L55 21H247L278 56Q150 76 22 56Z" fill="url(#top)" stroke="'+edge+'" stroke-width="3.5"/><path d="M64 32H236M48 44H252" stroke="#fdf3db" stroke-width="2.5" opacity=".75"/><path d="M28 57Q150 69 271 57" fill="none" stroke="#fff7e8" stroke-width="4"/>';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="224" viewBox="0 0 300 224"><defs><linearGradient id="body" x2="0" y2="1"><stop stop-color="'+col+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient><linearGradient id="top" x2="0" y2="1"><stop stop-color="#fff4e2"/><stop offset=".72" stop-color="'+col+'"/><stop offset="1" stop-color="'+col+'"/></linearGradient><linearGradient id="wood" x2="1" y2="0"><stop stop-color="#f5d19c"/><stop offset=".55" stop-color="#e5b57f"/><stop offset="1" stop-color="#c68c5c"/></linearGradient></defs>'+body+'</svg>'
}
for(let [key,name,kind,width,col,shade,ratio] of specs){
 const svg=tableArt(kind,col,shade);ASSET_MANIFEST[key]={file:key+'.svg',size:[300,224]};BAY_EMBED[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);addDef(key,name,'Dining',width);
 let d=defs.get(key);d.tableRatio=ratio;d.empty41=true
}
const children=o=>house.list().filter(q=>q.parentId===o.id);
function remove(o,recorded=false,refresh=true){
 let list=house.list();if(!o||!list.includes(o))return false;
 if(!recorded)house.snapshot();
 for(let q of list.filter(q=>q.parentId===o.id||q.heldBy===o.id||q.seat33?.id===o.id)){
  delete q.heldBy;delete q.hand;delete q.seat33;house.poses.delete(q.id);R.fitFloor(q,q.x,Math.max(o.y+18,q.y),false)
 }
 // Stored cupboard contents survive removal of the cupboard itself.
 const stored=house.roomState().world30Storage?.[o.id];
 if(Array.isArray(stored)){for(let q of stored){if(!defs.has(q.key)||list.some(v=>v.id===q.id))continue;delete q.heldBy;delete q.hand;R.fitFloor(q,q.x,o.y+20,false);list.push(q)}delete house.roomState().world30Storage[o.id]}
 list.splice(list.indexOf(o),1);house.motion.delete(o.id);house.poses.delete(o.id);house.selected=null;
 R.syncAll();B.world30.syncHeld();B.world30.syncSeats();save();if(refresh)house.refresh(false);return true
}
function clearTable(o){
 if(!o||!house.list().includes(o)||(!map41[o.key]&&!defs.get(o.key)?.empty41))return false;
 house.snapshot();let list=house.list();
 for(let q of children(o)){list.splice(list.indexOf(q),1);house.motion.delete(q.id);house.poses.delete(q.id)}
 if(map41[o.key])o.key=map41[o.key];
 house.selected=o.id;R.syncAll();save();house.refresh(false);return true
}
const css=document.createElement('style');css.textContent='#bb-home41-actions{position:absolute;left:10px;bottom:10px;display:flex;gap:5px;z-index:30;pointer-events:none}#bb-home41-actions button{pointer-events:auto;background:#fff8efef;border:1px solid #d9b8d1;border-radius:17px;min-height:44px;padding:7px 11px;color:#81546f;font-size:13px;font-weight:850;box-shadow:0 2px 6px #79516e24}#app.bb-direct-moving #bb-home41-actions{visibility:hidden}#bb-home41-actions[hidden]{display:none!important}#bb-home41-actions .ico{font-size:19px}';document.head.append(css);
function emptyCatalogue(){
 B.world30.setPlay(false);house.category='EmptyTables41';house.refresh()
}
function refreshActions(){
 let el=$('bb-home41-actions');if(el)el.remove();
 app.classList.toggle('bb-touch49',E.scene===house);
 if(E.scene!==house)return;
 $('overlay').querySelectorAll('.bb-tools,.room24-tools').forEach(v=>v.remove());
 let o=house.selectedObj;
 el=document.createElement('div');el.id='bb-home41-actions';el.setAttribute('aria-label','Room actions');
 if(o&&house.list().includes(o)){
  el.append(button('Put away',()=>remove(o),{icon:'×',aria:'Put selected item away'}));
  if(map41[o.key]||defs.get(o.key)?.empty41)el.append(button('Empty table',()=>clearTable(o),{icon:'✿',aria:'Empty selected table'}));
  if(!isPerson(o)&&!isPet(o)&&/neon|lamp|light/i.test(defs.get(o.key)?.name||''))el.append(button(o.unlit?'Light on':'Light off',()=>{house.snapshot();o.unlit=!o.unlit;save();house.refresh(false)},{icon:'☼'}));
  if(o.seat33?.kind==='bed'&&B.home48){el.append(button(o.seat33.tucked?'Blanket off':'Tuck in',()=>B.home48.tuck(o),{aria:'Toggle blanket'}),button('Wake up',()=>B.home48.wake(o),{aria:'Wake up'}))}
 }
 if(house.history.some(v=>v.room===house.room))el.append(button('Undo',()=>house.undo(),{icon:'↶',aria:'Undo room change'}));
 if(el.children.length)$('stage').after(el)
}
const original=house.refresh.bind(house);
house.refresh=function(...args){
 let cat=this.category==='EmptyTables41';if(cat)this.category='Approved33';original(...args);if(cat)this.category='EmptyTables41';
 let dock=$('dock');if(!B.world30.play){let bt=button('Empty tables',emptyCatalogue,{icon:'▤',active:cat,aria:'Empty tables'});dock.insertBefore(bt,dock.children[2]||null)}
 if(cat){
  $('bb-sub')?.replaceChildren();
  const tray=$('tray');tray.replaceChildren(...specs.map(([key,name])=>{let b=tile(name,key,()=>R.makeObject(key)),pt=null,moved=false,skip=false;b.dataset.empty41=key;b.style.touchAction='none';
   b.addEventListener('pointerdown',e=>{pt={id:e.pointerId,x:e.clientX,y:e.clientY,scroll:tray.scrollLeft};moved=false;skip=false;try{b.setPointerCapture(e.pointerId)}catch{}});
   b.addEventListener('pointermove',e=>{if(!pt||pt.id!==e.pointerId)return;let dx=e.clientX-pt.x,dy=e.clientY-pt.y;if(Math.hypot(dx,dy)>9){moved=true;if(Math.abs(dx)>Math.abs(dy)*1.6&&Math.abs(dy)<25)tray.scrollLeft=pt.scroll-dx}});
   b.addEventListener('pointerup',e=>{if(!pt)return;let r=E.canvas.getBoundingClientRect();if(moved){skip=true;if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)R.makeObject(key,E.coords(e))}pt=null});
   b.addEventListener('pointercancel',()=>{pt=null});b.addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopImmediatePropagation()}},true);return b}))
 }
 refreshActions()
};
const basket=$('bb-direct-basket');if(basket){basket.textContent='🗑';basket.title='Select an item, then tap to put it away'}
const go0=E.go.bind(E);E.go=function(id){let r=go0(id);refreshActions();return r};
B.home41={remove,clearTable,emptyCatalogue,keys:specs.map(a=>a[0]),version:'Home 41'};
B.touch49={refresh:refreshActions,version:'Touch 49'};
if(E.scene===house)house.refresh();
})();
