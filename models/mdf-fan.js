/* 米多力 強力遠程渦流扇（MDF-1200DCM1）
   外觀以官網產品圖為主、實拍照片補細節：噴集式出風口（細管＋有肋錐筒）→ 法蘭環 → 有肋前筒 → 香檳銀馬達段（吊架樞軸）→ 有肋後筒 → 擴口式圓唇吸風口（不鏽鋼網罩＋白色扇葉）。
   U 型吊架跨過機身、頂部 L 型安裝板（長孔）；後筒側面黑色電器盒（鎖在吊架臂外側；白色 MEDOLE、翹板開關、兩顆出線固定頭）。
   尺寸：型錄外型 920 × 300 × 463 mm（DCM1 110V／DCM2 220V）。
   平面座標 mm：x = 軸向（出風口 −x → 吸風口 +x），d = 橫向（電器盒側 = +d），h = 高度。 */
(function(){
const DATA=window.MEDOLE_DATA=window.MEDOLE_DATA||{specs:{}};
const SPEC={cat:'vf',size:'920*300*463',motor:'DC 直流無刷馬達',speeds:'12',cmh:'330～1200',w:'7～120',db:'34／38／34／36',kg:'13.4',gkg:'14.5',
  env:'5 ℃～40 ℃',control:'微電腦控制',mount:'吊頂／壁掛兩用',remote:'✓',rs485:'✓',drycon:'✓',output:'可選擇運轉或故障輸出',station:'1～8',ab:'✓',sensor:'●',thctl:'溫度 ±2 ℃、濕度 +3%～5% 自動控制',clean:'●'};
DATA.specs['MDF-1200DCM1']=Object.assign({},SPEC,{power:'110 V／60 Hz／1φ'});
DATA.specs['MDF-1200DCM2']=Object.assign({},SPEC,{power:'220 V／60 Hz／1φ'});
const AC={size:'745*300*463',motor:'AC 交流馬達',speeds:'3',kg:'12',gkg:'13'};
DATA.specs['MDF-600AC1']=Object.assign({},SPEC,AC,{power:'110 V／60 Hz／1φ',cmh:'400／560／660',w:'39／54／68',db:'42／48／42／43'});
DATA.specs['MDF-600AC2']=Object.assign({},SPEC,AC,{power:'220 V／60 Hz／1φ',cmh:'510／610／740',w:'53／66／83',db:'45／58／45／49'});
DATA.specs['MDF-1200AC2']=Object.assign({},SPEC,AC,{power:'220 V／60 Hz／1φ',cmh:'800／1000／1080',w:'115／120／124',db:'52／65／53／57'});

let TH=null;
function build(K,LEN){LEN=LEN||920;
  TH=window.THREE;const m=K.mat;
  const C=c=>new TH.Color(c).convertSRGBToLinear();
  const blk=new TH.MeshStandardMaterial({color:C(0x15161a),metalness:.15,roughness:.26,envMapIntensity:1.3});      // 亮面黑塑膠筒身
  const blkM=new TH.MeshStandardMaterial({color:C(0x1b1c1f),metalness:.3,roughness:.55});                           // 霧黑鈑金（吊架、控制盒）
  const dimple=new TH.MeshStandardMaterial({color:C(0x060607),roughness:.9});
  const silver=new TH.MeshStandardMaterial({color:C(0xb9b4a8),metalness:.75,roughness:.33,envMapIntensity:1.2});   // 香檳銀馬達段
  const sus=new TH.MeshStandardMaterial({color:C(0xc8ccd0),metalness:.9,roughness:.25,side:TH.DoubleSide});
  const white=new TH.MeshStandardMaterial({color:C(0xeeeeea),roughness:.45,side:TH.DoubleSide});
  const dark=new TH.MeshStandardMaterial({color:C(0x0b0b0c),roughness:.95,side:TH.DoubleSide});

  const KA=LEN/1235,KR=130/152.5;   /* 型錄 920 × 300 × 463：機身依原比例建模後，沿軸向 ×KA、徑向 ×KR 縮放（筒身 Ø260） */
  const L=1235,X0=-L/2,hc=420,R=152.5,RR=158;
  const xN1=X0+110,xC1=X0+336,xF0=X0+344,xF1=X0+604,xM0=X0+612,xM1=X0+762,xB0=X0+770,xS=X0+1020,xB1=X0+1200,xp=(xM0+xM1)/2;

  /* 有肋筒（沿 x 軸）：r0→r1，n 條縱向凹槽 */
  const fluted=(x0,x1,r0,r1,n,dep,mat)=>{const ns=n*10,P=[],I=[];
    for(let j=0;j<2;j++){const x=j?x1:x0,r=j?r1:r0;for(let i=0;i<=ns;i++){const t=2*Math.PI*i/ns,rr=r-dep*Math.pow(0.5+0.5*Math.cos(n*t),6);P.push(x,rr*Math.cos(t),rr*Math.sin(t));}}
    for(let i=0;i<ns;i++){const a=i,b=i+1,c=ns+1+i,d=ns+2+i;I.push(a,b,c,b,d,c);}
    const g=new TH.BufferGeometry();g.setAttribute('position',new TH.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
    const o=new TH.Mesh(g,mat);o.position.set(K.cx(0),hc,K.cz(0));o.castShadow=o.receiveShadow=true;return K.addMesh(o);};
  const at=(o,x,y,z)=>{o.position.set(K.cx(x),hc+y,K.cz(z));o.castShadow=true;return K.addMesh(o);};
  const dimples=(x,r,n,off)=>{for(let k=0;k<n;k++){const t=2*Math.PI*(k+off)/n,o=new TH.Mesh(new TH.SphereGeometry(1,14,8),dimple);
    o.scale.set(8.5,1.3,3.2);o.rotation.x=t;at(o,x,(r+0.3)*Math.cos(t),(r+0.3)*Math.sin(t));}};
  const ring=(x,w,screws)=>{K.lathe('x',1,x,hc,0,[[R-4,0],[RR,0],[RR,w],[R-4,w]],blk,72);
    for(let k=0;k<screws;k++){const t=2*Math.PI*(k+0.5)/screws,s=new TH.Mesh(new TH.CylinderGeometry(3.2,3.2,2.2,12),blkM);s.rotation.x=t;at(s,x+w/2,(RR+1)*Math.cos(t),(RR+1)*Math.sin(t));}};

  /* ---------- 機身（可隨吊架樞軸傾斜） ---------- */
  let blades=null,flow=null;
  /* 機身整體沿軸向 ×KA、徑向 ×KR 縮放；控制盒、樞軸螺栓等零件改用等比例 ×KR（抵銷軸向差異），避免 LOGO、螺栓頭被拉扁 */
  const uni=(x,fn)=>{const g=K.group(fn),f=KR/KA,cx=K.cx(x);g.scale.set(f,1,1);g.position.x=cx-f*cx;return g;};
  const body=K.group(()=>{
    /* 出風口：細管（前緣加厚唇）＋內部深色 */
    K.lathe('x',1,X0,hc,0,[[99,70],[99,0],[110,0],[110,12],[107.5,14],[107.5,xN1-X0]],blk,72);
    K.disc('x',99,X0+68,hc,0,dark);
    fluted(xN1,xC1,107.5,150,28,2.2,blk);                                  // 噴集錐筒（有肋）
    ring(xC1,8,10);
    fluted(xF0,xF1,R,R,36,2.6,blk);dimples(xF0+40,R,10,0);dimples(xF1-40,R,10,0.5);   // 前筒＋橢圓凹點
    ring(xF1,8,10);
    K.lathe('x',1,xM0,hc,0,[[143,0],[143,xM1-xM0]],silver,72);             // 香檳銀馬達段
    [xM0+14,xM1-14].forEach(x=>[0.6,2.5,3.7,5.6].forEach(t=>{const s=new TH.Mesh(new TH.CylinderGeometry(2.6,2.6,1.6,10),blkM);s.rotation.x=t;at(s,x,143.6*Math.cos(t),143.6*Math.sin(t));}));
    [1,-1].forEach(sd=>{K.box(xM0+6,xM1-6,hc-1,hc+1,sd*143.2-0.8,sd*143.2+0.8,dimple);   // 上下殼接縫
      uni(xp,()=>{K.box(xp-42,xp+42,hc-34,hc+34,sd>0?140:-155,sd>0?155:-140,blkM,4);                  // 樞軸座板（等比例）
      K.lathe('z',sd,xp,hc,0,[[0.01,155],[15,155],[15,158],[9.5,158],[9.5,165.5],[0.01,165.5]],sus,6);});});   // 墊圈＋六角螺栓頭（等比例）
    ring(xM1,8,10);
    fluted(xB0,xS,R,R,36,2.6,blk);dimples(xB0+40,R,10,0.5);dimples(xS-34,R,10,0);
    K.lathe('x',1,xS,hc,0,[[R-3,0],[R+1,0],[R+1,4],[R-3,4]],dimple,72);    // 筒身接縫
    fluted(xS+4,xB1,R,R,36,2.6,blk);dimples(xB1-36,R,10,0.5);
    /* 擴口式吸風口：圓唇往內捲 */
    K.lathe('x',1,xB1,hc,0,[[R,0],[156,7],[158.5,17],[157,27],[150,33.5],[139,35],[128,32.5],[123.5,26],[123,0],[123,-120]],blk,96);
    K.lathe('x',1,xB1-120,hc,0,[[122,0],[122,150]],sus,72);                // 不鏽鋼內襯
    K.disc('x',121,xB1-118,hc,0,dark);
    /* 不鏽鋼網罩：同心圓＋放射肋 */
    for(let r=22;r<=118;r+=16){const tr=new TH.Mesh(new TH.TorusGeometry(r,1.1,6,72),sus);tr.rotation.y=Math.PI/2;at(tr,xB1+20,0,0);}
    for(let k=0;k<8;k++){const t=k*Math.PI/4,s=new TH.Mesh(new TH.BoxGeometry(1.6,104,2.2),sus);s.rotation.x=t;at(s,xB1+20,66*Math.cos(t),66*Math.sin(t));}
    {const hub=new TH.Mesh(new TH.CylinderGeometry(14,14,4,24),sus);hub.rotation.z=Math.PI/2;at(hub,xB1+20,0,0);}
    /* 白色扇葉（運轉時旋轉） */
    blades=new TH.Group();blades.position.set(K.cx(xB1-70),hc,K.cz(0));
    {const hb=new TH.Mesh(new TH.CylinderGeometry(42,42,30,40),white);hb.rotation.z=Math.PI/2;blades.add(hb);
     for(let k=0;k<11;k++){const t=2*Math.PI*k/11,b=new TH.Mesh(new TH.BoxGeometry(22,74,2.2),white);const piv=new TH.Group();piv.rotation.x=t;b.position.y=42+37;b.rotation.y=0.55;piv.add(b);blades.add(piv);}}
    K.addMesh(blades);
    /* 渦旋氣流粒子（運轉時顯示，從出風口往前螺旋擴散） */
    {const NS=150,TR=7,N=NS*TR,P=new Float32Array(N*3),Cc=new Float32Array(N*4),g=new TH.BufferGeometry();g.setAttribute('position',new TH.BufferAttribute(P,3));g.setAttribute('color',new TH.BufferAttribute(Cc,4));   /* RGBA：粒子用真透明度淡入淡出 */
     const dot=document.createElement('canvas');dot.width=dot.height=64;{const c=dot.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);}
     flow=new TH.Points(g,new TH.PointsMaterial({size:0.048,map:new TH.CanvasTexture(dot),vertexColors:true,transparent:true,opacity:.9,depthWrite:false,blending:TH.NormalBlending}));flow.position.set(K.cx(X0),hc,K.cz(0));flow.visible=false;flow.frustumCulled=false;
     flow.userData.seed=Array.from({length:NS},(_,i)=>[i/NS,Math.random()*Math.PI*2,0.8+Math.random()*0.4,0.85+Math.random()*0.3]);flow.userData.TR=TR;K.addMesh(flow);}
  });
  /* 樞軸：機身繞橫軸（d）傾斜 */
  const pivot=new TH.Group(),par=body.parent;par.remove(body);pivot.add(body);par.add(pivot);
  pivot.position.set(K.cx(xp),hc,K.cz(0));body.position.set(-K.cx(xp),-hc,-K.cz(0));pivot.scale.set(KA,KR,KR);

  /* ---------- U 型吊架＋頂部 L 型安裝板（不隨機身傾斜） ---------- */
  const HB=hc-RR*KR+463-70,AD=142;   /* 總高 463（機身底 → 安裝板頂）、總寬 300（吊架外緣） */
  [1,-1].forEach(sd=>{K.box(xp-20,xp+20,hc-26,HB,sd>0?AD:-AD-6,sd>0?AD+6:-AD,blkM,6);
    K.lathe('z',sd,xp,hc,sd*AD,[[0.01,6],[11,6],[11,12],[0.01,12]],sus,6);});
  K.box(xp-20,xp+20,HB-6,HB,-AD-6,AD+6,blkM,2);
  K.box(xp-38,xp+38,HB,HB+4,-150,150,blkM,1.5);
  K.box(xp+34,xp+38,HB+4,HB+70,-150,150,blkM,1.5);
  for(let k=-2;k<=2;k++){K.box(xp+37.6,xp+38.4,HB+26,HB+40,k*55-14,k*55+14,dimple,5);K.box(xp-6,xp+6,HB+3.8,HB+4.4,k*55-3,k*55+3,dimple,3);}
  /* 電器盒：鎖在 +d 側吊架臂外側（不隨機身傾斜、不嵌入機身），白色 MEDOLE 在外側面、翹板開關在朝出風口的側面、底部兩顆出線固定頭 */
  {const b0=xp-62,b1=xp+112,bh0=hc-78,bh1=hc+96,d0=AD+6,bd=d0+62;
   K.box(b0,b1,bh0,bh1,d0,bd,blkM,3);
   const t=new TH.CanvasTexture(document.createElement('canvas'));const cv=t.image;cv.width=702;cv.height=142;t.encoding=TH.sRGBEncoding;
   const im=new Image();im.onload=()=>{const g=cv.getContext('2d');g.drawImage(im,0,0,702,142);g.globalCompositeOperation='source-in';g.fillStyle='#ffffff';g.fillRect(0,0,702,142);t.needsUpdate=true;};im.src='icons/medole-logo.png';
   K.decal((b0+b1)/2+8,hc+12,bd+0.3,112,112*142/702,'z+',t);
   K.box(b0-3,b0,hc-58,hc-30,bd-36,bd-18,blkM,1.5);K.box(b0-6.5,b0-3,hc-52,hc-42,bd-33,bd-21,dimple,1);   // 翹板開關（朝出風口側面）
   [b0+70,b0+122].forEach(x=>K.lathe('y',-1,x,bh0,(d0+bd)/2,[[0.01,0],[11,0],[11,7],[9,9],[9,19],[0.01,19]],sus,24));   // 出線固定頭
   [[b0+9,bh0+9],[b1-9,bh0+9],[b0+9,bh1-9],[b1-9,bh1-9]].forEach(([x,h])=>K.screw(x,h,bd,1,2.4,blkM));}

  /* 互動：運轉（扇葉旋轉＋渦旋氣流）、出風角度（下吹 0／15／30°） */
  const run={kind:'custom',name:'運轉',noView:true,labels:[['in','停止','—'],['on','運轉','渦旋氣流']],t:0,
    update(dt){const on=this.state==='on';this.t+=((on?1:0)-this.t)*Math.min(1,dt*1.5);blades.rotation.x-=dt*this.t*42;
      flow.visible=this.t>0.03;if(!flow.visible)return 0;
      const P=flow.geometry.attributes.position.array,Cc=flow.geometry.attributes.color.array,S=flow.userData.seed,now=performance.now()/1000;
      /* 渦旋：出口處轉得快、往前逐漸變慢並擴散；每顆粒子後面拖 6 個殘影 → 螺旋流線 */
      const TR=flow.userData.TR;
      S.forEach(([ph,a0,sp,rk],i)=>{const u0=(now*1.1*sp+ph)%1;
        for(let k=0;k<TR;k++){const u=Math.max(0,u0-k*0.01),j=(i*TR+k)*3,q=(i*TR+k)*4,x=-25-u*1000,r=(58+170*Math.pow(u,1.2))*rk,a=a0+34*u-12*u*u+now*3.0;
          P[j]=x;P[j+1]=r*Math.cos(a);P[j+2]=r*Math.sin(a);
          Cc[q]=0.05;Cc[q+1]=0.52;Cc[q+2]=0.60;Cc[q+3]=Math.min(1,Math.min(1,u0*7)*Math.pow(1-u0,0.7)*1.6)*this.t*(1-k*0.13)*0.95;}});
      flow.geometry.attributes.position.needsUpdate=true;flow.geometry.attributes.color.needsUpdate=true;return 0;}};
  const tilt={kind:'custom',name:'出風角度（吊架樞軸）',noView:true,resetOnDims:true,labels:[['in','水平','0°'],['15','下吹','15°'],['30','下吹','30°']],a:0,
    update(dt){const goal=(+this.state||0)*Math.PI/180;this.a+=(goal-this.a)*Math.min(1,dt*2.2);pivot.rotation.z=this.a;this.hideStage=(+this.state||0)>0;   /* 切回水平立即顯示展示台 */
      const s=Math.sin(this.a),c=Math.cos(this.a),low=Math.min(-(687*KA*s+110*KR*c),-(347*KA*s+RR*KR*c),-(RR*KR*c));return Math.max(0,-(hc+low)+4);}};
  K.movers.push(run,tilt);K.service({none:true});

  const sx=x=>xp+(x-xp)*KA,xa=sx(X0),xb=sx(X0+L),rr=RR*KR;
  K.tag(xa+20,hc+130,0,[-1,0,0],'SA','出風口','噴集式');
  K.tag(xb-10,hc+150,0,[1,0,0],'RA','吸風口','擴口式');
  K.tag(xp+25,hc+120,AD+68,[0,0,1],'CB','電器盒');
  K.tag(xp,HB+90,0,[0,1,0],'HB','安裝架','吊頂／壁掛');
  K.dim([xa,hc-rr,rr+60],[xb,hc-rr,rr+60],[0,0,60],String(LEN));
  K.dim([xp-90,HB+70,-150],[xp-90,HB+70,150],[0,40,0],'300');
  K.dim([xp-120,hc-rr,-AD-6],[xp-120,HB+70,-AD-6],[0,0,-60],'463');
}

[['MDF-600AC1','110 V／60 Hz／1φ',745],['MDF-600AC2','220 V／60 Hz／1φ',745],['MDF-1200AC2','220 V／60 Hz／1φ',745],['MDF-1200DCM1','110 V／60 Hz／1φ',920],['MDF-1200DCM2','220 V／60 Hz／1φ',920]].forEach(([id,pw,len])=>(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id,slug:id.toLowerCase(),cat:'vf',kind:'強力遠程渦流扇',finish:'black',material:'黑色有肋筒身',
  center:{x:Math.round(18*len/920),d:0},footprint:{L:len,D:300,H:780},
  note:'外觀以官網產品圖為主、實拍照片補細節；外型尺寸依型錄（AC 款 745 × 300 × 463、DC 款 920 × 300 × 463）。',
  variants:{fixed:'電源 '+pw},
  build(K){build(K,len);}
}));
})();
