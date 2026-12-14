/* MD-70LBAD 走道型吊隱式除濕機 — plan from MD-ALL_NEW_2026.dxf block (cm→mm, origin = overall left / back), heights from catalog p.15. */
(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id:'MD-70LBAD', slug:'md-70lbad', kind:'吊隱式風管除濕機（走道型）', finish:'black',
  center:{x:328.5,d:330}, footprint:{L:662,D:660,H:310},
  note:'依 DXF 平面圖塊與型錄外型尺寸圖建模；未標註部位依圖面比例量取（誤差約 ±5 mm）。依實機照片：回風側為 8" 回風口（橢圓轉圓接頭）；回風濾網在機殼內、底部卡在溝槽，轉開機殼兩端底部的旋鈕後底蓋往下掀開，濾網往上抬出溝槽、稍微傾斜後往下抽出。',
  variants:{fixed:'單出 8"×1・單回 8"×1'},
  build(K){
    const m=K.mat,F=window.MEDOLE_FAMILIES,H=310;
    K.box(45,612,9.5,H,128,561,m.body,4);K.box(51,606,0,9.5,134,555,m.seam);   /* 主機身 */
    /* 回風箱（d 0–128）：箱底離設備底部留一段（h 55 起），讓旋鈕轉開後底蓋有空間往下掀 */
    K.box(45,612,55,H,0,128,m.body,4);
    [[188,194],[347,353]].forEach(([a,b])=>K.ridge(47,610,a-3,b+3,H,5,m.body));
    /* end rails with hanger holes (622 × 435) */
    [[0,45],[612,657]].forEach(([x0,x1])=>{const hx=x0<45?27:637,ns=[54,486].map(d=>({x:hx,d,r:7,dir:x0<45?'-x':'+x'}));/* 左側長條開口；右側圓孔＋開口 */K.plateCut(x0,x1,28,510,40,43,ns,m.body);K.box(x0<45?42:612,x0<45?45:615,43,72,28,510,m.body);});
    [20,637].forEach(x=>[54,486].forEach(d=>K.hole(x,d,43,7,{dir:x<300?'-x':'+x'})));   // 吊孔向兩側開口（實際挖孔）
    /* control box on the front face + gland + lamp */
    K.box(45,226,9.5,H,561,629,m.body2,3);K.box(45,112,20,117,629,659,m.body);K.warnLabel(78.5,68.5,659,42.7,85.4,'z+');/* 電源警告貼紙 */window.MEDOLE_FAMILIES.gland(K,'x',-1,45,110,595);/* 出線孔 Ø25＋橡膠圈 */
    /* ---------- 回風側（實機照片）：回風箱正面 8" 回風口；箱內直立濾網，下緣卡溝槽；箱底為底蓋，鉸鏈在靠機身側（d=128），兩端星型旋鈕鎖住外側 ---------- */
    const TH=window.THREE,R70=F.FILTER_RULES['70'],PD=128,HB=54,HX0=45,HX1=612;
    const rTip=K.ovalDuct({x:328.5,d:0,dir:-1,hPlate:188,h:182,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.box(49,608,54.5,55,4,124,m.hole);                                    // 箱底開口（底蓋打開才看得到）
    K.box(56,601,54.2,55,8,24,m.ctrl);                                     // 濾網下緣溝槽
    /* 底蓋：底板＋外緣下折邊＋兩端耳片（旋鈕鎖點）；繞靠機身側鉸鏈往下掀 */
    const piv=K.group(()=>{});piv.position.set(0,HB,K.cz(PD));
    const lid=K.group(()=>{K.box(HX0+2,HX1-2,HB-1.6,HB,0,PD,m.body2);K.box(HX0+2,HX1-2,HB-14,HB-1.6,0,1.6,m.body2);
      [[HX0-2,HX0],[HX1,HX1+2]].forEach(([a,b])=>{K.box(a,b,HB-14,HB,0,PD-4,m.body2);K.box(a,b,HB,HB+30,4,26,m.body2);});
      [150,178,206,451,479,507].forEach(x=>K.box(x-2.2,x+2.2,HB-1.9,HB-1.6,100,104.4,m.hole));      // 鉚釘孔（照片）
      [[HX0+20,HX0+60],[HX1-60,HX1-20]].forEach(([a,b])=>K.box(a,b,HB-2.4,HB-1.6,PD-1.5,PD,m.inox));});   // 鉸鏈
    piv.add(lid);lid.position.set(0,-HB,-K.cz(PD));
    /* 黑色五瓣星型旋鈕 ×2：回風箱兩端外側下角，穿過底蓋耳片鎖入 */
    const star=()=>{const sh=new TH.Shape(),N=5,R1=13,R2=8.5;for(let i=0;i<=N*12;i++){const a=i/(N*12)*Math.PI*2,r=R2+(R1-R2)*Math.pow(Math.max(0,Math.cos(a*N/2)),2);const X=r*Math.cos(a),Y=r*Math.sin(a);i?sh.lineTo(X,Y):sh.moveTo(X,Y);}return sh;};
    const KH=HB+16,KD=15;
    const knobs=[[HX0-2,-1],[HX1+2,1]].map(([x,dir])=>{const g=K.group(()=>{});g.position.set(K.cx(x),KH,K.cz(KD));
      const head=new TH.Mesh(new TH.ExtrudeGeometry(star(),{depth:10,bevelEnabled:true,bevelSize:1.2,bevelThickness:1.2,bevelSegments:2,curveSegments:6}),m.ctrl);
      head.rotation.y=dir*Math.PI/2;head.position.x=dir*7;g.add(head);
      const hub=new TH.Mesh(new TH.CylinderGeometry(6.5,7.5,7,18),m.ctrl);hub.rotation.z=Math.PI/2;hub.position.x=dir*3.5;g.add(hub);
      const thr=new TH.Mesh(new TH.CylinderGeometry(2.4,2.4,16,10),m.steel);thr.rotation.z=Math.PI/2;thr.position.x=-dir*8;thr.userData.shank=1;thr.visible=false;g.add(thr);
      g.userData.dir=dir;return g;});
    /* 回風濾網（黑框菱格網）：直立在回風口內側，下緣卡在溝槽 */
    const FT=300,FB=60,FD=16;
    const fp=K.group(()=>{});fp.position.set(0,FT,K.cz(FD));
    const flt=K.group(()=>K.filterFrame(62,595,FB,FT,FD-2,FD+2,8,8,R70.mesh));fp.add(flt);flt.position.set(0,-FT,-K.cz(FD));
    flt.traverse(o=>{if(!o.isMesh)return;if(o.material.map){o.material.color=new TH.Color(0x2f3134).convertSRGBToLinear();o.material.needsUpdate=true;}else o.material=m.ctrl;});   /* 實機濾網：黑框＋黑色菱格網 */
    const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t),cl=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a))),OPEN=1.22,DROP=200;   // 底蓋約掀 70°（使用者紅線）
    K.movers.push({kind:'custom',name:'回風濾網（底蓋下掀）',view:Math.PI+0.7,labels:[['in','收回','鎖上旋鈕'],['open','開蓋','轉開旋鈕・下掀'],['out','抽出','上抬・斜拉']],p:0,
      update(dt){const goal=this.state==='out'?2:this.state==='open'?1:0;this.p+=Math.sign(goal-this.p)*Math.min(Math.abs(goal-this.p),dt*0.75);const p=this.p;
        const u=sm(cl(0,0.3,p)),a=sm(cl(0.3,1,p));   // 旋鈕轉出 → 底蓋外側往下掀
        knobs.forEach(g=>{const d=g.userData.dir;g.position.x=K.cx(d<0?HX0-2:HX1+2)+d*u*16;g.rotation.x=-u*6*Math.PI;g.children.forEach(c=>{if(c.userData.shank)c.visible=u>0.02;});g.visible=a<0.35;});
        piv.rotation.x=-a*OPEN;
        const l=sm(cl(1,1.15,p)),tl=sm(cl(1.12,1.3,p)),dn=sm(cl(1.28,2,p));   // 上抬出溝槽 → 稍微傾斜 → 往下抽出
        fp.position.y=FT+l*10-dn*DROP;fp.rotation.x=-tl*0.12;
        return Math.max(a*(PD*Math.sin(OPEN)-HB+14),dn*(DROP-FB-10+20));}});
    const dr=F.drain(K,{axis:'x',x:45,d:180,h:28,len:22});   // 排水頭移到左端面下方（回風側已改為回風箱）
    F.screws(K,[[235,176],[235,75]],561);
    K.nameplate(428,52,561.8,150,40,'z+','MD-70LBAD','吊隱式除濕機 70L/日');
    const tip=K.ovalDuct({x:428.5,d:561,dir:1,hPlate:188,h:176,plateW:273,plateH:148,plateT:14.7,cone:29.3,od:193,len:45});
    K.tag(428.5,176+97+24,650,[0,0,1],'SA','出風 8"×1');
    K.tag(328.5,182+97+24,rTip,[0,0,-1],'RA','回風 8"×1・濾網由底蓋下抽');
    K.tag(dr[0],28+40,180,[-1,0,0],'3/4"','排水頭');
    K.tag(135,330,600,[0,.4,.9],'CB','電器盒');
    K.dim([0,0,660],[657,0,660],[0,0,90],'662');
    K.dim([20,43,54],[637,43,54],[0,0,-150],'622');
    K.dim([657,0,0],[657,0,650],[90,0,0],'648');
    K.dim([45,0,561],[45,H,561],[0,0,140],'310');
  }
});
