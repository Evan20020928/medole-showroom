/* MD-70LBAD 走道型吊隱式除濕機 — plan from MD-ALL_NEW_2026.dxf block (cm→mm, origin = overall left / back), heights from catalog p.15. */
(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id:'MD-70LBAD', slug:'md-70lbad', kind:'吊隱式風管除濕機（走道型）', finish:'black',
  center:{x:328.5,d:330}, footprint:{L:662,D:660,H:310},
  note:'依 DXF 平面圖塊與型錄外型尺寸圖建模；未標註部位依圖面比例量取（誤差約 ±5 mm）。標配為單出自然回，回風側為甲醛濾網＋初效濾網（可側拉或下拉），構造依原廠 MD-70LB 3D 檔。選配回風箱（實機照片）：8" 回風口，箱底 L 形底蓋由回風面下緣兩顆星型旋鈕鎖住，轉開後往下掀，濾網上抬出溝槽、稍傾斜往下抽出。',
  variants:{default:'s1-r0',supply:[{id:'s1',name:'單出',spec:'8"×1'}],
    ret:[{id:'r0',name:'自然回',spec:'甲醛+初效'},{id:'rb',name:'回風箱',spec:'8"×1・選配'}]},
  build(K,v){
    const m=K.mat,F=window.MEDOLE_FAMILIES,H=310,RB=v&&v.ret&&v.ret.id==='rb';
    K.box(45,612,9.5,H,28,561,m.body,4);K.box(51,606,0,9.5,34,555,m.seam);
    [[188,194],[347,353]].forEach(([a,b])=>K.ridge(47,610,a-3,b+3,H,5,m.body));
    /* end rails with hanger holes：吊耳中心距 622（左右）× 435（前後），依型錄 */
    [[0,45],[612,657]].forEach(([x0,x1])=>{const hx=x0<45?15:637,ns=[52.5,487.5].map(d=>({x:hx,d,r:7,dir:x0<45?'-x':'+x'}));/* 左側長條開口；右側圓孔＋開口 */K.plateCut(x0,x1,28,510,40,43,ns,m.body);K.box(x0<45?42:612,x0<45?45:615,43,72,28,510,m.body);});
    [15,637].forEach(x=>[52.5,487.5].forEach(d=>K.hole(x,d,43,7,{dir:x<300?'-x':'+x'})));   // 吊耳中心距 622 × 435（型錄）   // 吊孔向兩側開口（實際挖孔）
    /* control box on the front face + gland + lamp */
    K.box(45,226,9.5,H,561,629,m.body2,3);K.box(45,112,20,117,629,659,m.body);K.warnLabel(78.5,68.5,659,42.7,85.4,'z+');/* 電源警告貼紙 */window.MEDOLE_FAMILIES.gland(K,'x',-1,45,110,595);/* 出線孔 Ø25＋橡膠圈 */
    let fTip=0,rTip=0;
    if(!RB)fTip=F.filterSet(K,{src:'70',x0:126,x1:590,h0:98,h1:286,back:28,carbon:true});   // 標配：自然回（甲醛＋初效濾網）
    else{
    /* ---------- 選配回風箱（實機照片）：加裝在標配機身回風面（d=28）外側；回風箱正面 8" 回風口；箱內直立濾網，下緣卡溝槽；
       底蓋為 L 形（箱底板＋回風面下緣直立飾條），鉸鏈在靠機身側（d=128），兩顆星型旋鈕在回風面下緣兩角 ---------- */
    const TH=window.THREE,R70=F.FILTER_RULES['70'],D0=-100,D1=28,PD=D1-D0,HB=100,LH=38,HX0=45,HX1=612,OPEN=Math.asin(HB/PD);   // 掀到外緣碰到機底高度（約 51°）
    rTip=K.ovalDuct({x:328.5,d:D0,dir:-1,hPlate:212,h:212,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.box(49,608,HB-0.3,HB-0.1,D0+26,D1-4,m.hole);                             // 箱底開口（底蓋打開才看得到）
    K.box(56,601,HB-0.34,HB-0.06,D0+8,D0+24,m.ctrl);                             // 濾網下緣溝槽
    const piv=K.group(()=>{});piv.position.set(0,HB,K.cz(D1));
    const lid=K.group(()=>{K.box(HX0+2,HX1-2,HB-2,HB-0.4,D0,D1,m.body2);                  // 底板
      K.box(HX0+2,HX1-2,HB-2,HB+LH,D0-1.6,D0,m.body2);                                        // 回風面下緣直立飾條（旋鈕鎖在這裡）
      [150,178,206,451,479,507].forEach(x=>K.box(x-2.2,x+2.2,HB-2.3,HB-2,D1-28,D1-23.6,m.hole));      // 鉚釘孔（照片）
      [[HX0+20,HX0+60],[HX1-60,HX1-20]].forEach(([a,b])=>K.box(a,b,HB-2.8,HB-2,D1-1.5,D1,m.inox));});   // 鉸鏈
    piv.add(lid);lid.position.set(0,-HB,-K.cz(D1));
    /* 黑色五瓣星型旋鈕 ×2：回風面下緣左右兩角，穿過底蓋飾條鎖入回風箱 */
    const star=()=>{const sh=new TH.Shape(),N=5,R1=13,R2=8.5;for(let i=0;i<=N*12;i++){const a=i/(N*12)*Math.PI*2,r=R2+(R1-R2)*Math.pow(Math.max(0,Math.cos(a*N/2)),2);const X=r*Math.cos(a),Y=r*Math.sin(a);i?sh.lineTo(X,Y):sh.moveTo(X,Y);}return sh;};
    const KH=HB+LH/2,KX=[HX0+24,HX1-24];
    const knobs=KX.map(x=>{const g=K.group(()=>{});g.position.set(K.cx(x),KH,K.cz(D0-1.6));
      const head=new TH.Mesh(new TH.ExtrudeGeometry(star(),{depth:10,bevelEnabled:true,bevelSize:1.2,bevelThickness:1.2,bevelSegments:2,curveSegments:6}),m.ctrl);
      head.position.z=-17;g.add(head);   // 星型頭朝外（−d）
      const hub=new TH.Mesh(new TH.CylinderGeometry(6.5,7.5,7,18),m.ctrl);hub.rotation.x=Math.PI/2;hub.position.z=-3.5;g.add(hub);
      const thr=new TH.Mesh(new TH.CylinderGeometry(2.4,2.4,16,10),m.steel);thr.rotation.x=Math.PI/2;thr.position.z=8;thr.userData.shank=1;thr.visible=false;g.add(thr);
      return g;});
    /* 回風濾網（黑框菱格網）：直立在回風口內側，下緣卡在溝槽 */
    const FT=300,FB=HB+5,FD=D0+16;
    const fp=K.group(()=>{});fp.position.set(0,FT,K.cz(FD));
    const flt=K.group(()=>K.filterFrame(62,595,FB,FT,FD-2,FD+2,8,8,R70.mesh));fp.add(flt);flt.position.set(0,-FT,-K.cz(FD));
    flt.traverse(o=>{if(!o.isMesh)return;if(o.material.map){o.material.color=new TH.Color(0x2f3134).convertSRGBToLinear();o.material.needsUpdate=true;}else o.material=m.ctrl;});   /* 實機濾網：黑框＋黑色菱格網 */
    const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t),cl=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a))),DROP=150;
    K.movers.push({kind:'custom',name:'回風濾網（底蓋下掀）',view:Math.PI+0.45,labels:[['in','收回','鎖上旋鈕'],['open','開蓋','轉開旋鈕・下掀'],['out','抽出','上抬・斜拉']],p:0,
      update(dt){const goal=this.state==='out'?2:this.state==='open'?1:0;this.p+=Math.sign(goal-this.p)*Math.min(Math.abs(goal-this.p),dt*0.75);const p=this.p;
        const u=sm(cl(0,0.3,p)),a=sm(cl(0.3,1,p));   // 旋鈕轉出 → 底蓋外緣往下掀到與機底等高
        knobs.forEach(g=>{g.position.z=K.cz(D0-1.6)-u*16;g.rotation.z=-u*6*Math.PI;g.children.forEach(c=>{if(c.userData.shank)c.visible=u>0.02;});g.visible=a<0.35;});
        piv.rotation.x=-a*OPEN;
        const l=sm(cl(1,1.15,p)),tl=sm(cl(1.12,1.3,p)),dn=sm(cl(1.28,2,p));   // 上抬出溝槽 → 稍微外傾 → 往下抽出
        fp.position.y=FT+l*10-dn*DROP;fp.rotation.x=tl*0.1;
        return Math.max(0,dn*(DROP-FB-10+20));}});
    }   // 下滑軌高於排水頭   // 濾網構造同 MD-70LB 3dm
    const dr=RB?F.drain(K,{axis:'x',x:45,d:180,h:28,len:22}):F.drain(K,{axis:'z',x:71,d:28,h:80,len:26});   // 加回風箱時排水頭改到左端面下方，避開底蓋
    F.screws(K,[[235,176],[235,75]],561);
    K.nameplate(428,52,561.8,150,40,'z+','MD-70LBAD','吊隱式除濕機 70L/日');
    const tip=K.ovalDuct({x:428.5,d:561,dir:1,hPlate:188,h:176,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.tag(428.5,176+97+24,650,[0,0,1],'SA','出風 8"×1');
    if(RB)K.tag(328.5,212+97+10,rTip,[0,0,-1],'RA','回風箱 8"×1（選配）・底蓋下掀抽濾網');
    else K.tag(358,300,fTip,[0,0,-1],'RA','自然回・甲醛＋初效濾網（側拉／下拉）');
    if(RB)K.tag(dr[0],28+40,180,[-1,0,0],'3/4"','排水頭');else K.tag(71,122,dr[2],[0,0,-1],'3/4"','排水頭');
    K.tag(135,330,600,[0,.4,.9],'CB','電器盒');
    K.dim([0,0,660],[657,0,660],[0,0,90],'662');
    K.dim([15,43,52.5],[637,43,52.5],[0,0,-150],'622');
    K.dim([657,43,52.5],[657,43,487.5],[60,0,0],'435');   // 吊耳前後中心距
    if(RB)K.dim([657,0,rTip],[657,0,650],[90,0,0],String(Math.round(650-rTip)));else K.dim([657,0,0],[657,0,660],[90,0,0],'648');
    K.dim([45,0,561],[45,H,561],[0,0,140],'310');
  }
});
