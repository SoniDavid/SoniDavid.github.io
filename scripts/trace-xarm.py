# Traces the error and commanded-speed curves of the Lab 4.2 report into src/data/xarm-runs.json.
# The original CSV logs are not in the repo, so the figures are read back pixel by pixel; axes are calibrated on the gridlines.
# Check: RMSE of the traced curves is 32.3 / 77.7 / 79.4 / 81.0 mm, the report says 32.4 / 78.0 / 79.3 / 81.1.
# Usage: pdfimages -png "Robotics Control Lab 4.2.pdf" x42 && python3 trace-xarm.py   (run in the folder with the x42-*.png files)
import cv2,numpy as np,json
C={'none':('005',(77,634,70),(224,85,.04),(48,703,35,387),(616,720,484-450,560-450)),
   'sine':('006',(78,635,140),(211,59,.10),(49,704,33,385),None),
   'random':('007',(75,607,60),(219,72,.10),(46,698,33,385),None),
   'filtered':('012',(81,652,100),(229.5,69,.10),(53,704,31,430),None)}
out={}
for n,(k,(xa,xb,xs),(y0,y1,yv),(bx0,bx1,by0,by1),_) in C.items():
    im=cv2.imread(f'x42-{k}.png').astype(int)
    b,g,r=im[...,0],im[...,1],im[...,2]
    red=(r-np.maximum(g,b)>70); grn=(g-np.maximum(r,b)>40)
    # legend: remove boxes where text sits: find by long horizontal swatches; mask manual below
    LEG={'005':(560,703,35,115),'006':(280,400,35,112),'007':(46,150,35,112),'012':(560,704,31,110)}[k]
    res={}
    for c,m in (('x',red),('y',grn)):
        m=m.copy(); m[:by0]=m[by1:]=False; m[:,:bx0]=m[:,bx1:]=False
        sw=m[LEG[2]:LEG[3],LEG[0]:LEG[1]]
        # drop only the legend swatch: a run of >=20 px flat in both edges
        lab=cv2.connectedComponentsWithStats(m.astype('uint8'),connectivity=8)
        for i in range(1,lab[0]):
            x,y,w,h,a=lab[2][i]
            if LEG[0]<=x and x+w<=LEG[1] and LEG[2]<=y and y+h<=LEG[3] and 20<=w<=45 and h<=8: m[lab[1]==i]=False
        xs_=np.arange(im.shape[1]); ys=np.full(len(xs_),np.nan)
        for x in xs_:
            q=np.where(m[:,x])[0]
            if len(q): ys[x]=(q.min()+q.max())/2
        ok=~np.isnan(ys); lo,hi=np.where(ok)[0][[0,-1]]
        t=(xs_[lo:hi+1]-xa)/(xb-xa)*xs; v=np.interp(xs_[lo:hi+1],xs_[ok],ys[ok]); v=(y0-v)/(y0-y1)*yv
        res[c]=(t,v); print(n,c,'columns',ok.sum(),'of',hi-lo+1,'t %.1f..%.1f'%(t[0],t[-1]),'RMSE %.1f mm'%(1000*np.sqrt((v**2).mean())),'max %.1f'%(1000*abs(v).max()))
    t=np.arange(0,min(res['x'][0][-1],res['y'][0][-1]),.5); ex=np.interp(t,*res['x']); ey=np.interp(t,*res['y']); e=1000*np.hypot(ex,ey)
    print('   total RMSE %.1f'%np.sqrt((e**2).mean())); out[n]=[round(float(a),1) for a in e]
err=out
C={'none':('008',(129,1317,70),(46,378.5,.12),(67,1464,31,383)),'sine':('009',(129,1317,140),(46,378,.12),(67,1464,31,383)),
   'random':('010',(129,1263,60),(50.5,378,.12),(67,1458,36,388)),'filtered':('013',(127,1350,100),(44,373,.05),(65,1462,28,426))}
# 013: 0.11 at y=110, 0.07 at 373
out={}
for n,(k,(xa,xb,xs),(yt,yb,span),(bx0,bx1,by0,by1)) in C.items():
    im=cv2.imread(f'x42-{k}.png').astype(int); b,g,r=im[...,0],im[...,1],im[...,2]
    m=(np.minimum(r,b)-g>45); m[:by0]=m[by1:]=False; m[:,:bx0]=m[:,bx1:]=False
    f=(lambda y:.11-(y-110)/(373-110)*.04) if n=='filtered' else (lambda y:(yb-y)/(yb-yt)*.12)
    # remove legend swatch rows
    n_,lab,st,_=cv2.connectedComponentsWithStats(m.astype('uint8'),connectivity=8)
    for i in range(1,n_):
        x,y,w,h,a=st[i]
        if h<=4 and 20<=w<=45 and y>by0+40: m[lab==i]=False; print(n,'swatch',x,y,w,h)
    T=[];lo=[];hi=[]
    for x in range(bx0,bx1):
        q=np.where(m[:,x])[0]
        if len(q): T.append((x-xa)/(xb-xa)*xs); hi.append(f(q.min()+.8)); lo.append(f(q.max()-.8))
    T,lo,hi=map(np.array,(T,lo,hi)); w=T<=60
    print(n,'t %.1f..%.1f'%(T[0],T[-1]),'hi max %.4f'%hi.max(),'pinned first 60s: %.0f%%'%(100*(lo[w]>=.115).mean()),'whole: %.0f%%'%(100*(lo>=.115).mean()))
    bins=[]
    for a in np.arange(0,60,.4):
        s=(T>=a)&(T<a+.4); bins.append([round(100*max(0,lo[s].min()),1),round(100*min(.12,hi[s].max()),1)] if s.any() else None)
    out[n]=bins
json.dump({k:{'error':err[k][:121],'speed':out[k]} for k in err},open('xarm-runs.json','w'),separators=(',',':'))
