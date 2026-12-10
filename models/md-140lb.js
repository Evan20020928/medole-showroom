/* MD-140LB 吊隱式風管除濕機 — plan from DXF block (origin = overall left / return-flange tips), heights from catalog p.17.
   與 MD-100LB 相同：每個 8" 風口可各自改為 6"+6"、6"+4"+4"、4"×4（分歧風箱）。回風側只有標配回風箱（無自然回）。 */
(function(){
const OPTS=[{id:'8',name:'8"',spec:'單孔'},{id:'66',name:'6"+6"',spec:'雙孔'},{id:'644',name:'6"+4"+4"',spec:'三孔'},{id:'4444',name:'4"×4',spec:'四孔'}];
(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id:'MD-140LB', slug:'md-140lb', kind:'吊隱式風管除濕機', finish:'black',
  center:{x:540,d:302}, footprint:{L:1078,D:604,H:385},
  note:'依 DXF 平面圖塊與型錄外型尺寸圖建模；未標註部位依圖面比例量取（誤差約 ±5 mm）。標配為雙出雙回（8"×2）；每個 8" 風口可各自改為 6"+6"、6"+4"+4"、4"×4 分歧風箱（同 MD-100LB）。',
  variants:{
    default:'8-8-8-8',
    ports:[{id:'sa',side:'s',name:'出風口 A（電器盒側）'},{id:'sb',side:'s',name:'出風口 B'},
           {id:'ra',side:'r',name:'回風口 A（電器盒側）'},{id:'rb',side:'r',name:'回風口 B'}],
    opts:OPTS
  },
  build(K,v){
    const m=K.mat,F=window.MEDOLE_FAMILIES,H=385,B={x0:96,x1:1033,d0:152,d1:510};
    const OD4=98,OD6=146;
    K.box(B.x0,B.x1,9.5,H,B.d0,B.d1,m.body,5);K.box(B.x0+6,B.x1-6,0,9.5,B.d0+6,B.d1-6,m.seam);
    K.box(B.x0,B.x1,9.5,11,471,473,m.seam);
    [[256,267],[363,373]].forEach(([a,b])=>K.ridge(B.x0+2,B.x1-2,a,b,H,5,m.body));
    K.box(30,96,67,H,222,404,m.body2,3);K.box(0,30,67,168,222,288,m.body);K.warnLabel(0,117.5,255.0,44.4,88.8,'x-');   /* 電源警告貼紙 */F.gland(K,'z',1,63,110,404);   /* 出線孔 Ø25＋橡膠圈 */
    F.ears(K,{faceL:B.x0,tipL:50,faceR:B.x1,tipR:1078,d:[182,442],w:56,h:51,x:[68,1056]});
    const dr=F.drain(K,{axis:'z',x:130.5,d:B.d0,h:90,len:29});

    /* one port: 8" oval flange, or a tapered branch box with 6"/4" collars (same layouts as MD-100LB). side 's' faces +d, 'r' faces -d */
    const LAY={
      '66':{holes:[[-80,0,OD6],[80,0,OD6]],w:160,h:88},
      '644':{holes:[[-82,-56,OD4],[-82,56,OD4],[72,0,OD6]],w:155,h:112},
      '4444':{holes:[[-62,-56,OD4],[-62,56,OD4],[62,-56,OD4],[62,56,OD4]],w:120,h:112}
    };
    function port(side,x,opt){
      const sup=side==='s';
      if(opt==='8'){
        if(sup){K.ovalDuct({x,d:B.d1,dir:1,hPlate:238,h:227,plateW:276,plateH:148,plateT:22,cone:28,od:193,len:43.6});return {tip:B.d1+22+28+43.6,top:227+97};}
        K.ovalDuct({x,d:93,dir:-1,hPlate:230,h:230,plateW:276,plateH:148,plateT:21.6,cone:27.1,od:193,len:44.3});return {tip:93-21.6-27.1-44.3,top:230+97};
      }
      const L=LAY[opt],hc=sup?227:230,face=sup?B.d1:93,dir=sup?1:-1,dep=sup?80:55,dF=face+dir*dep;
      const lim=sup?[12,382]:[78,382],cl=(a)=>Math.max(lim[0],Math.min(lim[1],a));
      K.frustumZ(face,[x-L.w-10,x+L.w+10,cl(hc-L.h-15),cl(hc+L.h+15)],dF,[x-L.w,x+L.w,hc-L.h,hc+L.h],m.body2);
      let tip=dF,top=hc+L.h;
      L.holes.forEach(([dx,dh,od])=>{const len=sup?(od===OD6?60:47):(od===OD6?55.4:49);
        if(sup)K.duct({axis:'z',dir:1,x:x+dx,h:hc+dh,d:dF,od,len,plate:[od+8,od+8],plateT:3});
        else K.duct({axis:'z',dir:-1,x:x+dx,h:hc+dh,d:dF,od,len,flare:true,flareR:od===OD6?12:7});
        tip=sup?Math.max(tip,dF+len+3):Math.min(tip,dF-len-3);});
      return {tip,top};
    }

    /* return box (標配) + return ports A/B, supply ports A/B */
    K.box(289,1034,75,385,93,B.d0,m.body2,4);
    F.boxFilters(K,{x0:289,x1:1034,h0:75,h1:385,d0:93,d1:B.d0},{src:'70',carbon:false,fold3:true,back:B.d0});   // 三折式初效濾網
    const ra=port('r',483.5,v.ports.ra.id),rb=port('r',836.2,v.ports.rb.id);
    const sa=port('s',448.5,v.ports.sa.id),sb=port('s',860.3,v.ports.sb.id);
    F.screws(K,[[618,214],[691,214],[618,115],[691,115]],B.d1);
    K.nameplate(v.ports.sa.id==='8'?230:190,60,B.d1+0.8,150,40,'z+','MD-140LB','吊隱式除濕機 140L/日');

    const sTip=Math.max(sa.tip,sb.tip),rTip=Math.min(ra.tip,rb.tip);
    K.tag(654,Math.max(sa.top,sb.top)+24,sTip,[0,0,1],'SA','出風 '+v.ports.sa.name+'／'+v.ports.sb.name);
    K.tag(660,Math.max(ra.top,rb.top)+24,rTip,[0,0,-1],'RA','回風 '+v.ports.ra.name+'／'+v.ports.rb.name);
    K.tag(130.5,134,dr[2],[0,0,-1],'3/4"','排水頭');
    K.tag(0,300,313,[-1,0,0],'CB','電器盒');
    const dF=Math.max(604,sTip),dB=Math.min(0,rTip),D=Math.round(dF-dB);
    K.dim([0,0,dF],[1078,0,dF],[0,0,90],'1078');
    K.dim([68,51,182],[1056,51,182],[0,0,-300],'988');
    K.dim([1078,0,dB],[1078,0,dF],[90,0,0],D===604?'606':String(D));
    K.dim([B.x0,0,B.d1],[B.x0,H,B.d1],[0,0,130],'385');
  }
});
})();
