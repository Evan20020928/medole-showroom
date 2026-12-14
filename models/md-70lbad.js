/* MD-70LBAD 走道型吊隱式除濕機 — plan from MD-ALL_NEW_2026.dxf block (cm→mm, origin = overall left / back), heights from catalog p.15. */
(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id:'MD-70LBAD', slug:'md-70lbad', kind:'吊隱式風管除濕機（走道型）', finish:'black',
  center:{x:328.5,d:330}, footprint:{L:662,D:660,H:310},
  note:'依 DXF 平面圖塊與型錄外型尺寸圖建模；未標註部位依圖面比例量取（誤差約 ±5 mm）。依實機照片：回風側為 8" 回風口（橢圓轉圓接頭）；回風濾網在機殼內、底部卡在溝槽，轉開機殼兩端底部的旋鈕後底蓋往下掀開，濾網往上抬出溝槽、稍微傾斜後往下抽出。',
  variants:{fixed:'單出 8"×1・單回 8"×1'},
  build(K){
    const m=K.mat,F=window.MEDOLE_FAMILIES,H=310;
    K.box(45,612,9.5,H,28,561,m.body,4);K.box(51,606,0,9.5,136,555,m.seam);   /* 底部靠回風側 d 28–132 為可下掀的底蓋 */
    [[188,194],[347,353]].forEach(([a,b])=>K.ridge(47,610,a-3,b+3,H,5,m.body));
    /* end rails with hanger holes (622 × 435) */
    [[0,45],[612,657]].forEach(([x0,x1])=>{const hx=x0<45?27:637,ns=[54,486].map(d=>({x:hx,d,r:7,dir:x0<45?'-x':'+x'}));/* 左側長條開口；右側圓孔＋開口 */K.plateCut(x0,x1,28,510,40,43,ns,m.body);K.box(x0<45?42:612,x0<45?45:615,43,72,28,510,m.body);});
    [20,637].forEach(x=>[54,486].forEach(d=>K.hole(x,d,43,7,{dir:x<300?'-x':'+x'})));   // 吊孔向兩側開口（實際挖孔）
    /* control box on the front face + gland + lamp */
    K.box(45,226,9.5,H,561,629,m.body2,3);K.box(45,112,20,117,629,659,m.body);K.warnLabel(78.5,68.5,659,42.7,85.4,'z+');/* 電源警告貼紙 */window.MEDOLE_FAMILIES.gland(K,'x',-1,45,110,595);/* 出線孔 Ø25＋橡膠圈 */
    /* ---------- 回風側（實機照片）：8" 回風口＋機殼內濾網；底蓋由兩端旋鈕固定，可往下掀開 ---------- */
    const TH=window.THREE,R70=F.FILTER_RULES['70'],PD=104,HX0=45,HX1=612;
    const rTip=K.ovalDuct({x:328.5,d:28,dir:-1,hPlate:188,h:176,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.box(62,595,9.0,9.5,34,126,m.hole);                                   // 底部濾網抽取開口（底蓋關上時被蓋住）
    K.box(66,591,9.2,9.5,40,52,m.ctrl);                                    // 濾網下緣溝槽
    /* 底蓋：底板＋內側上折邊＋兩端耳片（旋鈕鎖點）；鉸鏈在回風面下緣 d=28 */
    const piv=K.group(()=>{});piv.position.set(0,0,K.cz(28));
    const lid=K.group(()=>{K.box(HX0+2,HX1-2,0,1.6,28,28+PD,m.body2);K.box(HX0+2,HX1-2,1.6,8.8,28+PD-1.6,28+PD,m.body2);
      [[HX0-2,HX0],[HX1,HX1+2]].forEach(([a,b])=>K.box(a,b,0,32,30,70,m.body2));
      [150,178,206,451,479,507].forEach(x=>K.box(x-2.2,x+2.2,-0.3,0,40,44.4,m.hole));      // 底蓋鉚釘孔（照片）
      [[HX0+20,HX0+60],[HX1-60,HX1-20]].forEach(([a,b])=>K.box(a,b,-0.4,0,28.5,30,m.inox));});   // 鉸鏈
    piv.add(lid);lid.position.set(0,0,-K.cz(28));
    /* 黑色五瓣星型旋鈕 ×2：機殼兩端底部，穿過底蓋耳片鎖入 */
    const star=()=>{const sh=new TH.Shape(),N=5,R1=13,R2=8.5;for(let i=0;i<=N*12;i++){const a=i/(N*12)*Math.PI*2,r=R2+(R1-R2)*Math.pow(Math.max(0,Math.cos(a*N/2)),2);const X=r*Math.cos(a),Y=r*Math.sin(a);i?sh.lineTo(X,Y):sh.moveTo(X,Y);}return sh;};
    const knobs=[[HX0-2,-1],[HX1+2,1]].map(([x,dir])=>{const g=K.group(()=>{});g.position.set(K.cx(x),18,K.cz(50));
      const head=new TH.Mesh(new TH.ExtrudeGeometry(star(),{depth:10,bevelEnabled:true,bevelSize:1.2,bevelThickness:1.2,bevelSegments:2,curveSegments:6}),m.ctrl);
      head.rotation.y=dir*Math.PI/2;head.position.x=dir*7;g.add(head);
      const hub=new TH.Mesh(new TH.CylinderGeometry(6.5,7.5,7,18),m.ctrl);hub.rotation.z=Math.PI/2;hub.position.x=dir*3.5;g.add(hub);
      const thr=new TH.Mesh(new TH.CylinderGeometry(2.4,2.4,16,10),m.steel);thr.rotation.z=Math.PI/2;thr.position.x=-dir*8;thr.userData.shank=1;thr.visible=false;g.add(thr);
      g.userData.dir=dir;return g;});
    /* 回風濾網（初效，黑框菱格網）：直立在回風口內側，下緣卡在溝槽 */
    const fp=K.group(()=>{});fp.position.set(0,286,K.cz(46));
    const flt=K.group(()=>K.filterFrame(70,587,24,286,44,48,8,8,R70.mesh));fp.add(flt);flt.position.set(0,-286,-K.cz(46));
    flt.traverse(o=>{if(!o.isMesh)return;if(o.material.map){o.material.color=new TH.Color(o.material===undefined?0:0x2f3134).convertSRGBToLinear();o.material.needsUpdate=true;}else o.material=m.ctrl;});   /* 實機濾網：黑框＋黑色菱格網 */
    const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t),cl=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    K.movers.push({kind:'custom',name:'回風濾網（底蓋下掀）',view:Math.PI+0.7,labels:[['in','收回','鎖上旋鈕'],['open','開蓋','轉開旋鈕・下掀'],['out','抽出','上抬・斜拉']],p:0,
      update(dt){const goal=this.state==='out'?2:this.state==='open'?1:0;this.p+=Math.sign(goal-this.p)*Math.min(Math.abs(goal-this.p),dt*0.75);const p=this.p;
        const u=sm(cl(0,0.3,p)),a=sm(cl(0.3,1,p));   // 旋鈕轉出 → 底蓋下掀
        knobs.forEach(g=>{const d=g.userData.dir;g.position.x=K.cx(d<0?HX0-2:HX1+2)+d*u*16;g.rotation.x=-u*6*Math.PI;g.children.forEach(c=>{if(c.userData.shank)c.visible=u>0.02;});g.visible=a<0.5;});
        piv.rotation.x=a*1.78;   // 約 102°，略往外垂
        const l=sm(cl(1,1.12,p)),tl=sm(cl(1.1,1.25,p)),dn=sm(cl(1.22,1.75,p)),ot=sm(cl(1.72,2,p));   // 上抬出溝槽 → 稍微傾斜 → 往下抽出 → 拿到回風側前方
        fp.position.y=286+l*10-dn*300;fp.position.z=K.cz(46)-ot*150;fp.rotation.x=-tl*0.12*(1-ot);
        return Math.max(a*(PD+12),dn*(300-24-10+20));}});
    const dr=F.drain(K,{axis:'z',x:71,d:28,h:80,len:26});
    F.screws(K,[[235,176],[235,75]],561);
    K.nameplate(428,52,561.8,150,40,'z+','MD-70LBAD','吊隱式除濕機 70L/日');
    const tip=K.ovalDuct({x:428.5,d:561,dir:1,hPlate:188,h:176,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.tag(428.5,176+97+24,650,[0,0,1],'SA','出風 8"×1');
    K.tag(328.5,176+97+24,rTip,[0,0,-1],'RA','回風 8"×1・濾網由底蓋下抽');
    K.tag(71,122,dr[2],[0,0,-1],'3/4"','排水頭');
    K.tag(135,330,600,[0,.4,.9],'CB','電器盒');
    K.dim([0,0,660],[657,0,660],[0,0,90],'662');
    K.dim([20,43,54],[637,43,54],[0,0,-150],'622');
    K.dim([657,0,rTip],[657,0,650],[90,0,0],String(Math.round(650-rTip)));
    K.dim([45,0,561],[45,H,561],[0,0,140],'310');
  }
});
