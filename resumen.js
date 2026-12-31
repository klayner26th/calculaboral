// Resumen animado del año. Usa React y Remotion, que carga remotion.js como window.RM.
{
const {React,createRoot,Player,AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig,spring,interpolate,Easing}=self.RM;
const h=React.createElement,C={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const pesos=n=>'$'+new Intl.NumberFormat('es-CO',{maximumFractionDigits:0}).format(n);
const INK='#111',SUN='#fff',BLUE='#111';
const usa=(d=0,o={})=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return spring({frame:f-d,fps,config:{damping:14,...o}})};
const Fondo=({color,children})=>{const p=useCurrentFrame(),r=interpolate(p,[0,18],[0,150],{...C,easing:Easing.out(Easing.cubic)});
  return h(AbsoluteFill,{style:{background:color,clipPath:`circle(${r}% at 50% 100%)`,padding:80,fontFamily:'"Red Hat Display",system-ui,sans-serif',color:INK}},children)};
const Sube=({d=0,style,children})=>{const s=usa(d);return h('div',{style:{opacity:Math.min(1,s),transform:`translateY(${(1-s)*70}px)`,...style}},children)};

// Frente de la empresa: mismas capas del dibujo de la portada, movidas por fotograma
const capa=(html,k)=>h('g',{key:k,dangerouslySetInnerHTML:{__html:html}});
function Portada({d}){
  const f=useCurrentFrame(),n=interpolate(f,[62,86],[0,1],{...C,easing:Easing.inOut(Easing.cubic)}),a=interpolate(f,[0,100],[-42,168],{...C,easing:Easing.inOut(Easing.quad)}),z=interpolate(f,[0,115],[1.1,1],C);
  const fijo=React.useMemo(()=>d.escena[1].replace(/class="palma"/g,''),[]),base=React.useMemo(()=>d.escena[3].replace(/class="(respira|ojos)"/g,''),[]),
    k=interpolate(f,[76,92,106,115],[0,1,1,.35],{...C,easing:Easing.inOut(Easing.cubic)}),per=base.replace('class="a-atras"',`opacity="${1-n}"`).replace('<g class="a-cafe" opacity="0"></g>',`<g opacity="${n}">${self.brazoCafe(k,f/30)}</g>`);
  const mueve=s=>s.replace(/class="noche"/g,`opacity="${n.toFixed(3)}"`).replace('class="orb"',`transform="rotate(${a.toFixed(2)} 300 300)"`);
  return h(AbsoluteFill,{style:{background:'#3f9fe8',fontFamily:'"Red Hat Display",system-ui,sans-serif'}},
    h('svg',{viewBox:'0 -200 600 600',width:1080,height:1080,style:{transform:`scale(${z})`,transformOrigin:'50% 80%'}},capa(mueve(d.escena[0]),1),capa(fijo,2),capa(mueve(d.escena[2]),3),
      h('g',{transform:'translate(206 176) scale(.98)'},capa(per,4))),
    h(AbsoluteFill,{style:{alignItems:'center',textAlign:'center',paddingTop:64,color:n>.5?'#fff':INK}},
      h(Sube,{d:8,style:{fontSize:52,fontWeight:700}},'Tus horas extras de'),h(Sube,{d:16,style:{fontSize:210,fontWeight:900,lineHeight:1,letterSpacing:'-.04em'}},d.anio)));
}
function Meses({d}){
  const f=useCurrentFrame(),{fps}=useVideoConfig(),mx=Math.max(...d.meses.map(m=>m.g.reduce((a,b)=>a+b,0)),1);
  return h(Fondo,{color:'#fff'},h(Sube,{d:6,style:{fontSize:76,fontWeight:800,lineHeight:1.05}},'Así fue tu año, mes a mes'),
    h('div',{style:{display:'flex',gap:16,alignItems:'flex-end',height:600,marginTop:50}},d.meses.map((m,i)=>{
      const s=spring({frame:f-14-i*3,fps,config:{damping:12}});
      return h('div',{key:m.n,style:{flex:1,textAlign:'center',fontSize:28,fontWeight:500}},
        h('div',{style:{height:540,display:'flex',flexDirection:'column-reverse',gap:4,transform:`scaleY(${s})`,transformOrigin:'bottom'}},m.g.map((v,j)=>v?h('div',{key:j,style:{height:`${v/mx*94}%`,background:d.colores[j],borderRadius:6}}):null)),
        h('div',{style:{marginTop:12}},m.n))})),
    h('div',{style:{display:'flex',flexWrap:'wrap',gap:'10px 36px',marginTop:34,fontSize:32}},d.grupos.map((g,i)=>h(Sube,{key:g,d:44+i*5,style:{display:'flex',alignItems:'center',gap:12}},h('span',{style:{width:28,height:28,borderRadius:8,background:d.colores[i]}}),g))));
}
function Top({d}){
  const f=useCurrentFrame(),{fps}=useVideoConfig(),mx=d.top[0]?.v||1;
  return h(Fondo,{color:'#ededed'},h(Sube,{d:6,style:{fontSize:76,fontWeight:800,lineHeight:1.05,marginBottom:44}},'Lo que más te sumó'),
    d.top.map((t,i)=>{const s=spring({frame:f-16-i*9,fps,config:{damping:15}});
      return h('div',{key:t.n,style:{display:'flex',gap:28,alignItems:'center',marginBottom:38,opacity:Math.min(1,s),transform:`translateX(${(1-s)*-160}px)`}},
        h('div',{style:{width:112,height:112,borderRadius:32,background:t.c,display:'grid',placeItems:'center',flex:'none',transform:`rotate(${(1-s)*-60}deg)`}},h('svg',{width:64,height:64,viewBox:'0 0 24 24',fill:'none',stroke:SUN,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round',dangerouslySetInnerHTML:{__html:t.icono}})),
        h('div',{style:{flex:1}},h('div',{style:{display:'flex',justifyContent:'space-between',gap:20,fontSize:37,fontWeight:700}},h('span',null,t.n),h('span',null,pesos(t.v*Math.min(1,s)))),
          h('div',{style:{height:30,borderRadius:10,background:t.c,marginTop:12,width:`${t.v/mx*100*Math.min(1,s)}%`}})))}));
}
function Final({d}){
  const f=useCurrentFrame(),p=interpolate(f,[24,84],[0,1],{...C,easing:Easing.out(Easing.exp)}),z=usa(80,{damping:9});
  const papel=Array.from({length:46},(_,i)=>{const r=n=>{const x=Math.sin(i*91.7+n*37.3)*9999;return x-Math.floor(x)},t=Math.max(0,f-78),y=-80+t*(7+r(1)*8);
    return h('div',{key:i,style:{position:'absolute',left:r(2)*1080+Math.sin(t/9+i)*24,top:y,width:22,height:34,borderRadius:5,background:['#ffb52e','#6c98ff','#ff7f86','#3cc9b4'][i%4],transform:`rotate(${t*(4+r(3)*8)}deg)`,opacity:t?1:0}})});
  return h(Fondo,{color:BLUE},papel,h('svg',{viewBox:'-60 -28 120 254',style:{position:'absolute',left:340,bottom:-190,width:400,transform:`translateY(${(1-usa(10))*500}px)`}},capa(d.escena[3].replace(/class="(respira|ojos|a-atras)"/g,''),1)),h(AbsoluteFill,{style:{alignItems:'center',textAlign:'center',color:'#fff',padding:'80px 40px'}},
    h(Sube,{d:8,style:{fontSize:44,fontWeight:500}},`${pesos(d.suma)} × ${d.pct} %`),
    h(Sube,{d:16,style:{fontSize:64,fontWeight:800,marginTop:16}},'Tu liquidación'),
    h('div',{style:{fontSize:d.total>=1e7?150:166,fontWeight:800,letterSpacing:'-.04em',color:'#ffc93c',lineHeight:1.2,transform:`scale(${1+Math.sin(Math.min(1,z)*Math.PI)*.08})`}},pesos(d.total*p))));
}
const Todo=d=>h(AbsoluteFill,{style:{background:'#111'}},
  h(Sequence,{durationInFrames:115},h(Portada,{d})),h(Sequence,{from:95,durationInFrames:135},h(Meses,{d})),h(Sequence,{from:210,durationInFrames:125},h(Top,{d})),h(Sequence,{from:315,durationInFrames:135},h(Final,{d})));
self.Resumen=(el,datos,auto)=>{const r=createRoot(el);r.render(h(Player,{component:Todo,inputProps:datos,durationInFrames:450,fps:30,compositionWidth:1080,compositionHeight:1080,controls:true,showVolumeControls:false,autoPlay:auto,initialFrame:auto?0:430,acknowledgeRemotionLicense:true,style:{width:'100%'}}));return()=>r.unmount()};
}
