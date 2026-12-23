"""Non-destructive cleanup of the approved raster pets.
Keeps stable game keys and records source resolution separately from resampled
resolution. No vector tracing or claim of recovered native detail.
"""
import io,base64
import numpy as np
from scipy import ndimage as ndi
from PIL import Image,ImageFilter,ImageDraw

# Visibly clipped or damaged poses: reuse complete, closely matching
# illustrations from the same supplied collection. Keep the saved keys.
REPLACEMENTS={
 'pet34_1_04_01':'pet34_2_04_01',
 'pet34_1_04_02':'pet34_2_04_02',
 'pet34_1_04_03':'pet34_2_04_03',
 'pet34_1_05_02':'pet34_2_05_01',
 'pet34_3_04_02':'pet34_3_03_05',
 'pet34_3_05_04':'pet34_2_05_08',
 'pet34_3_06_04':'pet34_2_04_05',
}
SMALL_PETS={'approved33_t_01_03','approved33_t_01_04'}

def decode(item):
    return Image.open(io.BytesIO(base64.b64decode(item['url'].split(',',1)[1]))).convert('RGBA')

def isolate(im,sheet,name):
    src=np.array(im); rgb=src[:,:,:3].astype(np.float32); alpha=src[:,:,3]/255.0
    h,w=alpha.shape
    # Retain the connected character and any substantial nearby body part.
    # Loose notes, stars, hearts and bubbles belong to the animated effects,
    # not the sprite. This also removes neighbouring-cell scraps.
    binary=alpha>.35
    labels,n=ndi.label(binary,structure=np.ones((3,3),dtype=np.uint8))
    counts=np.bincount(labels.ravel());counts[0]=0
    if not n: raise ValueError('Empty pet illustration: '+name)
    main=labels==counts.argmax(); area=main.sum()
    dist=ndi.distance_transform_edt(~main);keep=main.copy()
    for idx in range(1,n+1):
        if idx==counts.argmax():continue
        yy,xx=np.where(labels==idx)
        if not len(xx):continue
        if counts[idx]>=area*.06 and dist[yy,xx].min()<=3:keep|=labels==idx
    support=ndi.binary_dilation(keep,iterations=1)
    alpha=np.where(support,alpha,0)
    # Remove external cream/pink matte near the outline, never erasing
    # pale highlights, white fur or glass in the interior.
    strong=alpha>.52
    distance=ndi.distance_transform_edt(strong)
    exterior=~ndi.binary_fill_holes(strong)
    edge_dist=ndi.distance_transform_edt(~exterior)
    r,g,b=rgb.transpose(2,0,1);mn=rgb.min(2);mx=rgb.max(2)
    if sheet in (1,2):matte=(mn>210)&(mx-mn<42)
    else:matte=(r>178)&(g>115)&(b>167)&(b>=g+12)&(r-g<105)&(abs(r-b)<64)
    fade=np.where(matte,np.clip((edge_dist-.95)/1.8,0,1),1)
    alpha*=fade
    # Decontaminate residual pale pixels at the edge using the nearest
    # genuine foreground colours; don't invent any missing detail.
    interior=(alpha>.94)&(distance>=2.0)&~(matte&(edge_dist<3))
    if interior.any():
        inds=ndi.distance_transform_edt(~interior,return_distances=False,return_indices=True)
        near=rgb[inds[0],inds[1]]
        blend=np.where((alpha>0)&(edge_dist<2.0)&matte,.78,0)[:,:,None]
        rgb=rgb*(1-blend)+near*blend
    aa=np.clip(np.rint(alpha*255),0,255).astype(np.uint8)
    rgba=np.concatenate((np.clip(rgb,0,255).astype(np.uint8),aa[:,:,None]),axis=2)
    out=Image.fromarray(rgba,'RGBA')
    bbox=out.getchannel('A').point(lambda a:255 if a>24 else 0).getbbox()
    if not bbox:raise ValueError('Empty pet after cleanup: '+name)
    out=out.crop(bbox)
    # Two-times antialiased raster resampling with mild contour sharpening.
    # This improves sampling, not the native information in the source.
    out=out.resize((out.width*2,out.height*2),Image.Resampling.LANCZOS)
    aa=out.getchannel('A');rgb=out.convert('RGB').filter(ImageFilter.UnsharpMask(radius=1.1,percent=60,threshold=4));rgb.putalpha(aa)
    final=Image.new('RGBA',(rgb.width+16,rgb.height+16),(0,0,0,0));final.paste(rgb,(8,8))
    return final

def prepare(items):
    by={a['key']:dict(a) for a in items if a['category']=='pet' or a['key'] in SMALL_PETS}
    for item in items:
        if item['key'] not in by:continue
        orig=by[item['key']];source=by.get(REPLACEMENTS.get(item['key']),orig)
        im=decode(source);out=isolate(im,source.get('sheet',1),source['name'])
        # Pixel-based quality gate, not merely a successful image decode.
        aa=np.array(out.getchannel('A'));solid=aa>128
        labels,n=ndi.label(solid,np.ones((3,3),dtype=np.uint8))
        counts=np.bincount(labels.ravel());counts[0]=0
        assert solid.mean()>.18, 'Pet body missing: '+item['key']
        assert counts.max()/solid.sum()>.94, 'Detached fragments: '+item['key']
        assert not aa[:4,:].any() and not aa[-4:,:].any() and not aa[:,:4].any() and not aa[:,-4:].any(), 'Pet has no transparent margin: '+item['key']
        buf=io.BytesIO();out.save(buf,format='WEBP',quality=95,method=4,alpha_quality=100)
        item['url']='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode('ascii')
        item['size']=list(out.size);item['native52']=list(im.size);item['source52']=source['key'];item['clean52']=True
    return items
