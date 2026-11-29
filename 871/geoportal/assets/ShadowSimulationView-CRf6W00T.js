const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/shadow-projection-debug-publisher-BesUjLT3.js","assets/index-2vhwazBh.js","assets/vendor-react-core-CYdYPvPj.js","assets/vendor-ui-icons-JgroLZDX.js","assets/vendor-cismap-DPWaOAzX.js","assets/vendor-leaflet-DX9FOFEM.js","assets/vendor-ui-C0G_QHrL.js","assets/vendor-cismap-DIWnF-po.css","assets/vendor-maplibre-Bd7gFevx.js","assets/index-BzmU350M.css","assets/shadow-sun-vector-D9En0iIw.js","assets/ShadowProjectionDebugView-D1KpcwiO.js","assets/ViewStateVisualizer-Co6pAl-t.js","assets/ShadowSimulationDisplaySettingsPanel-IqGryK6Y.js","assets/ShadowSimulationCurveSettings-BXdNAbxN.js"])))=>i.map(i=>d[i]);
import{h as Nr,ac as On,ad as nr,ae as Pr,af as hl,ag as Lo,j as Br,ah as gs,ai as se,aj as Fe,ak as Xe,al as xt,am as Or,an as Ne,ao as sr,ap as Gt,aq as Sn,ar as vs,as as Xi,at as Ln,au as it,q as ml,av as fl,aw as Fn,ax as Fo,ay as we,az as Jt,aA as er,aB as pl,aC as gl,aD as Ft,a2 as M,aE as gi,aF as Bo,aG as vl,aH as Sl,aI as yn,aJ as Hr,aK as ee,aL as ht,V as _,aM as yl,k as Le,aN as Ho,aO as Tl,aP as wl,aQ as Uo,aR as O,aS as Bn,aT as Go,O as Ss,aU as ko,aV as ha,v as ys,aW as Ts,aX as ma,aY as _l,aZ as xl,a_ as fa,a$ as El,b0 as bl,b1 as Rl,b2 as zo,b3 as It,b4 as Al,b5 as Wo,b6 as Ml,b7 as Tn,b8 as Cl,r as pa,c as Be,b9 as Il,D as Vo,ba as Dl,u as Nl,bb as vi,bc as Pl,bd as Ol,be as pn,bf as jo,bg as tr,bh as Ll,bi as Zi,bj as ws,bk as Yo,bl as Fl,bm as Bl,bn as ir,bo as Hl,bp as Ul,bq as ga,br as Gl,bs as kl,bt as Ct,bu as _s,bv as Ur,bw as wn,G as xs,ab as je,bx as tn,by as zl,bz as $o,bA as Wl,bB as Vl,bC as va,bD as Sa,bE as jl,bF as Ko,T as Yl,bG as Ee,bH as Si,bI as yi,bJ as $l,bK as qo,bL as Kl,bM as ql,bN as Ti,bO as Xl,bP as Zl,bQ as Ql,bR as wi,bS as ya,bT as Tr,bU as Jl,g as eu,d as tu,bV as ru,L as _n,bW as nu,bX as Ta,a7 as Xo,bY as Zo,bZ as iu,b_ as su,b$ as au,c0 as ou,c1 as cu,c2 as lu,c3 as uu,c4 as du,c5 as hu,c6 as mu,c7 as wa,a9 as fu}from"./index-2vhwazBh.js";import{g as pu,r as z,d as gu}from"./vendor-react-core-CYdYPvPj.js";import{F as _t,U as vu,bL as Su,V as yu,y as Tu,C as Qo,bq as wu,br as _u,bd as xu,i as Eu,j as bu}from"./vendor-ui-icons-JgroLZDX.js";import"./vendor-cismap-DPWaOAzX.js";import"./vendor-leaflet-DX9FOFEM.js";import{a as Ru}from"./vendor-maplibre-Bd7gFevx.js";import{J as Au,K as Mu,L as Cu,d as Iu}from"./vendor-ui-C0G_QHrL.js";const _a=20;class Du{constructor(e,r=256*1024**2){this.renderer=e,this.maximumBytes=r,this.quad.frustumCulled=!1,this.scene.add(this.quad)}target=null;key=null;broken=!1;captures=0;reuses=0;scene=new Nr;camera=new On;material=new nr({glslVersion:Pr,uniforms:{color:{value:null},depth:{value:null}},vertexShader:`out vec2 uvCopy;
      void main() { uvCopy = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      layout(location = 0) out highp vec4 outputColor;
      in vec2 uvCopy;
      uniform sampler2D color;
      uniform sampler2D depth;
      void main() {
        vec4 value = texture(color, uvCopy);
        if (value.a == 0.0) discard;
        #ifdef TONE_MAPPING
          value.rgb = toneMapping(value.rgb);
        #endif
        outputColor = linearToOutputTexel(value);
        // Offscreen capture uses [0,1]; restore the host framebuffer's actual
        // depth range, including MapLibre's reserved overlay range.
        gl_FragDepth = mix(gl_DepthRange.near, gl_DepthRange.far, texture(depth, uvCopy).r);
      }`,depthTest:!0,depthFunc:hl,depthWrite:!0,transparent:!0,blending:Lo});quad=new Br(new gs(2,2),this.material);get stats(){return{captures:this.captures,reuses:this.reuses,bytes:this.target?this.target.width*this.target.height*_a:0,broken:this.broken}}invalidate(){this.key=null}render(e,r,n,i){var v,p;const s=this.renderer;if(this.broken||!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1||r>s.capabilities.maxTextureSize||n>s.capabilities.maxTextureSize||r*n*_a>this.maximumBytes||!s.extensions.has("EXT_color_buffer_float"))return this.releaseTarget(),i(),!1;const a=s.getRenderTarget(),o=s.getActiveCubeFace(),c=s.getActiveMipmapLevel(),l=s.getViewport(new se),u=s.getScissor(new se),d=s.getScissorTest(),f=s.getClearColor(new Fe),g=s.getClearAlpha(),h=s.autoClear,S=()=>{s.setRenderTarget(a,o,c),s.setViewport(l),s.setScissor(u),s.setScissorTest(d),s.setClearColor(f,g),s.autoClear=h};try{if(((v=this.target)==null?void 0:v.width)!==r||((p=this.target)==null?void 0:p.height)!==n){this.releaseTarget(),this.target=new Xe(r,n,{type:xt,format:Or,minFilter:Ne,magFilter:Ne,depthTexture:new sr(r,n,Gt),samples:0});try{s.initRenderTarget(this.target)}catch{return this.broken=!0,this.releaseTarget(),S(),i(),!1}}const x=JSON.stringify([e,r,n,s.outputColorSpace,s.toneMapping,s.toneMappingExposure,a==null?void 0:a.texture.colorSpace]);return s.autoClear=!1,this.key!==x?(this.key=null,s.setRenderTarget(this.target),s.setViewport(new se(0,0,r,n)),s.setScissorTest(!1),s.setClearColor(0,0),s.clear(!0,!0,!1),i(),this.key=x,this.captures+=1):this.reuses+=1,S(),s.autoClear=!1,this.material.uniforms.color.value=this.target.texture,this.material.uniforms.depth.value=this.target.depthTexture,s.render(this.scene,this.camera),!0}catch(x){throw this.invalidate(),x}finally{S()}}releaseTarget(){var e,r,n;(r=(e=this.target)==null?void 0:e.depthTexture)==null||r.dispose(),(n=this.target)==null||n.dispose(),this.target=null,this.key=null}dispose(){this.releaseTarget(),this.broken=!0,this.material.dispose(),this.quad.geometry.dispose()}}const xa=(t,e,r,n,i)=>{const s=n+e,a=Math.floor(s),o=s-a;if(a===0)return{dateState:t,yearDayProgress:o};const c=i?{year:t.year,dayOfYear:(t.dayOfYear-1+a)%Sn(t.year)+1}:Xi(t,a);return{dateState:(i?{...t,...c}:Ln({...t,...c},r))??t,yearDayProgress:o}},Ea=(t,e,r,n,i)=>{if(!i)return{dateState:{...t,minutes:(t.minutes+e)%1440},yearDayProgress:0};const s=vs(t,r),a=Math.ceil(s.sunriseMinutes),o=Math.floor(s.sunsetMinutes),l=(n&&(t.minutes<a||t.minutes>o)?a:t.minutes)+e;return{dateState:{...t,minutes:l>o?a+(n?(l-a)%Math.max(1,o-a):0):l},yearDayProgress:0}},Nu=(t,e,r,n,i,s={})=>{const a=e??r;if(!(t!=null&&t.enabled)||!t.isAnimating)return{dateState:a,yearDayProgress:i};const o=s.elapsedMs!==void 0,c=(t.animationMode??it.DAY)===it.YEAR,l=t.animationDaylightOnly!==!1,u=t.animationCycleSeconds;if(o&&u!==void 0&&u>0){const f=Math.max(0,s.elapsedMs??0)/(u*1e3);if(c)return xa(a,f*Sn(a.year),n,i,!0);const g=vs(a,n),h=l?Math.max(1,g.sunsetMinutes-g.sunriseMinutes):1440;return Ea(a,f*h,n,!0,l)}const d=(t.animationSpeed??4)*(o?Math.max(0,s.elapsedMs??0)*60/1e3:1);return c?xa(a,d/(o?4:2),n,i,o):Ea(a,d,n,o,l)},rn=3,Pu=.5,lt=64,ba=.01,Ra=(t,e,r)=>Math.min(r**2,Math.max(lt**2,Math.floor(t!==void 0&&Number.isFinite(t)&&t>0?t:e))),Aa=(t,e)=>{const{mapSize:r,maxMapSize:n,elevationSine:i,sunDiscGuardMeters:s,groundTexelFit:a}=e,o=t.right-t.left+2*s,c=t.top-t.bottom+2*s,l=Math.max(ba,Math.abs(i)),d=2*(a?rn+Pu:rn);let f=r,g=r,h=!1,S=!1;const v=e.groundTexelTargetMeters;if(v!==void 0&&(!Number.isFinite(v)||v<=0))throw new RangeError("Shadow ground texel target must be positive and finite");if(v!==void 0){const q=H=>Math.max(lt,2**Math.ceil(Math.log2(H))),V=q(o/v+d),P=q(c/(v*l)+d);f=Math.min(n,V),g=Math.min(n,P),h=f<V||g<P}else if(a){const q=o*l/c,V=e.mapTexelBudget??r*r,P=d*(q+1),H=V-d*d,j=2*H/(P+Math.sqrt(P**2+4*q*H)),Y=q*j+d,J=j+d;h=Y>n||J>n;const he=Math.max(o,c)/(r-d),pe=Math.min(r,Math.max(lt,Math.ceil((o/he+d)/lt)*lt)),le=Math.min(r,Math.max(lt,Math.ceil((c/he+d)/lt)*lt));S=Y<pe||J<le;const Ye=Math.min(Math.max(Y,pe,V/n),n,V/le),F=X=>Math.floor(X/lt+1e-9)*lt;f=Math.max(pe,F(Ye)),g=Math.max(le,F(Math.min(n,V/f)))}const p=e.mapDimensions;p&&(S||(S=f!==p.width||g!==p.height),f=p.width,g=p.height);const x=o/Math.max(1,f-d),C=c/Math.max(1,g-d),I=Math.max(x,C,Number.EPSILON),R=a?x:I,D=a?C:I,A=Math.round((t.left+t.right)/2/R)*R,U=Math.round((t.bottom+t.top)/2/D)*D,E=R*f,L=D*g;return{left:A-E/2,right:A+E/2,bottom:U-L/2,top:U+L/2,mapWidth:f,mapHeight:g,metersPerTexelX:R,metersPerTexelY:D,guardMetersX:R*rn,guardMetersY:D*rn,groundTexelWidthMeters:R,groundTexelHeightMeters:Math.abs(i)>Number.EPSILON?D/Math.abs(i):1/0,groundTexelFitLimited:a&&(h||S||Math.abs(i)<ba)}},Ou=(t,e,r)=>{if(r<=0)return{planarMeters:0,depthMeters:0};const n=Math.sqrt(Math.max(0,1-e**2)),i=n>Math.sin(r)?Math.asin(Math.sin(r)/n):Math.PI;return{planarMeters:2*t*Math.sin(Math.min(Math.PI,i+r)/2),depthMeters:2*t*Math.sin(r/2)}},Lr=ml(.53/2),Lu=Math.PI*(3-Math.sqrt(5)),Fu=(t,e)=>{const r=Math.max(1,Math.floor(e)),n=(Math.floor(t)%r+r)%r,i=Lr*Math.sqrt((n+.5)/r),s=n*Lu;return{angularRadius:i,tangentA:Math.cos(s)*i,tangentB:Math.sin(s)*i}},Bu=t=>{const e=Math.floor(t/2)+1,r=t%2===0?1:-1;return[r*(e*.7548776662466927%1-.5),r*(e*.5698402909980532%1-.5)]};var Hn={},Un={};Object.defineProperty(Un,"__esModule",{value:!0});Un.default=void 0;var Hu={items_per_page:"/ Seite",jump_to:"Gehe zu",jump_to_confirm:"bestätigen",page:"Seite",prev_page:"Vorherige Seite",next_page:"Nächste Seite",prev_5:"5 Seiten zurück",next_5:"5 Seiten vor",prev_3:"3 Seiten zurück",next_3:"3 Seiten vor",page_size:"Page Size"};Un.default=Hu;var Gn={},Gr={},kn={},Jo={exports:{}};(function(t){var e=fl;function r(i,s){var a=Object.keys(i);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(i);s&&(o=o.filter(function(c){return Object.getOwnPropertyDescriptor(i,c).enumerable})),a.push.apply(a,o)}return a}function n(i){for(var s=1;s<arguments.length;s++){var a=arguments[s]!=null?arguments[s]:{};s%2?r(Object(a),!0).forEach(function(o){e(i,o,a[o])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(a)):r(Object(a)).forEach(function(o){Object.defineProperty(i,o,Object.getOwnPropertyDescriptor(a,o))})}return i}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})(Jo);var Uu=Jo.exports,zn={};Object.defineProperty(zn,"__esModule",{value:!0});zn.commonLocale=void 0;zn.commonLocale={yearFormat:"YYYY",dayFormat:"D",cellMeridiemFormat:"A",monthBeforeYear:!0};var Gu=Fn.default;Object.defineProperty(kn,"__esModule",{value:!0});kn.default=void 0;var Ma=Gu(Uu),ku=zn,zu=(0,Ma.default)((0,Ma.default)({},ku.commonLocale),{},{locale:"de_DE",today:"Heute",now:"Jetzt",backToToday:"Zurück zu Heute",ok:"OK",clear:"Zurücksetzen",month:"Monat",year:"Jahr",timeSelect:"Zeit wählen",dateSelect:"Datum wählen",monthSelect:"Wähle einen Monat",yearSelect:"Wähle ein Jahr",decadeSelect:"Wähle ein Jahrzehnt",dateFormat:"D.M.YYYY",dateTimeFormat:"D.M.YYYY HH:mm:ss",previousMonth:"Vorheriger Monat (PageUp)",nextMonth:"Nächster Monat (PageDown)",previousYear:"Vorheriges Jahr (Ctrl + left)",nextYear:"Nächstes Jahr (Ctrl + right)",previousDecade:"Vorheriges Jahrzehnt",nextDecade:"Nächstes Jahrzehnt",previousCentury:"Vorheriges Jahrhundert",nextCentury:"Nächstes Jahrhundert"});kn.default=zu;var kr={};Object.defineProperty(kr,"__esModule",{value:!0});kr.default=void 0;const Wu={placeholder:"Zeit auswählen",rangePlaceholder:["Startzeit","Endzeit"]};kr.default=Wu;var ec=Fn.default;Object.defineProperty(Gr,"__esModule",{value:!0});Gr.default=void 0;var Vu=ec(kn),ju=ec(kr);const Yu={lang:Object.assign({placeholder:"Datum auswählen",rangePlaceholder:["Startdatum","Enddatum"],shortWeekDays:["So","Mo","Di","Mi","Do","Fr","Sa"],shortMonths:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"]},Vu.default),timePickerLocale:Object.assign({},ju.default)};Gr.default=Yu;var $u=Fn.default;Object.defineProperty(Gn,"__esModule",{value:!0});Gn.default=void 0;var Ku=$u(Gr);Gn.default=Ku.default;var Wn=Fn.default;Object.defineProperty(Hn,"__esModule",{value:!0});Hn.default=void 0;var qu=Wn(Un),Xu=Wn(Gn),Zu=Wn(Gr),Qu=Wn(kr);const We="${label} ist nicht gültig. ${type} erwartet",Ju={locale:"de",Pagination:qu.default,DatePicker:Zu.default,TimePicker:Qu.default,Calendar:Xu.default,global:{placeholder:"Bitte auswählen"},Table:{filterTitle:"Filter-Menü",filterConfirm:"OK",filterReset:"Zurücksetzen",filterEmptyText:"Keine Filter",filterSearchPlaceholder:"Suche in Filtern",filterCheckall:"Alle auswählen",selectAll:"Selektiere Alle",selectInvert:"Selektion Invertieren",selectionAll:"Wählen Sie alle Daten aus",sortTitle:"Sortieren",emptyText:"Keine Daten",expand:"Zeile erweitern",collapse:"Zeile reduzieren",triggerDesc:"Klicken zur absteigenden Sortierung",triggerAsc:"Klicken zur aufsteigenden Sortierung",cancelSort:"Klicken zum Abbrechen der Sortierung"},Tour:{Next:"Weiter",Previous:"Zurück",Finish:"Fertig"},Modal:{okText:"OK",cancelText:"Abbrechen",justOkText:"OK"},Popconfirm:{okText:"OK",cancelText:"Abbrechen"},Transfer:{titles:["",""],searchPlaceholder:"Suchen",itemUnit:"Eintrag",itemsUnit:"Einträge",remove:"Entfernen",selectCurrent:"Alle auf aktueller Seite auswählen",removeCurrent:"Auswahl auf aktueller Seite aufheben",selectAll:"Alle auswählen",removeAll:"Auswahl aufheben",selectInvert:"Auswahl umkehren"},Upload:{uploading:"Hochladen...",removeFile:"Datei entfernen",uploadError:"Fehler beim Hochladen",previewFile:"Dateivorschau",downloadFile:"Download-Datei"},Empty:{description:"Keine Daten"},Text:{edit:"Bearbeiten",copy:"Kopieren",copied:"Kopiert",expand:"Erweitern"},Form:{defaultValidateMessages:{default:"Feld-Validierungsfehler: ${label}",required:"Bitte geben Sie ${label} an",enum:"${label} muss eines der folgenden sein [${enum}]",whitespace:"${label} darf kein Leerzeichen sein",date:{format:"${label} ist ein ungültiges Datumsformat",parse:"${label} kann nicht in ein Datum umgewandelt werden",invalid:"${label} ist ein ungültiges Datum"},types:{string:We,method:We,array:We,object:We,number:We,date:We,boolean:We,integer:We,float:We,regexp:We,email:We,url:We,hex:We},string:{len:"${label} muss genau ${len} Zeichen lang sein",min:"${label} muss mindestens ${min} Zeichen lang sein",max:"${label} darf höchstens ${max} Zeichen lang sein",range:"${label} muss zwischen ${min} und ${max} Zeichen lang sein"},number:{len:"${label} muss gleich ${len} sein",min:"${label} muss mindestens ${min} sein",max:"${label} darf maximal ${max} sein",range:"${label} muss zwischen ${min} und ${max} liegen"},array:{len:"Es müssen ${len} ${label} sein",min:"Es müssen mindestens ${min} ${label} sein",max:"Es dürfen maximal ${max} ${label} sein",range:"Die Anzahl an ${label} muss zwischen ${min} und ${max} liegen"},pattern:{mismatch:"${label} entspricht nicht dem ${pattern} Muster"}}},Image:{preview:"Vorschau"},QRCode:{expired:"QR-Code abgelaufen",refresh:"Aktualisieren"}};Hn.default=Ju;var ed=Hn;const td=pu(ed),Vn=(t,e,r)=>Ln(e,r)??t,rd=(t,e,r,n)=>Vn(t,{...t,year:e,dayOfYear:r},n),nd=(t,e,r=new Date)=>{const n=Fo(r,t.timeZone);return Vn(t,{...n,minutes:t.minutes},e)},id=(t,e,r=new Date)=>{const n=Fo(r,t.timeZone);return Ln(n,e)??t},Qi=new WeakMap,tc=t=>{let e=Qi.get(t);return e||(e={owners:new Set,listeners:new Set},Qi.set(t,e)),e},sd=t=>{const e=z.useMemo(()=>Symbol("shadow-time-control"),[t]),r=z.useCallback(n=>{if(!t)return;const i=tc(t),s=i.owners.size>0;n?i.owners.add(e):i.owners.delete(e),s!==i.owners.size>0&&i.listeners.forEach(a=>a())},[t,e]);return z.useEffect(()=>()=>r(!1),[r]),r},ad=t=>{const e=z.useCallback(n=>{if(!t)return()=>{};const{listeners:i}=tc(t);return i.add(n),()=>{i.delete(n)}},[t]),r=z.useCallback(()=>{var n;return t!==null&&(((n=Qi.get(t))==null?void 0:n.owners.size)??0)>0},[t]);return z.useSyncExternalStore(e,r,()=>!1)},od=(t,e)=>({latitude:(t==null?void 0:t.latitude)??e.latitude,longitude:(t==null?void 0:t.longitude)??e.longitude}),cd=(t,e)=>t.latitude===e.latitude&&t.longitude===e.longitude,Ca=(t,e,r)=>{const n=t==null?void 0:t.getCenter();return od(n?{latitude:n.lat,longitude:n.lng}:null,{latitude:e,longitude:r})},rc=(t,e,r)=>{const[n,i]=z.useState(()=>Ca(t,e,r));return z.useEffect(()=>{const s=()=>{const a=Ca(t,e,r);i(o=>cd(o,a)?o:a)};if(s(),!!t)return t.on(we.MOVE_END,s),()=>{t.off(we.MOVE_END,s)}},[e,r,t]),n},wr="flex h-9 min-w-0 items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-1 text-center text-sm text-neutral-800 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40",nc="h-8 whitespace-nowrap border-r border-neutral-300 px-3 text-sm text-neutral-700 transition-colors last:border-r-0 hover:text-amber-700",Fg=[{label:"120 FPS",value:Jt.FPS_120},{label:"60 FPS",value:Jt.FPS_60},{label:"30 FPS",value:Jt.FPS_30},{label:"Ultra",value:Jt.ULTRA}],Bg=[{label:"0,25 px",value:.25},{label:"0,5 px",value:.5},{label:"1 px",value:1},{label:"2 px",value:2},{label:"4 px",value:4}],Hg=[{value:er.HDR_16,label:"HDR · 16 Bit (Experiment)"},{value:er.HDR_16_32,label:"HDR · 16/32 Bit (Standard)"},{value:er.HDR_32,label:"HDR · 32 Bit (ohne MSAA)"},{value:er.SDR_8,label:"SDR · 8 Bit (Experiment)"}],ld=t=>`${String(t).padStart(2,"0")}:00`,ud=(t,e,r)=>({"--shadow-range-progress":`${r>e?Math.max(0,Math.min(100,(t-e)/(r-e)*100)):0}%`});var dd={exports:{}};(function(t,e){(function(r,n){t.exports=n(Au)})(gu,function(r){function n(c){return c&&typeof c=="object"&&"default"in c?c:{default:c}}var i=n(r),s={s:"ein paar Sekunden",m:["eine Minute","einer Minute"],mm:"%d Minuten",h:["eine Stunde","einer Stunde"],hh:"%d Stunden",d:["ein Tag","einem Tag"],dd:["%d Tage","%d Tagen"],M:["ein Monat","einem Monat"],MM:["%d Monate","%d Monaten"],y:["ein Jahr","einem Jahr"],yy:["%d Jahre","%d Jahren"]};function a(c,l,u){var d=s[u];return Array.isArray(d)&&(d=d[l?0:1]),d.replace("%d",c)}var o={name:"de",weekdays:"Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),weekdaysShort:"So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),weekdaysMin:"So_Mo_Di_Mi_Do_Fr_Sa".split("_"),months:"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),monthsShort:"Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"),ordinal:function(c){return c+"."},weekStart:1,yearStart:4,formats:{LTS:"HH:mm:ss",LT:"HH:mm",L:"DD.MM.YYYY",LL:"D. MMMM YYYY",LLL:"D. MMMM YYYY HH:mm",LLLL:"dddd, D. MMMM YYYY HH:mm"},relativeTime:{future:"in %s",past:"vor %s",s:a,m:a,mm:a,h:a,hh:a,d:a,dd:a,M:a,MM:a,y:a,yy:a}};return i.default.locale(o,null,!0),o})})(dd);const ic=[{minimumElevationDegrees:Sl,color:"#d97706",label:"Tag"},{minimumElevationDegrees:-6,color:"#a8a29e",label:"Bürgerliche Dämmerung"},{minimumElevationDegrees:-12,color:"#64748b",label:"Nautische Dämmerung"},{minimumElevationDegrees:-18,color:"#334155",label:"Astronomische Dämmerung"}],Ia="#0f172a",Da=`${ic.map(({label:t})=>t).join(" · ")} · Nacht`,hd=({config:t,libreMap:e,state:r,setState:n,dateState:i,setDateState:s,onTimeInteractionChange:a,showYearSlider:o=!1,compact:c=!1})=>{var X;const{latitude:l=yn.latitude,longitude:u=yn.longitude}=t??{},d=sd(e),f=N=>{d(N),a==null||a(N)},g=rc(e,l,u),[h,S]=z.useState(!1),v=i,p=v==null?void 0:v.year,x=v==null?void 0:v.timeZone,C=v==null?void 0:v.minutes,I=z.useMemo(()=>new Intl.DateTimeFormat("de-DE",{timeZone:x,timeZoneName:"short"}),[x]),{latitude:R,longitude:D}=g,A=z.useMemo(()=>o&&!c&&p&&x?ic.map(N=>({...N,windows:pl({year:p,timeZone:x},{latitude:R,longitude:D},{minimumElevationDegrees:N.minimumElevationDegrees})})):[],[o,c,p,x,R,D]),U=z.useMemo(()=>{var Me,ae;const N=[];let G="";const de=((Me=A[0])==null?void 0:Me.windows.length)??0;for(let Ce=0;Ce<de;Ce+=1){const ge=((ae=A.find(({windows:ze})=>{const ne=ze[Ce];return ne.polarDay||!ne.polarNight&&C!==void 0&&C>=ne.sunriseMinutes&&C<=ne.sunsetMinutes}))==null?void 0:ae.color)??Ia;if(ge===G)continue;const k=Ce===0?0:(Ce-.5)/(de-1)*100;G&&N.push(`${G} ${k}%`),N.push(`${ge} ${k}%`),G=ge}return N.length?`linear-gradient(to right, ${N.join(", ")}, ${G} 100%)`:void 0},[A,C]),E=z.useMemo(()=>{var N;return v?((N=A[0])==null?void 0:N.windows[v.dayOfYear-1])??vs(v,g):null},[g,v,A]),L=z.useMemo(()=>v?Mu(new Date(Date.UTC(v.year,0,v.dayOfYear))).locale("de"):null,[v]);if(!r||!v||!E||!L)return null;const q=o&&!c?(X=I.formatToParts(gl(v)).find(({type:N})=>N==="timeZoneName"))==null?void 0:X.value:void 0,V=r.animationDaylightOnly===!1?0:Math.ceil(E.sunriseMinutes),P=r.animationDaylightOnly===!1?1439:Math.floor(E.sunsetMinutes),H=Ft(Math.ceil(E.sunriseMinutes)),j=Ft(Math.floor(E.sunsetMinutes)),Y=Ft(E.solarNoonMinutes),J=E.polarDay?1440:E.polarNight?0:Math.round(Math.max(0,E.sunsetMinutes-E.sunriseMinutes)),he=`${Math.floor(J/60)} h ${String(J%60).padStart(2,"0")} min`,pe=[...A.flatMap(({windows:N,color:G})=>{const de=N[v.dayOfYear-1];if(de.polarNight)return[];const Me=de.polarDay?0:de.sunriseMinutes/1440*100,ae=de.polarDay?100:de.sunsetMinutes/1440*100;return`linear-gradient(to right, transparent 0 ${Me}%, ${G} ${Me}% ${ae}%, transparent ${ae}% 100%)`}),Ia].join(", "),le=N=>{s(o?N:Vn(v,N,g))},Ye={onPointerDown:N=>{N.currentTarget.setPointerCapture(N.pointerId),f(!0)},onPointerUp:()=>f(!1),onPointerCancel:()=>f(!1),onLostPointerCapture:()=>f(!1),onKeyDown:N=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(N.key)&&f(!0)},onKeyUp:()=>f(!1),onBlur:()=>f(!1)},F=N=>{const G=!!(r.isAnimating&&(r.animationMode??it.DAY)===N),de=N===it.YEAR,Me=o?de?"Jahreslauf":"Tageslauf":"Animation";return M.jsx("button",{type:"button",className:`${de&&o?"shadow-simulation-header-year-play":"shadow-simulation-header-play"} flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100`,"aria-label":`${Me} ${G?"pausieren":"starten"}`,"aria-pressed":G,onClick:()=>n({...r,enabled:o?!0:r.enabled,animationMode:N,isAnimating:!G}),children:M.jsx(_t,{icon:G?wu:_u})})};return M.jsx("div",{className:`shadow-simulation-header-controls text-sm text-neutral-700${o?" shadow-simulation-dual-time":""}${c?" shadow-simulation-dual-time--compact":""}`,"data-test-id":"shadow-simulation-header-controls",children:M.jsxs("div",{className:"shadow-simulation-header-layout",children:[M.jsxs("div",{className:"shadow-simulation-header-date grid grid-cols-[28px_minmax(0,118px)_28px] items-center",children:[M.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Vorheriger Tag",hidden:o,onClick:()=>le({...v,...Xi(v,-1)}),children:M.jsx(_t,{icon:vu})}),M.jsxs("div",{className:"relative min-w-0 justify-self-center",children:[M.jsxs("button",{type:"button",className:"flex h-9 max-w-full items-center gap-1.5 whitespace-nowrap rounded-md px-1 tabular-nums hover:bg-neutral-100","aria-label":"Datum auswählen",title:gi(v),"aria-expanded":h,onClick:()=>S(!0),children:[M.jsx(_t,{icon:Su,className:"shrink-0 text-neutral-500"}),M.jsx("span",{className:"truncate",children:gi(v,o&&!c)})]}),o&&!c&&M.jsxs("span",{className:"shadow-simulation-day-length",title:"Zeit zwischen Sonnenaufgang und Sonnenuntergang",children:["Tageslänge ",he]}),M.jsx(Cu,{open:h,value:L,locale:td.DatePicker,format:"D. MMMM YYYY",allowClear:!1,inputReadOnly:!0,getPopupContainer:N=>N.parentElement??N,onOpenChange:S,onChange:N=>{N&&(le({...v,year:N.year(),dayOfYear:Bo(N.year(),N.month(),N.date())}),S(!1))},className:"pointer-events-none absolute left-0 top-full h-0 w-0 overflow-hidden p-0 opacity-0","aria-label":"Datum auswählen"})]}),M.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Nächster Tag",hidden:o,onClick:()=>le({...v,...Xi(v,1)}),children:M.jsx(_t,{icon:yu})})]}),o&&F(it.YEAR),o&&!c&&M.jsxs("div",{className:"shadow-simulation-header-year-range shadow-simulation-slider",title:Da,style:{"--shadow-range-background":U},children:[M.jsx("input",{...Ye,type:"range",min:1,max:Sn(v.year),step:1,value:v.dayOfYear,onChange:N=>le({...v,dayOfYear:Number(N.currentTarget.value)}),className:"shadow-simulation-range cursor-pointer","aria-label":"Tag des Jahres","aria-valuetext":gi(v),"data-test-id":"shadow-simulation-ribbon-year"}),M.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:vl(v.year).map(({dayOfYear:N,label:G},de)=>M.jsx("span",{style:{left:`${(N-1)/(Sn(v.year)-1)*100}%`},title:G,children:de%3===0?G.slice(0,3):null},N))})]}),M.jsx("span",{className:"shadow-simulation-header-divider h-7 w-px bg-neutral-200","aria-hidden":"true",hidden:o}),M.jsxs("label",{className:"shadow-simulation-header-time m-0 flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md px-1 hover:bg-neutral-100",children:[M.jsx(_t,{icon:Tu,className:"shrink-0 text-neutral-500"}),M.jsx("input",{type:"time",value:Ft(o?Math.floor(v.minutes):v.minutes),min:Ft(o?0:V),max:Ft(o?1439:P),step:60,onClick:N=>{try{N.currentTarget.showPicker()}catch{return}},onChange:N=>{const[G,de]=N.currentTarget.value.split(":").map(Number);!Number.isFinite(G)||!Number.isFinite(de)||le({...v,minutes:G*60+de})},className:"shadow-simulation-time-input w-[46px] cursor-pointer bg-transparent p-0 text-sm font-medium leading-none tabular-nums text-neutral-800 outline-none","aria-label":"Uhrzeit auswählen","data-test-id":"shadow-simulation-time-input"}),q&&M.jsx("span",{className:"shadow-simulation-time-zone",title:v.timeZone,children:q})]}),(!o||!c)&&M.jsxs("div",{className:"shadow-simulation-header-range shadow-simulation-slider",title:o?Da:void 0,style:o?{"--shadow-range-background":pe}:void 0,children:[M.jsx("input",{...Ye,type:"range",min:o?0:V,max:o?1440:P,step:1,value:v.minutes,disabled:o&&E.polarNight,onChange:N=>{const G={...v,minutes:Number(N.currentTarget.value)},de=o?Ln(G,g):G;de&&le(de)},className:"shadow-simulation-range cursor-pointer",style:o?void 0:ud(v.minutes,V,P),"aria-label":"Uhrzeit","aria-valuetext":o?`${Ft(Math.floor(v.minutes))}; Sonnenaufgang ${H}, Sonnenhöchststand ${Y}, Sonnenuntergang ${j}`:void 0,"data-test-id":"shadow-simulation-ribbon-time"}),o&&M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"shadow-simulation-sun-markers","aria-hidden":"true",children:[{minutes:E.sunriseMinutes,label:"Sonnenaufgang",time:H,direction:1},{minutes:E.solarNoonMinutes,label:"Sonnenhöchststand",time:Y,direction:0},{minutes:E.sunsetMinutes,label:"Sonnenuntergang",time:j,direction:-1}].filter(({direction:N})=>N===0||!E.polarDay&&!E.polarNight).map(N=>M.jsxs("span",{style:{left:`${N.minutes/1440*100}%`},title:`${N.label} ${N.time}`,children:[N.direction===0?M.jsx(_t,{icon:Qo}):M.jsxs("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[M.jsx("path",{d:"M1 12h14M4 12a4 4 0 0 1 8 0M1 8l1.5 1M15 8l-1.5 1M3 4l1 1M13 4l-1 1M8 1v5"}),M.jsx("path",{d:N.direction===1?"m6 3 2-2 2 2":"m6 4 2 2 2-2"})]}),M.jsx("span",{className:"shadow-simulation-sun-time",children:N.time})]},N.label))}),M.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Array.from({length:25},(N,G)=>M.jsx("span",{style:{left:`${G/24*100}%`},children:G%6===0?String(G).padStart(2,"0"):null},G))})]})]}),F(o?it.DAY:r.animationMode??it.DAY)]})})},md=({value:t,onChange:e})=>M.jsx("div",{role:"group","aria-label":"Animationsgeschwindigkeit",className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[1,4,12].map(r=>M.jsxs("button",{type:"button",className:`${nc} px-3 ${t===r?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":t===r,onClick:()=>e(r),children:[r,"×"]},r))}),fd=1e3/30,pd=250,gd=({dateState:t,setDateState:e,location:r,shadowState:n,onFrame:i,realtime:s=!1})=>{const a=z.useRef(null),o=z.useRef(null),c=z.useRef(t),l=z.useRef(t),u=z.useRef(e),d=z.useRef(i);l.current=t,u.current=e,d.current=i;const{animationMode:f,animationSpeed:g,animationCycleSeconds:h,animationDaylightOnly:S,enabled:v,isAnimating:p}=n,x=v&&(p??!1);return z.useEffect(()=>{const C=t!==c.current;if(c.current=t,!!C){if(t===o.current){x||(a.current=null);return}a.current=null}},[x,t]),z.useEffect(()=>{if(!x)return;const C={animationMode:f,animationSpeed:g,animationCycleSeconds:h,animationDaylightOnly:S,enabled:v,isAnimating:p};let I=0,R=performance.now(),D=R;const A=V=>{o.current=V,u.current(V)},U=V=>{const P=a.current??l.current,H=Nu(C,P,P,r,I,s?{elapsedMs:V-D}:void 0);D=V,I=H.yearDayProgress,a.current=H.dateState,d.current(H.dateState),V-R>=pd&&(R=V,A(H.dateState))};let E=0;const L=V=>{U(V),E=requestAnimationFrame(L)},q=s?void 0:window.setInterval(()=>U(performance.now()),fd);return s&&(E=requestAnimationFrame(L)),()=>{q!==void 0&&window.clearInterval(q),s&&cancelAnimationFrame(E);const V=a.current;V&&V!==o.current&&A(V)}},[x,f,g,h,S,v,p,r,s]),a},Na=new WeakMap,Pa=(t,e,r,n,i="shadow-and-color")=>{const s=()=>r.render(t,n);if(e===void 0)return s(),!0;const a=t.getObjectById(e);if(!a)return!1;let o=Na.get(a);if(!o){const l=new Set;a.traverse(u=>l.add(u)),Na.set(a,l),o=l}if(i==="color-only"){const l=new Set;for(let d=a.parent;d;d=d.parent)l.add(d);const u=[];t.traverse(d=>{d.isMesh&&d.visible&&!o.has(d)&&!l.has(d)&&(u.push(d),d.visible=!1)});try{return s(),!0}finally{for(const d of u)d.visible=!0}}const c=r.renderBufferDirect;r.renderBufferDirect=function(...l){const[u,,,,d]=l;u===n&&d.isMesh&&!o.has(d)||c.apply(this,l)};try{return s(),!0}finally{r.renderBufferDirect=c}},Oa=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],vd=({min:t,max:e})=>[new _(t.x,t.y,t.z),new _(e.x,t.y,t.z),new _(t.x,e.y,t.z),new _(e.x,e.y,t.z),new _(t.x,t.y,e.z),new _(e.x,t.y,e.z),new _(t.x,e.y,e.z),new _(e.x,e.y,e.z)],Sd=t=>[t.coordinateSystem===yl?0:-1,1].flatMap(r=>[-1,1].flatMap(n=>[-1,1].map(i=>new _(i,n,r).unproject(t)))),_i=(t,e,r)=>t.every(n=>n.distanceToPoint(e)>=-r),La=(t,e,r)=>e.x>=t.min.x-r&&e.x<=t.max.x+r&&e.y>=t.min.y-r&&e.y<=t.max.y+r&&e.z>=t.min.z-r&&e.z<=t.max.z+r,Ji=(t,e,r)=>{t.some(n=>n.distanceToSquared(e)<=r)||t.push(e)},Fa=(t,e,r,n,i,s)=>{const a=e.clone().sub(t);for(const o of r){const c=o.distanceToPoint(t),l=o.distanceToPoint(e),u=c-l;if(Math.abs(u)<=Number.EPSILON)continue;const d=c/u;if(d<0||d>1)continue;const f=t.clone().addScaledVector(a,d);n(f)&&Ji(i,f,s)}},sc=(t,e,r=1e-6)=>{if(e.isEmpty())return[];t.updateMatrixWorld(!0);const n=new Hr().setFromProjectionMatrix(new ee().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);if(!n.intersectsBox(e))return[];const i=r*r,s=vd(e),a=Sd(t),o=[];for(const l of s)_i(n.planes,l,r)&&Ji(o,l,i);for(const l of a)La(e,l,r)&&Ji(o,l,i);for(const[l,u]of Oa)Fa(s[l],s[u],n.planes,d=>_i(n.planes,d,r),o,i);const c=[new ht(new _(1,0,0),-e.min.x),new ht(new _(-1,0,0),e.max.x),new ht(new _(0,1,0),-e.min.y),new ht(new _(0,-1,0),e.max.y),new ht(new _(0,0,1),-e.min.z),new ht(new _(0,0,-1),e.max.z)];for(const[l,u]of Oa)Fa(a[l],a[u],c,d=>La(e,d,r)&&_i(n.planes,d,r),o,i);return o},ac=(t,e)=>{const r=zr(t).map(o=>new se(o.x,o.y,o.z,1).applyMatrix4(e));if(r.some(o=>o.w<=0))return new se(0,0,1,1);const n=Math.max(0,(Math.min(...r.map(o=>o.x/o.w))+1)/2),i=Math.max(0,(Math.min(...r.map(o=>o.y/o.w))+1)/2),s=Math.min(1,(Math.max(...r.map(o=>o.x/o.w))+1)/2),a=Math.min(1,(Math.max(...r.map(o=>o.y/o.w))+1)/2);return new se(n,i,Math.max(0,s-n),Math.max(0,a-i))},zr=t=>[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(r=>[t.min.z,t.max.z].map(n=>new _(e,r,n)))),oc=(t,e,r)=>{const n=e.elements,i=zr(t).map(o=>new se(o.x,o.y,o.z,1).applyMatrix4(e)),s=Math.min(...i.map(o=>o.w));if(s<=0)return 1/0;let a=0;for(const[o,c]of[[0,r.x],[1,r.y]])for(let l=0;l<3;l+=1){const u=Math.max(...i.map(d=>Math.abs(n[l*4+o]*d.w-(o===0?d.x:d.y)*n[l*4+3])));a+=(c*.5*u/(s*s))**2}return Math.sqrt(a)},yd=(t,e,r,n)=>{if(!(n>0&&Number.isFinite(n))||!(r.x>0&&r.y>0))throw new RangeError("Shadow page projection requires a positive pixel target and viewport");const i=new ee().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=new Set;for(const{id:o,bounds:c}of t){if(s.has(o)||c.isEmpty()||![...c.min.toArray(),...c.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver cells require unique IDs and finite, nonempty bounds");s.add(o)}const a=new Hr().setFromProjectionMatrix(i);return t.filter(({bounds:o})=>a.intersectsBox(o)).map(o=>({...o,screenBounds:ac(o.bounds,i),groundTexelTargetMeters:Math.max(1e-9,n/oc(o.bounds,i,r))}))},Td=(t,e,r,n,i)=>t.clone().union(t.clone().translate(e.clone().normalize().multiplyScalar(r))).expandByScalar(2*r*Math.sin(n/2)+i),wd=(t,e)=>t.flatMap(({bounds:r})=>sc(e,r).length>0?zr(r):[]),nn={WEST:"west",EAST:"east",SOUTH:"south",NORTH:"north"},_r=({bounds:t})=>(t.max.x-t.min.x)*(t.max.z-t.min.z),_d=(t,e)=>t.min.z===e.min.z&&t.max.z===e.max.z&&(t.max.x===e.min.x||e.max.x===t.min.x)||t.min.x===e.min.x&&t.max.x===e.max.x&&(t.max.z===e.min.z||e.max.z===t.min.z),xd=t=>{const e=new Map(t.map(n=>[n.id,n]));let r=!0;for(;r;){r=!1;for(const n of e.values()){if(Math.min(n.bounds.max.x-n.bounds.min.x,n.bounds.max.z-n.bounds.min.z)>=n.fragmentMergeWidthMeters)continue;const s=_r(n),a=[...e.values()].filter(o=>o!==n&&(_r(o)>s||_r(o)===s&&o.id<n.id)&&_d(n.bounds,o.bounds)).sort((o,c)=>_r(c)-_r(o)||(o.id<c.id?-1:o.id>c.id?1:0))[0];if(a){e.set(a.id,{...a,bounds:a.bounds.clone().union(n.bounds)}),e.delete(n.id),r=!0;break}}}return[...e.values()].map(({id:n,bounds:i})=>({id:n,bounds:i}))},xi=t=>({west:t.min.x,east:t.max.x,south:t.min.z,north:t.max.z}),cc=(t,e)=>t.west<e.east&&t.east>e.west&&t.south<e.north&&t.north>e.south,Ed=(t,e,r)=>{if(!cc(t,e))return[t];const n=Math.max(t.west,e.west),i=Math.min(t.east,e.east),s=Math.max(t.south,e.south),a=Math.min(t.north,e.north);return[{...t,east:n,side:nn.WEST},{...t,west:i,side:nn.EAST},{west:n,east:i,south:t.south,north:s,side:nn.SOUTH},{west:n,east:i,south:a,north:t.north,side:nn.NORTH}].filter(o=>o.west<o.east&&o.south<o.north).map(({side:o,...c})=>({...c,splitPath:[...t.splitPath,r,o]}))},bd=t=>{const e=new Set;for(const{id:i,bounds:s}of t){if(e.has(i)||s.isEmpty()||![...s.min.toArray(),...s.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver tiles require unique IDs and finite bounds");e.add(i)}const r=[...t].sort((i,s)=>i.id<s.id?-1:i.id>s.id?1:0);if(r.every(({receiverObjectId:i})=>i!==void 0))return r;const n=r.flatMap(({id:i,bounds:s},a)=>{const o=xi(s);return o.west===o.east||o.south===o.north?[]:r.slice(0,a).reduce((l,u)=>l.flatMap(d=>Ed(d,xi(u.bounds),u.id)),[{...o,splitPath:[]}]).map(l=>{const u=r.reduce((d,f)=>cc(l,xi(f.bounds))?[Math.min(d[0],f.bounds.min.y),Math.max(d[1],f.bounds.max.y)]:d,[s.min.y,s.max.y]);return{fragmentMergeWidthMeters:l.splitPath.length===0?0:Math.max(.1,.01*Math.min(o.east-o.west,o.north-o.south)),id:l.splitPath.length===0?i:JSON.stringify([i,...l.splitPath]),bounds:new Le(new _(l.west,u[0],l.south),new _(l.east,u[1],l.north))}})});return xd(n)},Rd=(t,e=16)=>{if(!Number.isInteger(e)||e<=0||t.length===0)return[];const n=t.reduce((c,l)=>c.union(l.bounds),new Le).getCenter(new _),i=new Set(t.map(({id:c})=>c)),s=new Map;for(const c of t){const l=c.bounds.max.x-c.bounds.min.x;if(!(l>0&&Number.isFinite(l)))continue;const u=Math.round(c.bounds.min.x/l),d=Math.round(c.bounds.min.z/l);for(let f=-1;f<=1;f+=1)for(let g=-1;g<=1;g+=1){const h=`${l}:${u+f}:${d+g}`;i.has(h)||s.has(h)||s.set(h,{id:h,bounds:c.bounds.clone().translate(new _(f*l,0,g*l))})}}const a=Array.from({length:8},()=>[]);for(const c of s.values()){const l=c.bounds.getCenter(new _).sub(n),u=(Math.round(Math.atan2(l.z,l.x)/(Math.PI/4))+8)%8;a[u].push(c)}for(const c of a)c.sort((l,u)=>l.bounds.distanceToPoint(n)-u.bounds.distanceToPoint(n)||l.id.localeCompare(u.id));const o=[];for(let c=0;o.length<e;c+=1){const l=a.flatMap(u=>u[c]?[u[c]]:[]);if(l.length===0)break;o.push(...l.slice(0,e-o.length))}return o},Ad=(t,e)=>{const r=t.getCenter(new _);let n=null,i=1/0;for(const s of e){const a=s.receiverBounds.distanceToPoint(r);a<i&&Number.isInteger(s.terrainLevel)&&(i=a,n=s.terrainLevel)}return n};/**
 * postprocessing v6.39.5 build Wed Sep 09 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var Md=(()=>{const t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),r=new ko;return r.setAttribute("position",new ha(t,3)),r.setAttribute("uv",new ha(e,2)),r})(),Cd=class es{static get fullscreenGeometry(){return Md}constructor(e="Pass",r=new Nr,n=new Ss){this.name=e,this.renderer=null,this.scene=r,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const r=this.fullscreenMaterial;r!==null&&(r.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let r=this.screen;r!==null?r.material=e:(r=new Br(es.fullscreenGeometry,e),r.frustumCulled=!1,this.scene===null&&(this.scene=new Nr),this.scene.add(r),this.screen=r)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,r=Uo){}render(e,r,n,i,s){throw new Error("Render method not implemented!")}setSize(e,r){}initialize(e,r,n){}dispose(){for(const e of Object.keys(this)){const r=this[e];(r instanceof Xe||r instanceof Bn||r instanceof Go||r instanceof es)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},lc={NONE:0,DEPTH:1,CONVOLUTION:2},re={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Id="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Dd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Nd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Pd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Od="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ld="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Fd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Bd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ud="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$d="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",Jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ih="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",ah="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ch=new Map([[re.ADD,Id],[re.ALPHA,Dd],[re.AVERAGE,Nd],[re.COLOR,Pd],[re.COLOR_BURN,Od],[re.COLOR_DODGE,Ld],[re.DARKEN,Fd],[re.DIFFERENCE,Bd],[re.DIVIDE,Hd],[re.DST,null],[re.EXCLUSION,Ud],[re.HARD_LIGHT,Gd],[re.HARD_MIX,kd],[re.HUE,zd],[re.INVERT,Wd],[re.INVERT_RGB,Vd],[re.LIGHTEN,jd],[re.LINEAR_BURN,Yd],[re.LINEAR_DODGE,$d],[re.LINEAR_LIGHT,Kd],[re.LUMINOSITY,qd],[re.MULTIPLY,Xd],[re.NEGATION,Zd],[re.NORMAL,Qd],[re.OVERLAY,Jd],[re.PIN_LIGHT,eh],[re.REFLECT,th],[re.SATURATION,rh],[re.SCREEN,nh],[re.SOFT_LIGHT,ih],[re.SRC,sh],[re.SUBTRACT,ah],[re.VIVID_LIGHT,oh]]),lh=class extends Ho{constructor(t,e=1){super(),this._blendFunction=t,this.opacity=new O(e)}getOpacity(){return this.opacity.value}setOpacity(t){this.opacity.value=t}get blendFunction(){return this._blendFunction}set blendFunction(t){this._blendFunction=t,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(t){this.blendFunction=t}getShaderCode(){return ch.get(this.blendFunction)}},uh=class extends Ho{constructor(t,e,{attributes:r=lc.NONE,blendFunction:n=re.NORMAL,defines:i=new Map,uniforms:s=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=t,this.renderer=null,this.attributes=r,this.fragmentShader=e,this.vertexShader=o,this.defines=i,this.uniforms=s,this.extensions=a,this.blendMode=new lh(n),this.blendMode.addEventListener("change",c=>this.setChanged()),this._inputColorSpace=Tl,this._outputColorSpace=wl}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(t){this._inputColorSpace=t,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t,this.setChanged()}set mainScene(t){}set mainCamera(t){}getName(){return this.name}setRenderer(t){this.renderer=t}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(t){this.attributes=t,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(t){this.fragmentShader=t,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(t){this.vertexShader=t,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(t,e=Uo){}update(t,e,r){}setSize(t,e){}initialize(t,e,r){}dispose(){for(const t of Object.keys(this)){const e=this[t];(e instanceof Xe||e instanceof Bn||e instanceof Go||e instanceof Cd)&&this[t].dispose()}}},dh="Invariant failed";function xn(t,e){if(!t)throw new Error(dh)}const hh=new _;function uc(t,e,r=new _,n){const{x:i,y:s,z:a}=t,o=e.x,c=e.y,l=e.z,u=i*i*o,d=s*s*c,f=a*a*l,g=u+d+f,h=Math.sqrt(1/g);if(!Number.isFinite(h))return;const S=hh.copy(t).multiplyScalar(h);if(g<((n==null?void 0:n.centerTolerance)??.1))return r.copy(S);const v=S.multiply(e).multiplyScalar(2);let p=(1-h)*t.length()/(v.length()/2),x=0,C,I,R,D;do{p-=x,C=1/(1+p*o),I=1/(1+p*c),R=1/(1+p*l);const A=C*C,U=I*I,E=R*R,L=A*C,q=U*I,V=E*R;D=u*A+d*U+f*E-1,x=D/((u*L*o+d*q*c+f*V*l)*-2)}while(Math.abs(D)>1e-12);return r.set(i*C,s*I,a*R)}const Xt=new _,Ei=new _,bi=new _,ts=class{constructor(e,r,n){this.radii=new _(e,r,n)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){const e=this.maximumRadius**2,r=this.minimumRadius**2;return(e-r)/e}reciprocalRadii(e=new _){const{x:r,y:n,z:i}=this.radii;return e.set(1/r,1/n,1/i)}reciprocalRadiiSquared(e=new _){const{x:r,y:n,z:i}=this.radii;return e.set(1/r**2,1/n**2,1/i**2)}projectOnSurface(e,r=new _,n){return uc(e,this.reciprocalRadiiSquared(),r,n)}getSurfaceNormal(e,r=new _){return r.multiplyVectors(this.reciprocalRadiiSquared(Xt),e).normalize()}getEastNorthUpVectors(e,r=new _,n=new _,i=new _){this.getSurfaceNormal(e,i),r.set(-e.y,e.x,0).normalize(),n.crossVectors(i,r).normalize()}getEastNorthUpFrame(e,r=new ee){const n=Xt,i=Ei,s=bi;return this.getEastNorthUpVectors(e,n,i,s),r.makeBasis(n,i,s).setPosition(e)}getNorthUpEastFrame(e,r=new ee){const n=Xt,i=Ei,s=bi;return this.getEastNorthUpVectors(e,n,i,s),r.makeBasis(i,s,n).setPosition(e)}getIntersection(e,r=new _){const n=this.reciprocalRadii(Xt),i=Ei.copy(n).multiply(e.origin),s=bi.copy(n).multiply(e.direction),a=i.lengthSq(),o=s.lengthSq(),c=i.dot(s),l=c**2-o*(a-1);if(a===1)return r.copy(e.origin);if(a>1){if(c>=0||l<0)return;const u=Math.sqrt(l),d=(-c-u)/o,f=(-c+u)/o;return e.at(Math.min(d,f),r)}if(a<1){const u=c**2-o*(a-1),d=Math.sqrt(u),f=(-c+d)/o;return e.at(f,r)}if(c<0)return e.at(-c/o,r)}getOsculatingSphereCenter(e,r,n=new _){xn(this.radii.x===this.radii.y);const i=this.radii.x**2,s=this.radii.z**2,a=Xt.set(e.x/i,e.y/i,e.z/s).normalize();return n.copy(a.multiplyScalar(-r).add(e))}getNormalAtHorizon(e,r,n=new _){xn(this.radii.x===this.radii.y);const i=this.radii.x**2,s=this.radii.z**2,a=e,o=r;let c=(a.x*o.x+a.y*o.y)/i+a.z*o.z/s;c/=(a.x**2+a.y**2)/i+a.z**2/s;const l=Xt.copy(o).multiplyScalar(-c).add(e);return n.set(l.x/i,l.y/i,l.z/s).normalize()}};ts.WGS84=new ts(6378137,6378137,6356752314245179e-9);let mt=ts;const sn=new _,Ba=new _,Rr=class rs{constructor(e=0,r=0,n=0){this.longitude=e,this.latitude=r,this.height=n}set(e,r,n){return this.longitude=e,this.latitude=r,n!=null&&(this.height=n),this}clone(){return new rs(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<rs.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,r){const n=((r==null?void 0:r.ellipsoid)??mt.WGS84).reciprocalRadiiSquared(sn),i=uc(e,n,Ba,r);if(i==null)throw new Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);const s=sn.multiplyVectors(i,n).normalize();this.longitude=Math.atan2(s.y,s.x),this.latitude=Math.asin(s.z);const a=sn.subVectors(e,i);return this.height=Math.sign(a.dot(e))*a.length(),this}toECEF(e=new _,r){const n=(r==null?void 0:r.ellipsoid)??mt.WGS84,i=sn.multiplyVectors(n.radii,n.radii),s=Math.cos(this.latitude),a=Ba.set(s*Math.cos(this.longitude),s*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(i,a),e.divideScalar(Math.sqrt(a.dot(e))).add(a.multiplyScalar(this.height))}fromArray(e,r=0){return this.longitude=e[r],this.latitude=e[r+1],this.height=e[r+2],this}toArray(e=[],r=0){return e[r]=this.longitude,e[r+1]=this.latitude,e[r+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};Rr.MIN_LONGITUDE=-Math.PI,Rr.MAX_LONGITUDE=Math.PI,Rr.MIN_LATITUDE=-Math.PI/2,Rr.MAX_LATITUDE=Math.PI/2;let dc=Rr;class mh extends Ts{load(e,r,n,i){const s=new _l(this.manager);s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,a=>{xn(a instanceof ArrayBuffer);try{r(a)}catch(o){i!=null?i(o):console.error(o),this.manager.itemError(e)}},n,i)}}const fh="This is not an object",ph="This is not a Float16Array object",Ha="This constructor is not a subclass of Float16Array",hc="The constructor property value is not an object",gh="Species constructor didn't return TypedArray object",vh="Derived constructor created TypedArray object which was too small length",Cr="Attempting to access detached ArrayBuffer",ns="Cannot convert undefined or null to object",is="Cannot mix BigInt and other types, use explicit conversions",Ua="@@iterator property is not callable",Ga="Reduce of empty array with no initial value",Sh="The comparison function must be either a function or undefined",Ri="Offset is out of bounds";function fe(t){return(e,...r)=>ke(t,e,r)}function lr(t,e){return fe(ar(t,e).get)}const{apply:ke,construct:Ar,defineProperty:yh,get:Ai,getOwnPropertyDescriptor:ar,getPrototypeOf:Wr,has:ss,ownKeys:mc,set:ka,setPrototypeOf:fc}=Reflect,Th=Proxy,{EPSILON:wh,MAX_SAFE_INTEGER:za,isFinite:pc,isNaN:or}=Number,{iterator:ft,species:_h,toStringTag:Es,for:xh}=Symbol,cr=Object,{create:jn,defineProperty:Vr,freeze:Eh,is:Wa}=cr,as=cr.prototype,bh=as.__lookupGetter__?fe(as.__lookupGetter__):(t,e)=>{if(t==null)throw Se(ns);let r=cr(t);do{const n=ar(r,e);if(n!==void 0)return Et(n,"get")?n.get:void 0}while((r=Wr(r))!==null)},Et=cr.hasOwn||fe(as.hasOwnProperty),gc=Array,vc=gc.isArray,Yn=gc.prototype,Rh=fe(Yn.join),Ah=fe(Yn.push),Mh=fe(Yn.toLocaleString),bs=Yn[ft],Ch=fe(bs),{abs:Ih,trunc:Sc}=Math,$n=ArrayBuffer,Dh=$n.isView,yc=$n.prototype,Nh=fe(yc.slice),Ph=lr(yc,"byteLength"),os=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Oh=os&&lr(os.prototype,"byteLength"),Rs=Wr(Uint8Array),Lh=Rs.from,Ae=Rs.prototype,Fh=Ae[ft],Bh=fe(Ae.keys),Hh=fe(Ae.values),Uh=fe(Ae.entries),Gh=fe(Ae.set),Va=fe(Ae.reverse),kh=fe(Ae.fill),zh=fe(Ae.copyWithin),ja=fe(Ae.sort),xr=fe(Ae.slice),Wh=fe(Ae.subarray),be=lr(Ae,"buffer"),Bt=lr(Ae,"byteOffset"),ce=lr(Ae,"length"),Tc=lr(Ae,Es),Vh=Uint8Array,Ve=Uint16Array,Ya=(...t)=>ke(Lh,Ve,t),As=Uint32Array,jh=Float32Array,kt=Wr([][ft]()),Kn=fe(kt.next),Yh=fe(function*(){}().next),$h=Wr(kt),Kh=DataView.prototype,qh=fe(Kh.getUint16),Se=TypeError,Mi=RangeError,wc=WeakSet,_c=wc.prototype,Xh=fe(_c.add),Zh=fe(_c.has),qn=WeakMap,Ms=qn.prototype,En=fe(Ms.get),Qh=fe(Ms.has),Cs=fe(Ms.set),xc=new qn,Jh=jn(null,{next:{value:function(){const t=En(xc,this);return Kn(t)}},[ft]:{value:function(){return this}}});function Mr(t){if(t[ft]===bs&&kt.next===Kn)return t;const e=jn(Jh);return Cs(xc,e,Ch(t)),e}const Ec=new qn,bc=jn($h,{next:{value:function(){const t=En(Ec,this);return Yh(t)},writable:!0,configurable:!0}});for(const t of mc(kt))t!=="next"&&Vr(bc,t,ar(kt,t));function $a(t){const e=jn(bc);return Cs(Ec,e,t),e}function bn(t){return t!==null&&typeof t=="object"||typeof t=="function"}function Ka(t){return t!==null&&typeof t=="object"}function Rn(t){return Tc(t)!==void 0}function cs(t){const e=Tc(t);return e==="BigInt64Array"||e==="BigUint64Array"}function em(t){try{return vc(t)?!1:(Ph(t),!0)}catch{return!1}}function Rc(t){if(os===null)return!1;try{return Oh(t),!0}catch{return!1}}function tm(t){return em(t)||Rc(t)}function qa(t){return vc(t)?t[ft]===bs&&kt.next===Kn:!1}function rm(t){return Rn(t)?t[ft]===Fh&&kt.next===Kn:!1}function an(t){if(typeof t!="string")return!1;const e=+t;return t!==e+""||!pc(e)?!1:e===Sc(e)}const An=xh("__Float16Array__");function nm(t){if(!Ka(t))return!1;const e=Wr(t);if(!Ka(e))return!1;const r=e.constructor;if(r===void 0)return!1;if(!bn(r))throw Se(hc);return ss(r,An)}const ls=1/wh;function im(t){return t+ls-ls}const Ac=6103515625e-14,sm=65504,Mc=.0009765625,Xa=Mc*Ac,am=Mc*ls;function om(t){const e=+t;if(!pc(e)||e===0)return e;const r=e>0?1:-1,n=Ih(e);if(n<Ac)return r*im(n/Xa)*Xa;const i=(1+am)*n,s=i-(i-n);return s>sm||or(s)?r*(1/0):r*s}const Cc=new $n(4),Ic=new jh(Cc),Dc=new As(Cc),rt=new Ve(512),nt=new Vh(512);for(let t=0;t<256;++t){const e=t-127;e<-24?(rt[t]=0,rt[t|256]=32768,nt[t]=24,nt[t|256]=24):e<-14?(rt[t]=1024>>-e-14,rt[t|256]=1024>>-e-14|32768,nt[t]=-e-1,nt[t|256]=-e-1):e<=15?(rt[t]=e+15<<10,rt[t|256]=e+15<<10|32768,nt[t]=13,nt[t|256]=13):e<128?(rt[t]=31744,rt[t|256]=64512,nt[t]=24,nt[t|256]=24):(rt[t]=31744,rt[t|256]=64512,nt[t]=13,nt[t|256]=13)}function ut(t){Ic[0]=om(t);const e=Dc[0],r=e>>23&511;return rt[r]+((e&8388607)>>nt[r])}const Is=new As(2048);for(let t=1;t<1024;++t){let e=t<<13,r=0;for(;!(e&8388608);)e<<=1,r-=8388608;e&=-8388609,r+=947912704,Is[t]=e|r}for(let t=1024;t<2048;++t)Is[t]=939524096+(t-1024<<13);const ur=new As(64);for(let t=1;t<31;++t)ur[t]=t<<23;ur[31]=1199570944;ur[32]=2147483648;for(let t=33;t<63;++t)ur[t]=2147483648+(t-32<<23);ur[63]=3347054592;const Nc=new Ve(64);for(let t=1;t<64;++t)t!==32&&(Nc[t]=1024);function ue(t){const e=t>>10;return Dc[0]=Is[Nc[e]+(t&1023)]+ur[e],Ic[0]}function wt(t){const e=+t;return or(e)||e===0?0:Sc(e)}function Ci(t){const e=wt(t);return e<0?0:e<za?e:za}function on(t,e){if(!bn(t))throw Se(fh);const r=t.constructor;if(r===void 0)return e;if(!bn(r))throw Se(hc);return r[_h]??e}function Ir(t){if(Rc(t))return!1;try{return Nh(t,0,0),!1}catch{}return!0}function Za(t,e){const r=or(t),n=or(e);if(r&&n)return 0;if(r)return 1;if(n||t<e)return-1;if(t>e)return 1;if(t===0&&e===0){const i=Wa(t,0),s=Wa(e,0);if(!i&&s)return-1;if(i&&!s)return 1}return 0}const Ds=2,Mn=new qn;function rr(t){return Qh(Mn,t)||!Dh(t)&&nm(t)}function oe(t){if(!rr(t))throw Se(ph)}function cn(t,e){const r=rr(t),n=Rn(t);if(!r&&!n)throw Se(gh);if(typeof e=="number"){let i;if(r){const s=Z(t);i=ce(s)}else i=ce(t);if(i<e)throw Se(vh)}if(cs(t))throw Se(is)}function Z(t){const e=En(Mn,t);if(e!==void 0){const i=be(e);if(Ir(i))throw Se(Cr);return e}const r=t.buffer;if(Ir(r))throw Se(Cr);const n=Ar(pt,[r,t.byteOffset,t.length],t.constructor);return En(Mn,n)}function Qa(t){const e=ce(t),r=[];for(let n=0;n<e;++n)r[n]=ue(t[n]);return r}const Pc=new wc;for(const t of mc(Ae)){if(t===Es)continue;const e=ar(Ae,t);Et(e,"get")&&typeof e.get=="function"&&Xh(Pc,e.get)}const cm=Eh({get(t,e,r){return an(e)&&Et(t,e)?ue(Ai(t,e)):Zh(Pc,bh(t,e))?Ai(t,e):Ai(t,e,r)},set(t,e,r,n){return an(e)&&Et(t,e)?ka(t,e,ut(r)):ka(t,e,r,n)},getOwnPropertyDescriptor(t,e){if(an(e)&&Et(t,e)){const r=ar(t,e);return r.value=ue(r.value),r}return ar(t,e)},defineProperty(t,e,r){return an(e)&&Et(t,e)&&Et(r,"value")&&(r.value=ut(r.value)),yh(t,e,r)}});let pt=class Re{constructor(e,r,n){let i;if(rr(e))i=Ar(Ve,[Z(e)],new.target);else if(bn(e)&&!tm(e)){let a,o;if(Rn(e)){a=e,o=ce(e);const c=be(e);if(Ir(c))throw Se(Cr);if(cs(e))throw Se(is);const l=new $n(o*Ds);i=Ar(Ve,[l],new.target)}else{const c=e[ft];if(c!=null&&typeof c!="function")throw Se(Ua);c!=null?qa(e)?(a=e,o=e.length):(a=[...e],o=a.length):(a=e,o=Ci(a.length)),i=Ar(Ve,[o],new.target)}for(let c=0;c<o;++c)i[c]=ut(a[c])}else i=Ar(Ve,arguments,new.target);const s=new Th(i,cm);return Cs(Mn,s,i),s}static from(e,...r){const n=this;if(!ss(n,An))throw Se(Ha);if(n===Re){if(rr(e)&&r.length===0){const u=Z(e),d=new Ve(be(u),Bt(u),ce(u));return new Re(be(xr(d)))}if(r.length===0)return new Re(be(Ya(e,ut)));const c=r[0],l=r[1];return new Re(be(Ya(e,function(u,...d){return ut(ke(c,this,[u,...Mr(d)]))},l)))}let i,s;const a=e[ft];if(a!=null&&typeof a!="function")throw Se(Ua);if(a!=null)qa(e)?(i=e,s=e.length):rm(e)?(i=e,s=ce(e)):(i=[...e],s=i.length);else{if(e==null)throw Se(ns);i=cr(e),s=Ci(i.length)}const o=new n(s);if(r.length===0)for(let c=0;c<s;++c)o[c]=i[c];else{const c=r[0],l=r[1];for(let u=0;u<s;++u)o[u]=ke(c,l,[i[u],u])}return o}static of(...e){const r=this;if(!ss(r,An))throw Se(Ha);const n=e.length;if(r===Re){const s=new Re(n),a=Z(s);for(let o=0;o<n;++o)a[o]=ut(e[o]);return s}const i=new r(n);for(let s=0;s<n;++s)i[s]=e[s];return i}keys(){oe(this);const e=Z(this);return Bh(e)}values(){oe(this);const e=Z(this);return $a(function*(){for(const r of Hh(e))yield ue(r)}())}entries(){oe(this);const e=Z(this);return $a(function*(){for(const[r,n]of Uh(e))yield[r,ue(n)]}())}at(e){oe(this);const r=Z(this),n=ce(r),i=wt(e),s=i>=0?i:n+i;if(!(s<0||s>=n))return ue(r[s])}with(e,r){oe(this);const n=Z(this),i=ce(n),s=wt(e),a=s>=0?s:i+s,o=+r;if(a<0||a>=i)throw Mi(Ri);const c=new Ve(be(n),Bt(n),ce(n)),l=new Re(be(xr(c))),u=Z(l);return u[a]=ut(o),l}map(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0],a=on(n,Re);if(a===Re){const c=new Re(i),l=Z(c);for(let u=0;u<i;++u){const d=ue(n[u]);l[u]=ut(ke(e,s,[d,u,this]))}return c}const o=new a(i);cn(o,i);for(let c=0;c<i;++c){const l=ue(n[c]);o[c]=ke(e,s,[l,c,this])}return o}filter(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0],a=[];for(let l=0;l<i;++l){const u=ue(n[l]);ke(e,s,[u,l,this])&&Ah(a,u)}const o=on(n,Re),c=new o(a);return cn(c),c}reduce(e,...r){oe(this);const n=Z(this),i=ce(n);if(i===0&&r.length===0)throw Se(Ga);let s,a;r.length===0?(s=ue(n[0]),a=1):(s=r[0],a=0);for(let o=a;o<i;++o)s=e(s,ue(n[o]),o,this);return s}reduceRight(e,...r){oe(this);const n=Z(this),i=ce(n);if(i===0&&r.length===0)throw Se(Ga);let s,a;r.length===0?(s=ue(n[i-1]),a=i-2):(s=r[0],a=i-1);for(let o=a;o>=0;--o)s=e(s,ue(n[o]),o,this);return s}forEach(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=0;a<i;++a)ke(e,s,[ue(n[a]),a,this])}find(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=0;a<i;++a){const o=ue(n[a]);if(ke(e,s,[o,a,this]))return o}}findIndex(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=0;a<i;++a){const o=ue(n[a]);if(ke(e,s,[o,a,this]))return a}return-1}findLast(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=i-1;a>=0;--a){const o=ue(n[a]);if(ke(e,s,[o,a,this]))return o}}findLastIndex(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=i-1;a>=0;--a){const o=ue(n[a]);if(ke(e,s,[o,a,this]))return a}return-1}every(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=0;a<i;++a)if(!ke(e,s,[ue(n[a]),a,this]))return!1;return!0}some(e,...r){oe(this);const n=Z(this),i=ce(n),s=r[0];for(let a=0;a<i;++a)if(ke(e,s,[ue(n[a]),a,this]))return!0;return!1}set(e,...r){oe(this);const n=Z(this),i=wt(r[0]);if(i<0)throw Mi(Ri);if(e==null)throw Se(ns);if(cs(e))throw Se(is);if(rr(e))return Gh(Z(this),Z(e),i);if(Rn(e)){const c=be(e);if(Ir(c))throw Se(Cr)}const s=ce(n),a=cr(e),o=Ci(a.length);if(i===1/0||o+i>s)throw Mi(Ri);for(let c=0;c<o;++c)n[c+i]=ut(a[c])}reverse(){oe(this);const e=Z(this);return Va(e),this}toReversed(){oe(this);const e=Z(this),r=new Ve(be(e),Bt(e),ce(e)),n=new Re(be(xr(r))),i=Z(n);return Va(i),n}fill(e,...r){oe(this);const n=Z(this);return kh(n,ut(e),...Mr(r)),this}copyWithin(e,r,...n){oe(this);const i=Z(this);return zh(i,e,r,...Mr(n)),this}sort(e){oe(this);const r=Z(this),n=e!==void 0?e:Za;return ja(r,(i,s)=>n(ue(i),ue(s))),this}toSorted(e){oe(this);const r=Z(this);if(e!==void 0&&typeof e!="function")throw new Se(Sh);const n=e!==void 0?e:Za,i=new Ve(be(r),Bt(r),ce(r)),s=new Re(be(xr(i))),a=Z(s);return ja(a,(o,c)=>n(ue(o),ue(c))),s}slice(e,r){oe(this);const n=Z(this),i=on(n,Re);if(i===Re){const h=new Ve(be(n),Bt(n),ce(n));return new Re(be(xr(h,e,r)))}const s=ce(n),a=wt(e),o=r===void 0?s:wt(r);let c;a===-1/0?c=0:a<0?c=s+a>0?s+a:0:c=s<a?s:a;let l;o===-1/0?l=0:o<0?l=s+o>0?s+o:0:l=s<o?s:o;const u=l-c>0?l-c:0,d=new i(u);if(cn(d,u),u===0)return d;const f=be(n);if(Ir(f))throw Se(Cr);let g=0;for(;c<l;)d[g]=ue(n[c]),++c,++g;return d}subarray(e,r){oe(this);const n=Z(this),i=on(n,Re),s=new Ve(be(n),Bt(n),ce(n)),a=Wh(s,e,r),o=new i(be(a),Bt(a),ce(a));return cn(o),o}indexOf(e,...r){oe(this);const n=Z(this),i=ce(n);let s=wt(r[0]);if(s===1/0)return-1;s<0&&(s+=i,s<0&&(s=0));for(let a=s;a<i;++a)if(Et(n,a)&&ue(n[a])===e)return a;return-1}lastIndexOf(e,...r){oe(this);const n=Z(this),i=ce(n);let s=r.length>=1?wt(r[0]):i-1;if(s===-1/0)return-1;s>=0?s=s<i-1?s:i-1:s+=i;for(let a=s;a>=0;--a)if(Et(n,a)&&ue(n[a])===e)return a;return-1}includes(e,...r){oe(this);const n=Z(this),i=ce(n);let s=wt(r[0]);if(s===1/0)return!1;s<0&&(s+=i,s<0&&(s=0));const a=or(e);for(let o=s;o<i;++o){const c=ue(n[o]);if(a&&or(c)||c===e)return!0}return!1}join(e){oe(this);const r=Z(this),n=Qa(r);return Rh(n,e)}toLocaleString(...e){oe(this);const r=Z(this),n=Qa(r);return Mh(n,...Mr(e))}get[Es](){if(rr(this))return"Float16Array"}};Vr(pt,"BYTES_PER_ELEMENT",{value:Ds});Vr(pt,An,{});fc(pt,Rs);const Cn=pt.prototype;Vr(Cn,"BYTES_PER_ELEMENT",{value:Ds});Vr(Cn,ft,{value:Cn.values,writable:!0,configurable:!0});fc(Cn,Ae);function lm(t,e,...r){return ue(qh(t,e,...Mr(r)))}function Ja(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof pt||t instanceof Float32Array||t instanceof Float64Array}class um extends Ts{constructor(e,r){super(r),this.parser=e}load(e,r,n,i){const s=new mh(this.manager);s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,a=>{try{r(this.parser(a))}catch(o){i!=null?i(o):console.error(o),this.manager.itemError(e)}},n,i)}}function dm(t){const e=t instanceof Int8Array?xl:t instanceof Uint8Array?fa:t instanceof Uint8ClampedArray?fa:t instanceof Int16Array?El:t instanceof Uint16Array?bl:t instanceof Int32Array?Rl:t instanceof Uint32Array?Gt:t instanceof pt?zo:t instanceof Float32Array?xt:t instanceof Float64Array?xt:null;return xn(e!=null),e}class Ii extends Ts{constructor(e,r,n={},i){super(i),this.textureClass=e,this.parser=r,this.options={format:Or,minFilter:ma,magFilter:ma,...n}}load(e,r,n,i){const s=new this.textureClass,a=new um(this.parser,this.manager);return a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{s.image.data=o instanceof pt?new Uint16Array(o.buffer):o;const{width:c,height:l,depth:u,...d}=this.options;c!=null&&(s.image.width=c),l!=null&&(s.image.height=l),"depth"in s.image&&u!=null&&(s.image.depth=u),s.type=dm(o),Object.assign(s,d),s.needsUpdate=!0,r==null||r(s)},n,i),s}}const In=ys.clamp,us=ys.degToRad;function hm(t,e,r,n=0,i=1){return ys.mapLinear(t,e,r,n,i)}function mm(t){return Math.min(Math.max(t,0),1)}function xe(t){return(e,r)=>{e instanceof Bn?Object.defineProperty(e,r,{enumerable:!0,get(){var n;return((n=this.defines)==null?void 0:n[t])!=null},set(n){var i;n!==this[r]&&(n?(this.defines??(this.defines={}),this.defines[t]="1"):(i=this.defines)==null||delete i[t],this.needsUpdate=!0)}}):Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines.has(t)},set(n){n!==this[r]&&(n?this.defines.set(t,"1"):this.defines.delete(t),this.setChanged())}})}}function eo(t){return typeof t=="number"?Math.floor(t):typeof t=="string"?parseInt(t,10):typeof t=="boolean"?+t:0}function fm(t,{min:e=Number.MIN_SAFE_INTEGER,max:r=Number.MAX_SAFE_INTEGER}={}){return(n,i)=>{n instanceof Bn?Object.defineProperty(n,i,{enumerable:!0,get(){var a;const s=(a=this.defines)==null?void 0:a[t];return s!=null?eo(s):0},set(s){const a=this[i];s!==a&&(this.defines??(this.defines={}),this.defines[t]=In(s,e,r).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(n,i,{enumerable:!0,get(){const s=this.defines.get(t);return s!=null?eo(s):0},set(s){const a=this[i];s!==a&&(this.defines.set(t,In(s,e,r).toFixed(0)),this.setChanged())}})}}const pm=/^[ \t]*#include +"([\w\d./]+)"/gm;function Xn(t,e){return t.replace(pm,(r,n)=>{const i=n.split("/").reduce((s,a)=>typeof s!="string"&&s!=null?s[a]:void 0,e);if(typeof i!="string")throw new Error(`Could not find include for ${n}.`);return Xn(i,e)})}let ln;function gm(){if(ln!=null)return ln;const t=new Uint32Array([268435456]);return ln=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)[0]===0,ln}function vm(t,e,r,n=!0){if(n===gm())return new e(t);const i=Object.assign(new DataView(t),{getFloat16(a,o){return lm(this,a,o)}}),s=new e(i.byteLength/e.BYTES_PER_ELEMENT);for(let a=0,o=0;a<s.length;++a,o+=e.BYTES_PER_ELEMENT)s[a]=i[r](o,n);return s}const Di=(t,e)=>vm(t,pt,"getFloat16",e);const Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(t,e,r,n){let i="";for(let s=parseInt(e,10);s<parseInt(r,10);++s)i+=n.replace(/\[\s*i\s*\]/g,`[${s}]`).replace(/UNROLLED_LOOP_INDEX/g,`${s}`);return i}function Tm(t){return t.replace(Sm,ym)}const wm=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,_m=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,xm=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,Em=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,bm=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,Rm=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,Am=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,Mm=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,Cm=wm,Im=_m,Dm=xm,Nm=Em,Pm=bm,Oc=Rm,Om=Am,Lm=Mm,Fm="eac103980f20c0956f2d3215833e73514be08462",Ni=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Fm}/packages/atmosphere/assets`,Zn=64,Qn=16,Ns=32,Ps=128,Os=32,Ls=8,Bm=Ls*Os,Hm=Ps,Um=Ns,Jn=256,ei=64,Dn=1/1e3,Gm=new _;function ti(t,e,r,n){const i=r.projectOnSurface(t,Gm);return i!=null?r.getOsculatingSphereCenter(i,e,n).negate():n.setScalar(0)}const Fs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,Bs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,Hs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2π.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`,km=new _(.2126,.7152,.0722),zm=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function Wm(t,e){if(e!=null)for(const r of zm){const n=e[r];n!=null&&(t[r]instanceof _?t[r].copy(n):t[r]=n)}}class Zt{constructor(e,r,n,i,s){this.width=e,this.expTerm=r,this.expScale=n,this.linearTerm=i,this.constantTerm=s}toUniform(){return new O({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}}const ds=class{constructor(e){this.solarIrradiance=new _(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new Zt(0,0,0,0,0),new Zt(0,1,-.125,0,0)],this.rayleighScattering=new _(.005802,.013558,.0331),this.mieDensity=[new Zt(0,0,0,0,0),new Zt(0,1,-.833333,0,0)],this.mieScattering=new _(.003996,.003996,.003996),this.mieExtinction=new _(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new Zt(25,0,0,1/15,-2/3),new Zt(0,0,0,-1/15,8/3)],this.absorptionExtinction=new _(65e-5,.001881,85e-6),this.groundAlbedo=new Fe().setScalar(.1),this.muSMin=Math.cos(us(120)),this.sunRadianceToLuminance=new _(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new _(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new _,this.skyRadianceToRelativeLuminance=new _,Wm(this,e);const r=km.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(r),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(r)}toUniform(){return new O({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*Dn,top_radius:this.topRadius*Dn,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ds.DEFAULT=new ds;let ri=ds;const Vm=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,jm=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,Lc=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`;var Ym=Object.defineProperty,He=(t,e,r,n)=>{for(var i=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(i=a(e,r,i)||i);return i&&Ym(e,r,i),i};const $m=new _,Km=new _,qm=new dc,Xm={blendFunction:re.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:mt.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0};class Ue extends uh{constructor(e=new On,r,n=ri.DEFAULT){const{blendFunction:i,normalBuffer:s=null,octEncodedNormal:a,reconstructNormal:o,irradianceTexture:c=null,scatteringTexture:l=null,transmittanceTexture:u=null,singleMieScatteringTexture:d=null,higherOrderScatteringTexture:f=null,ellipsoid:g,correctAltitude:h,correctGeometricError:S,sunDirection:v,sunLight:p,skyLight:x,transmittance:C,inscatter:I,albedoScale:R,sky:D,sun:A,moon:U,moonDirection:E,moonAngularRadius:L,lunarRadianceScale:q,ground:V}={...Xm,...r};super("AerialPerspectiveEffect",Tm(Xn(Vm,{core:{depth:Im,packing:Pm,math:Nm,transform:Om,raySphereIntersection:Oc,cascadedShadowMaps:Cm,interleavedGradientNoise:Dm,vogelDisk:Lm},bruneton:{common:Fs,definitions:Bs,runtime:Hs},sky:Lc})),{blendFunction:i,vertexShader:jm,attributes:lc.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new O(s),projectionMatrix:new O(new ee),viewMatrix:new O(new ee),inverseProjectionMatrix:new O(new ee),inverseViewMatrix:new O(new ee),cameraPosition:new O(new _),bottomRadius:new O(n.bottomRadius),ellipsoidRadii:new O(new _),worldToECEFMatrix:new O(new ee),altitudeCorrection:new O(new _),geometricErrorCorrectionAmount:new O(0),sunDirection:new O((v==null?void 0:v.clone())??new _),cosSunAngularRadius:new O(n.sunAngularRadius),albedoScale:new O(R),moonDirection:new O((E==null?void 0:E.clone())??new _),moonAngularRadius:new O(L),lunarRadianceScale:new O(q),overlayBuffer:new O(null),shadowBuffer:new O(null),shadowMapSize:new O(new It),shadowIntervals:new O([]),shadowMatrices:new O([]),inverseShadowMatrices:new O([]),shadowFar:new O(0),shadowTopHeight:new O(0),shadowRadius:new O(3),stbnTexture:new O(null),frame:new O(0),shadowLengthBuffer:new O(null),lightingMaskBuffer:new O(null),ATMOSPHERE:n.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new O(n.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new O(n.skyRadianceToRelativeLuminance),irradiance_texture:new O(c),scattering_texture:new O(l),transmittance_texture:new O(u),single_mie_scattering_texture:new O(null),higher_order_scattering_texture:new O(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",Jn.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",ei.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",Ns.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",Ps.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",Os.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",Ls.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",Zn.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",Qn.toFixed(0)],["METER_TO_LENGTH_UNIT",Dn.toFixed(7)]])}),this.camera=e,this.atmosphere=n,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=a,this.reconstructNormal=o,this.singleMieScatteringTexture=d,this.higherOrderScatteringTexture=f,this.ellipsoid=g,this.correctAltitude=h,this.correctGeometricError=S,this.sunLight=p,this.skyLight=x,this.transmittance=C,this.inscatter=I,this.sky=D,this.sun=A,this.moon=U,this.ground=V}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){const{projectionMatrix:r,matrixWorldInverse:n,projectionMatrixInverse:i,matrixWorld:s}=e,a=this.uniforms;a.get("projectionMatrix").value.copy(r),a.get("viewMatrix").value.copy(n),a.get("inverseProjectionMatrix").value.copy(i),a.get("inverseViewMatrix").value.copy(s);const o=e.getWorldPosition(a.get("cameraPosition").value),c=a.get("worldToECEFMatrix").value,l=$m.copy(o).applyMatrix4(c);try{const d=qm.setFromECEF(l).height,f=Km.set(0,this.ellipsoid.maximumRadius,-Math.max(0,d)).applyMatrix4(r);a.get("geometricErrorCorrectionAmount").value=mm(hm(f.y,41.5,13.8,0,1))}catch{return}const u=a.get("altitudeCorrection");this.correctAltitude?ti(l,this.atmosphere.bottomRadius,this.ellipsoid,u.value):u.value.setScalar(0)}updateOverlay(){let e=!1;const{uniforms:r,defines:n,overlay:i}=this,s=n.has("HAS_OVERLAY"),a=i!=null;return a!==s&&(a?n.set("HAS_OVERLAY","1"):(n.delete("HAS_OVERLAY"),r.get("overlayBuffer").value=null),e=!0),a&&(r.get("overlayBuffer").value=i.map),e}updateShadow(){let e=!1;const{uniforms:r,defines:n,shadow:i}=this,s=n.has("HAS_SHADOW"),a=i!=null;if(a!==s&&(a?n.set("HAS_SHADOW","1"):(n.delete("HAS_SHADOW"),r.get("shadowBuffer").value=null),e=!0),a){const o=n.get("SHADOW_CASCADE_COUNT"),c=`${i.cascadeCount}`;o!==c&&(n.set("SHADOW_CASCADE_COUNT",i.cascadeCount.toFixed(0)),e=!0),r.get("shadowBuffer").value=i.map,r.get("shadowMapSize").value=i.mapSize,r.get("shadowIntervals").value=i.intervals,r.get("shadowMatrices").value=i.matrices,r.get("inverseShadowMatrices").value=i.inverseMatrices,r.get("shadowFar").value=i.far,r.get("shadowTopHeight").value=i.topHeight}return e}updateShadowLength(){let e=!1;const{uniforms:r,defines:n,shadowLength:i}=this,s=n.has("HAS_SHADOW_LENGTH"),a=i!=null;return a!==s&&(a?n.set("HAS_SHADOW_LENGTH","1"):(n.delete("HAS_SHADOW_LENGTH"),r.get("shadowLengthBuffer").value=null),e=!0),a&&(r.get("shadowLengthBuffer").value=i.map),e}updateLightingMask(){let e=!1;const{uniforms:r,defines:n,lightingMask:i}=this,s=n.has("HAS_LIGHTING_MASK"),a=i!=null;if(a!==s&&(a?n.set("HAS_LIGHTING_MASK","1"):(n.delete("HAS_LIGHTING_MASK"),r.get("lightingMaskBuffer").value=null),e=!0),a){r.get("lightingMaskBuffer").value=i.map;const o=n.get("LIGHTING_MASK_CHANNEL"),c=i.channel;c!==o&&(/^[rgba]$/.test(c)?(n.set("LIGHTING_MASK_CHANNEL",c),e=!0):console.error(`Expression validation failed: ${c}`))}return e}update(e,r,n){this.copyCameraSettings(this.camera);let i=!1;i||(i=this.updateOverlay()),i||(i=this.updateShadow()),i||(i=this.updateShadowLength()),i||(i=this.updateLightingMask()),i&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(e){this.uniforms.get("normalBuffer").value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(e){this.uniforms.get("irradiance_texture").value=e}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(e){this.uniforms.get("scattering_texture").value=e}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(e){this.uniforms.get("transmittance_texture").value=e}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(e){this.uniforms.get("single_mie_scattering_texture").value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(e){this.uniforms.get("higher_order_scattering_texture").value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get("ellipsoidRadii").value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=e,this.uniforms.get("cosSunAngularRadius").value=Math.cos(e)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(e){this.uniforms.get("albedoScale").value=e}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(e){this.uniforms.get("moonAngularRadius").value=e}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(e){this.uniforms.get("lunarRadianceScale").value=e}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(e){this.uniforms.get("stbnTexture").value=e}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(e){this.uniforms.get("shadowRadius").value=e}}He([xe("OCT_ENCODED_NORMAL")],Ue.prototype,"octEncodedNormal");He([xe("RECONSTRUCT_NORMAL")],Ue.prototype,"reconstructNormal");He([xe("HAS_NORMALS")],Ue.prototype,"hasNormals");He([xe("COMBINED_SCATTERING_TEXTURES")],Ue.prototype,"combinedScatteringTextures");He([xe("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],Ue.prototype,"hasHigherOrderScatteringTexture");He([xe("CORRECT_GEOMETRIC_ERROR")],Ue.prototype,"correctGeometricError");He([xe("SUN_LIGHT")],Ue.prototype,"sunLight");He([xe("SKY_LIGHT")],Ue.prototype,"skyLight");He([xe("TRANSMITTANCE")],Ue.prototype,"transmittance");He([xe("INSCATTER")],Ue.prototype,"inscatter");He([xe("SKY")],Ue.prototype,"sky");He([xe("SUN")],Ue.prototype,"sun");He([xe("MOON")],Ue.prototype,"moon");He([xe("GROUND")],Ue.prototype,"ground");He([fm("SHADOW_SAMPLE_COUNT",{min:1,max:16})],Ue.prototype,"shadowSampleCount");var Zm=Object.defineProperty,Fc=(t,e,r,n)=>{for(var i=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(i=a(e,r,i)||i);return i&&Zm(e,r,i),i};const Qm=new _;function Jm(t,e){let r="",n="";for(let i=1;i<e;++i)r+=`layout(location = ${i}) out float renderTarget${i};
`,n+=`renderTarget${i} = 0.0;
`;return t.replace("#include <mrt_layout>",r).replace("#include <mrt_output>",n)}const Us={ellipsoid:mt.WGS84,correctAltitude:!0,renderTargetCount:1};class ni extends Al{constructor(e,r=ri.DEFAULT){const{irradianceTexture:n=null,scatteringTexture:i=null,transmittanceTexture:s=null,singleMieScatteringTexture:a=null,higherOrderScatteringTexture:o=null,ellipsoid:c,correctAltitude:l,sunDirection:u,sunAngularRadius:d,renderTargetCount:f,...g}={...Us,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...g,uniforms:{cameraPosition:new O(new _),worldToECEFMatrix:new O(new ee),altitudeCorrection:new O(new _),sunDirection:new O((u==null?void 0:u.clone())??new _),cosSunAngularRadius:new O(r.sunAngularRadius),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new O(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new O(r.skyRadianceToRelativeLuminance),irradiance_texture:new O(n),scattering_texture:new O(i),transmittance_texture:new O(s),single_mie_scattering_texture:new O(null),higher_order_scattering_texture:new O(null),...g.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:Jn.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:ei.toFixed(0),SCATTERING_TEXTURE_R_SIZE:Ns.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:Ps.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:Os.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:Ls.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:Zn.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:Qn.toFixed(0),METER_TO_LENGTH_UNIT:Dn.toFixed(7),...g.defines}}),this.atmosphere=r,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=a,this.higherOrderScatteringTexture=o,this.ellipsoid=c,this.correctAltitude=l,d!=null&&(this.sunAngularRadius=d),this.renderTargetCount=f}copyCameraSettings(e){const r=this.uniforms,n=e.getWorldPosition(r.cameraPosition.value),i=Qm.copy(n).applyMatrix4(r.worldToECEFMatrix.value),s=r.altitudeCorrection.value;this.correctAltitude?ti(i,this.atmosphere.bottomRadius,this.ellipsoid,s):s.setScalar(0)}onBeforeCompile(e,r){e.fragmentShader=Jm(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,r,n,i,s,a){this.copyCameraSettings(n)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}}Fc([xe("COMBINED_SCATTERING_TEXTURES")],ni.prototype,"combinedScatteringTextures");Fc([xe("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],ni.prototype,"hasHigherOrderScatteringTexture");var dt;(function(t){t.Sun="Sun",t.Moon="Moon",t.Mercury="Mercury",t.Venus="Venus",t.Earth="Earth",t.Mars="Mars",t.Jupiter="Jupiter",t.Saturn="Saturn",t.Uranus="Uranus",t.Neptune="Neptune",t.Pluto="Pluto",t.SSB="SSB",t.EMB="EMB",t.Star1="Star1",t.Star2="Star2",t.Star3="Star3",t.Star4="Star4",t.Star5="Star5",t.Star6="Star6",t.Star7="Star7",t.Star8="Star8"})(dt||(dt={}));dt.Star1,dt.Star2,dt.Star3,dt.Star4,dt.Star5,dt.Star6,dt.Star7,dt.Star8;var to;(function(t){t[t.From2000=0]="From2000",t[t.Into2000=1]="Into2000"})(to||(to={}));var ro;(function(t){t[t.Pericenter=0]="Pericenter",t[t.Apocenter=1]="Apocenter"})(ro||(ro={}));var no;(function(t){t.Penumbral="penumbral",t.Partial="partial",t.Annular="annular",t.Total="total"})(no||(no={}));var io;(function(t){t[t.Invalid=0]="Invalid",t[t.Ascending=1]="Ascending",t[t.Descending=-1]="Descending"})(io||(io={}));function Bc(t){return Math.sqrt(Math.max(t,0))}function ef(t){return Math.max(t,0)}function tf(t,e,r){const{bottomRadius:n}=t;return r<0&&e**2*(r**2-1)+n**2>=0}function rf(t,e,r){const{topRadius:n}=t,i=e**2*(r**2-1)+n**2;return ef(-e*r+Bc(i))}function Nn(t,e){return .5/e+t*(1-1/e)}const nf=new _,so=new _,sf=new _,ao=new WeakMap;function af(t){t.image;let e=Ja(t.image.data)?t.image.data:Ja(t.userData.imageData)?t.userData.imageData:void 0;if(t.type===zo&&e instanceof Uint16Array){const r=ao.get(e.buffer);r==null?(e=new pt(e.buffer),ao.set(e.buffer,e)):e=r}return e}function un(t,e,r){const n=e*4;return r.set(t[n],t[n+1],t[n+2])}function Hc(t,e,r){const n=af(t);if(n==null)return r.setScalar(0);t.image;const{width:i,height:s}=t.image,a=In(e.x,0,1)*(i-1),o=In(e.y,0,1)*(s-1),c=Math.floor(a),l=Math.floor(o),u=a-c,d=o-l,f=u,g=d,h=c%i,S=(h+1)%i,v=l%s,p=(v+1)%s,x=un(n,v*i+h,nf),C=un(n,v*i+S,so),I=x.lerp(C,f),R=un(n,p*i+h,so),D=un(n,p*i+S,sf),A=R.lerp(D,f);return r.copy(I.lerp(A,g))}function of(t,e,r,n){const{topRadius:i,bottomRadius:s}=t,a=Math.sqrt(i**2-s**2),o=Bc(e**2-s**2),c=rf(t,e,r),l=i-e,u=o+a,d=(c-l)/(u-l),f=o/a;return n.set(Nn(d,Jn),Nn(f,ei))}const cf=new _,Pi=new _,lf=new It;function oo(t,e,r,n=new Fe,{ellipsoid:i=mt.WGS84,correctAltitude:s=!0}={},a=ri.DEFAULT){const o=cf.copy(e);if(s){const h=i.projectOnSurface(e,Pi);h!=null&&o.sub(i.getOsculatingSphereCenter(h,a.bottomRadius,Pi))}const c=Pi;let l=o.length(),u=o.dot(r);const{topRadius:d}=a,f=-u-Math.sqrt(u**2-l**2+d**2);if(f>0&&(l=d,u+=f),l>d)c.set(1,1,1);else{const h=u/l;if(tf(a,l,h))c.setScalar(0);else{const S=of(a,l,h,lf);Hc(t,S,c)}}const g=c.multiply(a.solarIrradiance).multiply(a.sunRadianceToRelativeLuminance);return n.setFromVector3(g)}function uf({topRadius:t,bottomRadius:e},r,n,i){const s=(r-e)/(t-e),a=n*.5+.5;return i.set(Nn(a,Zn),Nn(s,Qn))}const df=1/Math.sqrt(Math.PI),Oi=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),hf=new _,Li=new _,mf=new It,ff=new Ml,pf={ellipsoid:mt.WGS84,correctAltitude:!0};class gf extends Wo{constructor(e,r=ri.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new ee;const{irradianceTexture:n=null,ellipsoid:i,correctAltitude:s,sunDirection:a}={...pf,...e};this.irradianceTexture=n,this.ellipsoid=i,this.correctAltitude=s,this.sunDirection=(a==null?void 0:a.clone())??new _}update(){if(this.irradianceTexture==null)return;const e=this.worldToECEFMatrix,r=ff.setFromMatrix4(e).transpose(),n=this.getWorldPosition(hf).applyMatrix4(e);if(this.correctAltitude){const u=this.ellipsoid.projectOnSurface(n,Li);u!=null&&n.add(ti(u,this.atmosphere.bottomRadius,this.ellipsoid,Li))}const i=n.length(),s=n.dot(this.sunDirection)/i,a=uf(this.atmosphere,i,s,mf),o=Hc(this.irradianceTexture,a,Li);o.multiply(this.atmosphere.skyRadianceToRelativeLuminance);const c=this.ellipsoid.getSurfaceNormal(n).applyMatrix3(r),l=this.sh.coefficients;l[0].copy(o).multiplyScalar(df),l[1].copy(o).multiplyScalar(Oi*c.y),l[2].copy(o).multiplyScalar(Oi*c.z),l[3].copy(o).multiplyScalar(Oi*c.x)}}const vf=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,Sf=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;var yf=Object.defineProperty,Gs=(t,e,r,n)=>{for(var i=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(i=a(e,r,i)||i);return i&&yf(e,r,i),i};const Tf={...Us,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new Fe(0)};class ii extends ni{constructor(e){const{sun:r,moon:n,moonDirection:i,moonAngularRadius:s,lunarRadianceScale:a,ground:o,groundAlbedo:c,...l}={...Tf,...e};super({name:"SkyMaterial",glslVersion:Pr,vertexShader:Sf,fragmentShader:Xn(vf,{core:{raySphereIntersection:Oc},bruneton:{common:Fs,definitions:Bs,runtime:Hs},sky:Lc}),...l,uniforms:{inverseProjectionMatrix:new O(new ee),inverseViewMatrix:new O(new ee),moonDirection:new O((i==null?void 0:i.clone())??new _),moonAngularRadius:new O(s),lunarRadianceScale:new O(a),groundAlbedo:new O(c.clone()),shadowLengthBuffer:new O(null),...l.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=r,this.moon=n,this.ground=o}onBeforeRender(e,r,n,i,s,a){super.onBeforeRender(e,r,n,i,s,a);const{uniforms:o,defines:c}=this;o.inverseProjectionMatrix.value.copy(n.projectionMatrixInverse),o.inverseViewMatrix.value.copy(n.matrixWorld);const l=c.PERSPECTIVE_CAMERA!=null,u=n.isPerspectiveCamera===!0;u!==l&&(u?c.PERSPECTIVE_CAMERA="1":delete c.PERSPECTIVE_CAMERA,this.needsUpdate=!0);const d=this.groundAlbedo,f=c.GROUND_ALBEDO!=null,g=d.r!==0||d.g!==0||d.b!==0;g!==f&&(g?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);const h=this.shadowLength,S=c.HAS_SHADOW_LENGTH!=null,v=h!=null;v!==S&&(v?c.HAS_SHADOW_LENGTH="1":(delete c.HAS_SHADOW_LENGTH,o.shadowLengthBuffer.value=null),this.needsUpdate=!0),v&&(o.shadowLengthBuffer.value=h.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}}Gs([xe("SUN")],ii.prototype,"sun");Gs([xe("MOON")],ii.prototype,"moon");Gs([xe("GROUND")],ii.prototype,"ground");const wf=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,_f=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`;var xf=Object.defineProperty,Uc=(t,e,r,n)=>{for(var i=void 0,s=t.length-1,a;s>=0;s--)(a=t[s])&&(i=a(e,r,i)||i);return i&&xf(e,r,i),i};const Ef={...Us,pointSize:1,intensity:1,background:!0,ground:!0};class Gc extends ni{constructor(e){const{pointSize:r,intensity:n,background:i,ground:s,...a}={...Ef,...e};super({name:"StarsMaterial",glslVersion:Pr,vertexShader:_f,fragmentShader:Xn(wf,{bruneton:{common:Fs,definitions:Bs,runtime:Hs}}),...a,uniforms:{projectionMatrix:new O(new ee),modelViewMatrix:new O(new ee),viewMatrix:new O(new ee),matrixWorld:new O(new ee),cameraFar:new O(0),pointSize:new O(0),magnitudeRange:new O(new It(-2,8)),intensity:new O(n),...a.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=r,this.background=i,this.ground=s}onBeforeRender(e,r,n,i,s,a){super.onBeforeRender(e,r,n,i,s,a);const o=this.uniforms;o.projectionMatrix.value.copy(n.projectionMatrix),o.modelViewMatrix.value.copy(n.modelViewMatrix),o.viewMatrix.value.copy(n.matrixWorldInverse),o.matrixWorld.value.copy(s.matrixWorld),o.cameraFar.value=n.far,o.pointSize.value=this.pointSize*e.getPixelRatio();const c=n.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==c&&(c?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}}Uc([xe("BACKGROUND")],Gc.prototype,"background");Uc([xe("GROUND")],Gc.prototype,"ground");const co=new Fe("#fff2d8"),hs=1e-8,Fi=3e4,lo=-1e3,uo=1e7,bf=5e6,Rf=8e6,Af=new _,Mf=.2126,Cf=.7152,If=.0722,Df=(t,e)=>{const r=Number.isFinite(e)?Be(e,0,1):1;if(r===1)return t;const{r:n,g:i,b:s}=t.radiance,a=Mf*n+Cf*i+If*s,o=new Fe(a,a,a).lerp(t.radiance,r),c=Math.max(o.r,o.g,o.b),l=c>hs?o.clone().multiplyScalar(1/c):t.color.clone();return{...t,radiance:o,color:l}},Fr=t=>Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z),ho=t=>!Number.isFinite(t.longitude)||Math.abs(t.longitude)>180?"longitude must be a finite value in degrees within [-180, 180]":!Number.isFinite(t.latitude)||Math.abs(t.latitude)>90?"latitude must be a finite value in degrees within [-90, 90]":!Number.isFinite(t.altitudeMeters)||t.altitudeMeters<lo||t.altitudeMeters>uo?`altitudeMeters must be within [${lo}, ${uo}]`:null,Nf=(t,e,r)=>{if(!Number.isFinite(t.getTime()))return"instant must be a valid Date";const n=ho(e);if(n)return`observer ${n}`;if(!r)return null;const i=ho(r.observer);return i?`sky reference observer ${i}`:Fr(r.scenePosition)?null:"sky reference scenePosition must contain finite metre coordinates"},kc=t=>{if(!Fr(t.directionToSunECEF))return"sun direction contains a non-finite component";if(Math.abs(t.directionToSunECEF.length()-1)>1e-6)return"sun direction is not normalized";if(!t.ecefToSceneMatrix.elements.every(Number.isFinite))return"ECEF-to-scene matrix contains a non-finite component";const e=t.ecefToSceneMatrix.elements,r=[new _(e[0],e[4],e[8]),new _(e[1],e[5],e[9]),new _(e[2],e[6],e[10])];if(r.some(s=>Math.abs(s.length()-1)>1e-6)||Math.abs(r[0].dot(r[1]))>1e-6||Math.abs(r[0].dot(r[2]))>1e-6||Math.abs(r[1].dot(r[2]))>1e-6||Math.abs(e[3])>1e-12||Math.abs(e[7])>1e-12||Math.abs(e[11])>1e-12||Math.abs(e[12])>1e-12||Math.abs(e[13])>1e-12||Math.abs(e[14])>1e-12||Math.abs(e[15]-1)>1e-12)return"ECEF-to-scene matrix is not an affine orthonormal rotation";const n=t.ecefToSceneMatrix.determinant();if(!Number.isFinite(n)||Math.abs(n-1)>1e-6)return"ECEF-to-scene matrix is not a proper orthonormal rotation";if(!Fr(t.ellipsoidCenterECEF))return"ellipsoid center contains a non-finite component";const i=t.ellipsoidCenterECEF.length();return i<bf||i>Rf?"ellipsoid center is outside the plausible WGS84 distance range":null},Pf=t=>{var r;const e=kc(t.skyFrame);return e||(Fr(t.directionToSun)?Math.abs(t.directionToSun.length()-1)>1e-6?"scene sun direction is not normalized":![t.color.r,t.color.g,t.color.b].every(Number.isFinite)||![t.radiance.r,t.radiance.g,t.radiance.b].every(Number.isFinite)||!Number.isFinite(t.relativeIntensity)||t.relativeIntensity<0||t.relativeIntensity>1||!Number.isFinite(t.azimuthDegrees)||!Number.isFinite(t.elevationDegrees)?"sunlight color, intensity, or angles contain invalid values":(r=t.skyIrradianceCoefficients)!=null&&r.some(n=>!Fr(n))?"sky irradiance contains a non-finite coefficient":null:"scene sun direction contains a non-finite component")},Bi={useTransmittanceLut:!0,useIrradianceLut:!0},Of=({east:t,north:e,up:r})=>new ee().set(t.x,t.y,t.z,0,r.x,r.y,r.z,0,-e.x,-e.y,-e.z,0,0,0,0,1);function ks({longitude:t,latitude:e,altitudeMeters:r}){const n=new dc(us(t),us(e),r).toECEF(),i=new _,s=new _,a=new _;return mt.WGS84.getEastNorthUpVectors(n,i,s,a),{observerECEF:n,east:i,north:s,up:a}}const zc=(t,{east:e,north:r,up:n},i)=>i.set(t.dot(e),t.dot(n),-t.dot(r)).normalize(),Wc=(t,e,r)=>{const n=r?ks(r.observer):e,i=Of(n);r!=null&&r.sceneFromLocal&&i.premultiply(r.sceneFromLocal);const s=i.clone().invert(),a=((r==null?void 0:r.scenePosition)??new _).clone().applyMatrix4(s).sub(n.observerECEF);return{directionToSunECEF:t.clone(),ecefToSceneMatrix:i,ellipsoidCenterECEF:a}},Lf=(t,e,{observerECEF:r,east:n,north:i,up:s})=>t!=null&&t.irradianceTexture?(t.worldToECEFMatrix.makeBasis(n,s,Af.copy(i).negate()).setPosition(r),t.sunDirection.copy(e),t.position.set(0,0,0),t.updateMatrixWorld(!0),t.update(),t.sh.coefficients.map(a=>a.clone())):null,Vc=t=>{const e=pa(Math.asin(Be(t.y,-1,1)));return{azimuthDegrees:(pa(Math.atan2(t.x,-t.z))+360)%360,elevationDegrees:e}},Ff=(t,e)=>{const r=ks(e.observer),n=zc(t.skyFrame.directionToSunECEF,r,new _);return e.sceneFromLocal&&n.transformDirection(e.sceneFromLocal),{...t,directionToSun:n,...Vc(n),skyFrame:Wc(t.skyFrame.directionToSunECEF,r,e)}},Bf=(t,e,r,n=null,i)=>{const s=ks(e),{observerECEF:a,up:o}=s,c=new _(...Il(t)),l=zc(c,s,new _);i!=null&&i.sceneFromLocal&&l.transformDirection(i.sceneFromLocal);const u=Wc(c,s,i),d=Lf(n,c,s),{azimuthDegrees:f,elevationDegrees:g}=Vc(l);if(!r){const C=Math.sqrt(Be(l.y,0,1));return{directionToSun:l,color:co.clone(),relativeIntensity:C,radiance:co.clone().multiplyScalar(C),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:f,elevationDegrees:g,skyFrame:u}}const h=oo(r,a,c,new Fe,{ellipsoid:mt.WGS84,correctAltitude:!0}),S=oo(r,a,o,new Fe,{ellipsoid:mt.WGS84,correctAltitude:!0}),v=Math.max(h.r,h.g,h.b,0),p=Math.max(S.r,S.g,S.b,hs),x=v>hs?h.clone().multiplyScalar(1/v):new Fe(0,0,0);return{directionToSun:l,color:x,relativeIntensity:Be(v/p,0,1),radiance:h,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:f,elevationDegrees:g,skyFrame:u}};class Hf{transmittanceTexture=null;irradianceTexture=null;scatteringTexture=null;skyLightProbe=new gf({ellipsoid:mt.WGS84,correctAltitude:!0});transmittanceLoading=!1;irradianceLoading=!1;scatteringLoading=!1;transmittanceRetryAt=0;irradianceRetryAt=0;scatteringRetryAt=0;disposed=!1;get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(e=Bi){return e.useTransmittanceLut&&this.transmittanceLoading||e.useIrradianceLut&&this.irradianceLoading}ensure(e,r=Bi){if(this.disposed)return;const n=()=>{this.isLoadingFor(r)||e()};r.useTransmittanceLut&&this.ensureTransmittance(n),r.useIrradianceLut&&this.ensureIrradiance(n)}ensureSky(e){if(this.disposed||this.skyReady)return;let r=!1;const n=()=>{!r&&!this.isSkyLoading&&(r=!0,e())};this.ensureTransmittance(n),this.ensureIrradiance(n),this.ensureScattering(n)}ensureTransmittance(e){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new Ii(Tn,Di,{width:Jn,height:ei}).load(`${Ni}/transmittance.bin`,r=>{if(this.transmittanceLoading=!1,this.disposed){r.dispose();return}this.transmittanceRetryAt=0,this.transmittanceTexture=r,e()},void 0,r=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+Fi,console.error("[SHADOW] Takram transmittance LUT failed",r),e())}))}ensureIrradiance(e){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new Ii(Tn,Di,{width:Zn,height:Qn}).load(`${Ni}/irradiance.bin`,r=>{if(this.irradianceLoading=!1,this.disposed){r.dispose();return}this.irradianceRetryAt=0,this.irradianceTexture=r,this.skyLightProbe.irradianceTexture=r,e()},void 0,r=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+Fi,console.error("[SHADOW] Takram irradiance LUT failed",r),e())}))}ensureScattering(e){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new Ii(Cl,Di,{width:Bm,height:Hm,depth:Um}).load(`${Ni}/scattering.bin`,r=>{if(this.scatteringLoading=!1,this.disposed){r.dispose();return}this.scatteringRetryAt=0,this.scatteringTexture=r,e()},void 0,r=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+Fi,console.error("[SHADOW] Takram scattering LUT failed",r),e())}))}evaluate(e,r,n=Bi,i){return Df(Bf(e,r,n.useTransmittanceLut?this.transmittanceTexture:null,n.useIrradianceLut?this.skyLightProbe:null,i),n.sunlightTint??1)}dispose(){var e,r,n;this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,(e=this.transmittanceTexture)==null||e.dispose(),(r=this.irradianceTexture)==null||r.dispose(),(n=this.scatteringTexture)==null||n.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}}const Uf="shadow-simulation-atmospheric-sky",jr=2,Gf=-100,gn="carmaOutputToSrgb",Hi="carmaDisplayExposure",kf=new _,zf=new _;class Wf extends ii{observerScenePosition=new _;hasObserverScenePosition=!1;viewCamera=null;copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;const r=this.uniforms;if(r.cameraPosition.value.copy(this.observerScenePosition),!this.correctAltitude)return;const n=kf.copy(this.observerScenePosition).applyMatrix4(r.worldToECEFMatrix.value);ti(n,this.atmosphere.bottomRadius,this.ellipsoid,r.altitudeCorrection.value)}onBeforeRender(e,r,n,i,s,a){super.onBeforeRender(e,r,this.viewCamera??n,i,s,a)}}const Vf=t=>{t.uniforms.toneMappingExposure=new O(1),t.uniforms[gn]=new O(!1),t.uniforms[Hi]=new O(jr),t.fragmentShader=t.fragmentShader.replace("precision highp sampler3D;",`precision highp sampler3D;

uniform bool ${gn};
uniform float ${Hi};
#include <tonemapping_pars_fragment>

vec4 carmaLinearToSrgb(vec4 value) {
  return vec4(
    mix(
      pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055),
      value.rgb * 12.92,
      vec3(lessThanEqual(value.rgb, vec3(0.0031308)))
    ),
    value.a
  );
}`).replace("vec3 rayDirection = normalize(vRayDirection);",`vec3 rayDirection = normalize(vRayDirection);

  // The actual ground is rendered by streamed Three geometry. Do not let the
  // atmosphere shader add a second ellipsoid/zero-ground backdrop below it.
  // Rays that would hit that synthetic ground sample the tangent atmosphere
  // instead, so missing terrain reveals sky rather than a dark plane.
  if (RayIntersectsGround(
    ATMOSPHERE,
    length(cameraPosition),
    dot(cameraPosition, rayDirection) / length(cameraPosition)
  )) {
    vec3 localUp = normalize(cameraPosition);
    float radius = max(length(cameraPosition), ATMOSPHERE.bottom_radius);
    float tangentMu = -sqrt(max(
      0.0,
      1.0 - ATMOSPHERE.bottom_radius * ATMOSPHERE.bottom_radius / (radius * radius)
    )) + 1e-5;
    vec3 tangent = rayDirection - localUp * dot(rayDirection, localUp);
    if (dot(tangent, tangent) < 1e-8) {
      tangent = normalize(cross(localUp, vec3(1.0, 0.0, 0.0)));
      if (dot(tangent, tangent) < 1e-8) {
        tangent = normalize(cross(localUp, vec3(0.0, 0.0, 1.0)));
      }
    } else {
      tangent = normalize(tangent);
    }
    rayDirection = normalize(
      tangent * sqrt(max(0.0, 1.0 - tangentMu * tangentMu)) +
      localUp * tangentMu
    );
  }`).replace("outputColor.a = 1.0;",`outputColor.rgb *= ${Hi};
  outputColor.a = 1.0;
  if (${gn}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},jf=t=>{const e=new Wf({groundAlbedo:t,moon:!1,side:Vo,sun:!0});Vf(e),e.depthTest=!1,e.depthWrite=!1;const r=new ko;r.setAttribute("position",new Dl([-1,-1,0,3,-1,0,-1,3,0],3));const n=new Br(r,e);return n.name=Uf,n.visible=!1,n.frustumCulled=!1,n.renderOrder=Gf,n.castShadow=!1,n.receiveShadow=!1,n.onBeforeRender=i=>{e.uniforms.toneMappingExposure.value=i.toneMappingExposure,e.uniforms[gn].value=i.getRenderTarget()===null},{mesh:n,update(i,s){return s?kc(i)?!1:(n.visible=!0,e.irradianceTexture=s.irradianceTexture,e.scatteringTexture=s.scatteringTexture,e.transmittanceTexture=s.transmittanceTexture,e.sunDirection.copy(i.directionToSunECEF),e.worldToECEFMatrix.copy(i.ecefToSceneMatrix).invert().setPosition(zf.copy(i.ellipsoidCenterECEF).negate()),!0):(n.visible=!1,!1)},updateViewCamera(i){e.viewCamera=i},updateObserverScenePosition(i){e.observerScenePosition.copy(i),e.hasObserverScenePosition=!0},updateGroundAlbedo(i){e.groundAlbedo.copy(i)},dispose(){r.dispose(),e.dispose()}}},Yf=(t,e,r,n)=>{if(!t)return e;const i=n+t.guardMetersX,s=n+t.guardMetersY,a=f=>r.left-i>=f.left&&r.right+i<=f.right&&r.bottom-s>=f.bottom&&r.top+s<=f.top;if(a(t))return t;const o=t.right-t.left,c=t.top-t.bottom,l=Math.round((r.left+r.right)/2/t.metersPerTexelX)*t.metersPerTexelX,u=Math.round((r.bottom+r.top)/2/t.metersPerTexelY)*t.metersPerTexelY,d={...t,left:l-o/2,right:l+o/2,bottom:u-c/2,top:u+c/2};return a(d)?d:e},$f=t=>{const e=t.receiverTexelMeters!==void 0&&Number.isFinite(t.receiverTexelMeters)&&t.receiverTexelMeters>0?t.receiverTexelMeters:t.metersPerTexel,r=Be(e*1.2/Math.max(.2,t.elevationSine),.05,8),n=Math.max(t.depthRangeMeters,1),i=-Be(e*4/n,Number.EPSILON,.01),s=t.maxReceiverBiasMeters!==void 0&&Number.isFinite(t.maxReceiverBiasMeters)?Math.max(0,t.maxReceiverBiasMeters):1/0,a=t.receiverBiasMeters!==void 0&&Number.isFinite(t.receiverBiasMeters)?Math.max(0,t.receiverBiasMeters):void 0;return{bias:Math.max(a===void 0?i:-a/n,-s/n),normalBias:Math.min(a??r,s)}},Kf=(t,e)=>{const r=t.shadow,n=r.camera,i=r.updateMatrices,s=n.matrixAutoUpdate,a=n.matrixWorldAutoUpdate,o=new ee,c=new ee,l=new ee,u=new ee,d=new _,f=new _(0,1,0);return r.updateMatrices=function(g){n.matrixAutoUpdate=s,n.matrixWorldAutoUpdate=a,i.call(this,g);const h=t.parent;g!==t||!h||!e()||(h.updateWorldMatrix(!0,!1),u.copy(h.matrixWorld).invert(),t.target.getWorldPosition(d).applyMatrix4(u),c.lookAt(t.position,d,f).setPosition(t.position),o.copy(n.matrixWorld),n.matrixWorld.multiplyMatrices(h.matrixWorld,c),n.matrix.copy(n.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.position.setFromMatrixPosition(n.matrixWorld),n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,r.matrix.multiply(o).multiply(n.matrixWorldInverse),l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.getFrustum().setFromProjectionMatrix(l,n.coordinateSystem,n.reversedDepth))},()=>{r.updateMatrices=i,n.matrixAutoUpdate=s,n.matrixWorldAutoUpdate=a}},qf=2048,jc=8192,mo=2,fo=50,Xf=1e4,Zf=.04,Ui=25,Qf=.05,Jf=300,ep=new _(0,1,0),po=(t,e,r=new ee)=>r.lookAt(t,e,ep).setPosition(t).invert(),tp=(t,e)=>{if(t.length===0)return null;const r=t.map(h=>h.clone().applyMatrix4(e)),n=Math.min(...r.map(({x:h})=>h)),i=Math.max(...r.map(({x:h})=>h)),s=Math.min(...r.map(({y:h})=>h)),a=Math.max(...r.map(({y:h})=>h)),o=r.map(({z:h})=>-h),c=Math.max(0,Math.min(...o)),l=Math.max(c+.01,Math.max(...o)),u=(n+i)/2,d=(s+a)/2,f=Math.max((i-n)/2,mo/2),g=Math.max((a-s)/2,mo/2);return{left:u-f,right:u+f,bottom:d-g,top:d+g,near:c,far:l}},rp=(t,e=jc)=>t>=16?e:Math.min(e,qf*Math.sqrt(t));class Yc{constructor(e){this.host=e,this.lights=Array.from({length:1},()=>{const r=new Nl(16777215,0);return r.name="shadow-simulation-sun",r.visible=!1,r.castShadow=!1,r.shadow.camera.name="shadow-simulation-shadow-camera",r.shadow.autoUpdate=!1,r.shadow.radius=0,r.shadow.bias=0,r.shadow.normalBias=Qf,e.add(r,r.target),this.restoreShadowCameras.push(Kf(r,()=>this.mountedShadowCamera)),r})}lights;softSun=!1;lastSoftFit=null;maxShadowMapSize=jc;mapAllocation=null;disposed=!1;mountedShadowCamera=!1;restoreShadowCameras=[];retainedRaster=null;setMaxShadowMapSize(e){if(!Number.isFinite(e)||e<=0)return;const r=Math.max(256,Math.floor(e));this.disposed||this.maxShadowMapSize===r||(this.maxShadowMapSize=r)}setSoftSun(e){this.disposed||this.softSun===e||(e||this.restoreSunDiscCenter(),this.softSun=e,e||(this.lastSoftFit=null))}applySunDiscSample(e,r,n=!0){if(this.disposed)return;const i=this.lastSoftFit;if(!i)return;const s=Math.max(1,Math.floor(r)),a=(Math.floor(e)%s+s)%s,{angularRadius:o,tangentA:c,tangentB:l}=Fu(a,s),u=i.tangentA.clone().multiplyScalar(c).addScaledVector(i.tangentB,l).normalize(),d=i.directionToSun.clone().multiplyScalar(Math.cos(o)).addScaledVector(u,Math.sin(o)).normalize(),f=this.lights[0],[g,h]=n&&s>1?Bu(a):[0,0],S=f.shadow.camera,v=i.rasterBounds,p=g*(v.right-v.left)/f.shadow.mapSize.x,x=h*(v.top-v.bottom)/f.shadow.mapSize.y;S.left=v.left+p,S.right=v.right+p,S.bottom=v.bottom+x,S.top=v.top+x,S.updateProjectionMatrix(),f.position.copy(d).multiplyScalar(i.lightDistance).add(i.anchorPosition),f.updateMatrixWorld(!0),f.target.updateMatrixWorld(!0),f.shadow.updateMatrices(f),f.shadow.needsUpdate=!0}restoreSunDiscCenter(){if(this.disposed||!this.lastSoftFit)return;const e=this.lastSoftFit,r=this.lights[0],n=r.shadow.camera;n.left=e.rasterBounds.left,n.right=e.rasterBounds.right,n.bottom=e.rasterBounds.bottom,n.top=e.rasterBounds.top,n.updateProjectionMatrix(),r.position.copy(e.directionToSun).multiplyScalar(e.lightDistance).add(e.anchorPosition),r.updateMatrixWorld(!0),r.target.updateMatrixWorld(!0),r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}invalidate(){this.lights[0].shadow.needsUpdate=!0}update({receiverWorldPoints:e,receiverAnchorWorldPosition:r,minimumElevationMeters:n,maximumElevationMeters:i,directionToSun:s,color:a,intensity:o,shadowIntensity:c,quality:l,groundTexelFit:u=!0,stabilizeMapSize:d=!1,mapTexelBudget:f,casterMapTexelBudget:g,groundTexelTargetMeters:h,maxReceiverBiasMeters:S,receiverBiasMeters:v,receiverTexelMeters:p,rasterKey:x,mountedShadowCamera:C=!1}){var Dt,Ie;if(this.disposed)return null;if(this.mountedShadowCamera=C,e.length===0){for(const De of this.lights)De.visible=!1,De.castShadow=!1,De.intensity=0,De.shadow.needsUpdate=!1;return null}const I=s.clone().normalize(),R=Math.max(0,i-n),D=Math.max(Zf,I.y),A=Be((R+Jf)/D+fo,fo,Xf),U=A+R+Ui,E=rp(l,this.maxShadowMapSize),L=Ra(f,Math.floor(E)**2,this.maxShadowMapSize),q=Math.floor(Math.sqrt(L)),V=new Fe(a),P=r.clone(),H=e.reduce((De,dr)=>Math.max(De,dr.distanceTo(r)),0),j=H+U,Y=this.lights[0];Y.position.copy(I).multiplyScalar(j).add(P),Y.target.position.copy(P),Y.updateMatrixWorld(!0),Y.target.updateMatrixWorld(!0),Y.shadow.updateMatrices(Y);const J=tp(e,po(Y.position,Y.target.position));if(!J)return null;const he=Ou(H,I.y,this.softSun?Lr:0),pe=this.softSun?Math.max(Math.tan(Lr)*j,he.planarMeters):0,le={maxMapSize:this.maxShadowMapSize,elevationSine:I.y,sunDiscGuardMeters:pe,groundTexelFit:u,groundTexelTargetMeters:h},Ye=Aa(J,{...le,mapSize:q,mapTexelBudget:L,mapDimensions:d&&((Dt=this.mapAllocation)==null?void 0:Dt.texelBudget)===L&&this.mapAllocation.maxMapSize===this.maxShadowMapSize&&this.mapAllocation.groundTexelFit===u?this.mapAllocation:void 0}),F=JSON.stringify([x,L,this.maxShadowMapSize,u,h,this.softSun]),X=this.retainedRaster,N=x!==void 0&&(X==null?void 0:X.key)===F&&X.anchor.distanceToSquared(P)<1e-18&&X.direction.distanceToSquared(I)<1e-18,G=Yf(N?X.fit:void 0,Ye,J,pe);this.retainedRaster=x===void 0?null:{key:F,anchor:P.clone(),direction:I.clone(),fit:G};const de=Ra(g,L,this.maxShadowMapSize),Me=g===void 0?G:Aa(J,{...le,mapSize:Math.floor(Math.sqrt(de)),mapTexelBudget:de});this.mapAllocation={width:G.mapWidth,height:G.mapHeight,texelBudget:L,maxMapSize:this.maxShadowMapSize,groundTexelFit:u};const ae=Math.max(G.metersPerTexelX,G.metersPerTexelY),Ce=Math.max(G.guardMetersX,G.guardMetersY),ge={left:G.left,right:G.right,bottom:G.bottom,top:G.top,near:Math.max(.01,J.near-he.depthMeters-A-R-Ui),far:Math.max(1,J.far+he.depthMeters+R+Ui)};ge.far=Math.max(ge.near+1,ge.far);const k=new _;Math.abs(I.y)>.99?k.set(1,0,0):k.crossVectors(new _(0,1,0),I).normalize();const ze=new _().crossVectors(I,k),ne=this.lights[0];ne.visible=!0,ne.castShadow=!0,ne.intensity=o,ne.color.copy(V),ne.shadow.intensity=Be(c,0,1),ne.shadow.needsUpdate=!0,(ne.shadow.mapSize.x!==G.mapWidth||ne.shadow.mapSize.y!==G.mapHeight)&&((Ie=ne.shadow.map)==null||Ie.dispose(),ne.shadow.map=null,ne.shadow.mapSize.set(G.mapWidth,G.mapHeight)),ne.position.copy(I).multiplyScalar(j).add(P),ne.target.position.copy(P);const w=$f({metersPerTexel:ae,receiverTexelMeters:p,elevationSine:I.y,depthRangeMeters:ge.far-ge.near,maxReceiverBiasMeters:S,receiverBiasMeters:v});ne.shadow.bias=w.bias,ne.shadow.normalBias=w.normalBias;const gt=ne.shadow.camera;gt.left=ge.left,gt.right=ge.right,gt.bottom=ge.bottom,gt.top=ge.top,gt.near=ge.near,gt.far=ge.far,gt.updateProjectionMatrix(),ne.updateMatrixWorld(!0),ne.target.updateMatrixWorld(!0),ne.shadow.updateMatrices(ne),this.lastSoftFit=this.softSun?{directionToSun:I.clone(),tangentA:k,tangentB:ze,anchorPosition:P.clone(),lightDistance:j,rasterBounds:ge}:null;const $e=Y.shadow.camera;return{sampleCount:1,totalShadowTexels:G.mapWidth*G.mapHeight,mapTexelBudget:h===void 0?L:void 0,casterReachMeters:A,casterMetersPerTexel:[Me.metersPerTexelX,Me.metersPerTexelY],camera:{receiverPointCount:e.length,receiverLeftMeters:J.left,receiverRightMeters:J.right,receiverBottomMeters:J.bottom,receiverTopMeters:J.top,leftMeters:$e.left,rightMeters:$e.right,bottomMeters:$e.bottom,topMeters:$e.top,nearMeters:$e.near,farMeters:$e.far,shadowMapWidth:G.mapWidth,shadowMapHeight:G.mapHeight,viewMatrixElements:[...po(Y.position,Y.target.position).elements],projectionMatrixElements:[...$e.projectionMatrix.elements],guardMeters:Ce,metersPerTexel:ae,metersPerTexelX:G.metersPerTexelX,metersPerTexelY:G.metersPerTexelY,groundTexelWidthMeters:G.groundTexelWidthMeters,groundTexelHeightMeters:G.groundTexelHeightMeters,groundTexelFitLimited:G.groundTexelFitLimited,groundTexelFit:u,groundTexelTargetMeters:h}}}dispose(){var e;if(!this.disposed){this.disposed=!0;for(const r of this.restoreShadowCameras)r();for(const r of this.lights)(e=r.shadow.map)==null||e.dispose(),this.host.remove(r.target,r)}}}const Mt=t=>{var e;(e=t.depthTexture)==null||e.dispose(),t.dispose()},Ht=(t,e)=>t*e*8;class np{entries=new Map;retainedBytes=0;capacityBytes=0;activeVariantIds=null;hits=0;misses=0;get bytes(){return this.retainedBytes}get count(){return this.entries.size}get availableBytes(){return Math.max(0,this.capacityBytes-this.retainedBytes)}has(e){return this.entries.has(e)}setActiveVariants(e){this.activeVariantIds=e}setBudget(e,r){this.capacityBytes=Math.max(0,e-r),this.evictInactive(0);for(const n of this.entries.keys()){if(this.retainedBytes<=this.capacityBytes)break;this.remove(n)}}get(e){const r=this.entries.get(e);return r?this.hits+=1:this.misses+=1,r==null?void 0:r.target}admit(e,r,n,i=r,s={}){var o;if(this.entries.has(e))return!1;const a=Ht(n.width,n.height);return a>this.capacityBytes||(s.evictInactive!==!1&&((o=this.activeVariantIds)!=null&&o.has(i))&&this.evictInactive(a),this.retainedBytes+a>this.capacityBytes)?!1:(this.entries.set(e,{pageId:r,variantId:i,target:n,bytes:a}),this.retainedBytes+=a,!0)}invalidate(e){for(const[r,n]of this.entries)n.pageId===e&&this.remove(r)}clear(){for(const e of this.entries.keys())this.remove(e)}evictInactive(e){if(this.activeVariantIds)for(const[r,n]of this.entries){if(this.retainedBytes+e<=this.capacityBytes)break;this.activeVariantIds.has(n.variantId)||this.remove(r)}}remove(e){const r=this.entries.get(e);r&&(this.entries.delete(e),this.retainedBytes-=r.bytes,Mt(r.target))}}const ip=16,Gi=4;class sp{constructor(e,r,n,i=4096,s=e){if(this.scene=e,this.renderer=r,this.memoryBudgetBytes=n,this.host=s,!Number.isFinite(n)||!(n>=Ht(64,64)))throw new RangeError("Shadow page budget must fit at least one 64-square page");if(!Number.isFinite(i)||i<64)throw new RangeError("Maximum shadow page size must be finite and at least 64");if(r.shadowMap.type!==vi)throw new Error("Tiled shadow reference requires the shared PCF shadow path");this.maxMapSize=Math.max(64,2**Math.floor(Math.log2(Math.min(i,r.capabilities.maxTextureSize,Math.sqrt(n/8)))))}pages=new Map;activePageIds=new Set;activeSamples=1;prewarmPageIds=new Set;prewarmSamples=1;prewarmRevision=0;prewarmSink=null;prewarmCamera=new Pl([]);cache=new np;scratchBytes=0;depthRenders=0;colorPasses=0;disposed=!1;streamedTarget=null;maxMapSize;setView(e,r,n,i,s,a){if(this.disposed)return;if(this.clearPrewarmView(),![s.directionToSun.x,s.directionToSun.y,s.directionToSun.z].every(Number.isFinite)||s.directionToSun.lengthSq()===0||s.directionToSun.y<=0)throw new RangeError("Tiled shadow reference requires a finite sun direction above the horizon");const o=yd(e,r,n,i);this.activePageIds=new Set(o.map(({id:l})=>l));for(const l of o)this.configurePage(l,s,a);const c=Math.max(32,this.activePageIds.size*2);for(const[l,u]of this.pages){if(this.pages.size<=c)break;this.activePageIds.has(l)||(this.cache.invalidate(l),u.controller.dispose(),this.pages.delete(l))}this.updateActiveVariants(),this.scratchBytes=Math.max(0,...Array.from(this.activePageIds,l=>{const u=this.pages.get(l);return Ht(u.width,u.height)})),this.streamedTarget&&Ht(this.streamedTarget.width,this.streamedTarget.height)>this.scratchBytes&&(Mt(this.streamedTarget),this.streamedTarget=null),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes)}updatePresentation(e){if(this.disposed)return;e.updateMatrixWorld(!0);const r=new ee().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n=new Hr().setFromProjectionMatrix(r),i=new Set;for(const[s,a]of this.pages)n.intersectsBox(a.receiverBounds)&&(a.screenBounds.copy(ac(a.receiverBounds,r)),i.add(s));this.activePageIds=i,this.updateActiveVariants()}get reservedBytes(){return this.scratchBytes+(this.prewarmSink?Gi:0)}setPrewarmView(e,r,n,i,s,a){if(this.clearPrewarmView(),this.disposed)return;if(!Number.isSafeInteger(a)||a<1||a>4096||!(i>0&&Number.isFinite(i))||![n.x,n.y].every(l=>l>0&&Number.isFinite(l))||!s.directionToSun.toArray().every(Number.isFinite)||s.directionToSun.y<=0)throw new RangeError("Invalid shadow prewarm view");const o=new ee().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c=new Set;for(const{id:l,bounds:u}of e){if(c.has(l)||u.isEmpty()||![...u.min.toArray(),...u.max.toArray()].every(Number.isFinite))throw new RangeError("Prewarm cells require unique IDs and finite bounds");c.add(l)}this.prewarmSamples=a;for(const l of e){if(this.prewarmPageIds.size>=ip)break;this.activePageIds.has(l.id)||!this.pages.has(l.id)&&this.pages.size>=Math.max(32,this.activePageIds.size*2)||(this.configurePage({...l,screenBounds:new se,groundTexelTargetMeters:Math.max(1e-9,2*i/oc(l.bounds,o,n))},s),this.prewarmPageIds.add(l.id))}}clearPrewarmView(){this.prewarmPageIds.clear(),this.prewarmRevision+=1}get prewarmPages(){const e=[...this.prewarmPageIds].map(n=>{const i=this.pages.get(n),s=this.countPrewarmSamples(n,i);return{id:n,receiverBounds:i.receiverBounds.clone(),casterBounds:i.casterBounds.clone(),width:i.width,height:i.height,samples:this.prewarmSamples,cachedSamples:s,sampleBudget:s,limited:i.limited,canPrewarm:!1}});let r=this.cache.availableBytes-(this.prewarmSink?0:Gi);for(;r>0;){const n=e.filter(i=>i.sampleBudget<i.samples&&Ht(i.width,i.height)<=r).sort((i,s)=>i.sampleBudget-s.sampleBudget);if(n.length===0)break;for(const i of n){const s=Ht(i.width,i.height);s>r||(i.sampleBudget+=1,r-=s)}}return e.map(n=>({...n,canPrewarm:n.sampleBudget>n.cachedSamples}))}canPrewarm(e){return!this.disposed&&this.prewarmPages.some(r=>r.id===e&&r.canPrewarm)}countPrewarmSamples(e,r){const n=JSON.stringify([e,r.projectionKey,this.prewarmSamples]);let i=0;for(let s=0;s<this.prewarmSamples;s+=1)this.cache.has(JSON.stringify([n,s]))&&(i+=1);return i}prewarmNext(e,r,n={}){var S,v;const i=this.pages.get(r),s=!this.disposed&&this.prewarmPageIds.has(r)&&!!i,a=(p,x=!1)=>{var I;const C=s?this.countPrewarmSamples(r,i):0;return{pageId:r,rendered:p,cachedSamples:C,totalSamples:s?this.prewarmSamples:0,complete:s&&C===this.prewarmSamples,budgetLimited:x,aborted:((I=n.signal)==null?void 0:I.aborted)===!0}};if(!s||(S=n.signal)!=null&&S.aborted)return a(0);const o=this.prewarmRevision,c=i.contentRevision;if(this.renderer.shadowMap.type!==vi)throw new Error("Shadow prewarm requires the shared PCF shadow path");const l=JSON.stringify([r,i.projectionKey,this.prewarmSamples]);let u=0;for(;u<this.prewarmSamples&&this.cache.has(JSON.stringify([l,u]));)u+=1;if(u===this.prewarmSamples)return a(0);if(!this.canPrewarm(r)||Ht(i.width,i.height)+(this.prewarmSink?0:Gi)>this.cache.availableBytes)return a(0,!0);this.prewarmSink||(this.prewarmSink=new Xe(1,1,{depthBuffer:!1}),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes));const f=i.controller.lights[0];this.prewarmSamples===1?i.controller.restoreSunDiscCenter():i.controller.applySunDiscSample(u,this.prewarmSamples),f.shadow.map=null,f.shadow.needsUpdate=!0;const g=f.visible;f.visible=!0,this.prewarmCamera.layers.mask=e.layers.mask,this.prewarmCamera.matrixAutoUpdate=!1,this.prewarmCamera.matrixWorldAutoUpdate=!1,this.prewarmCamera.matrixWorld.copy(e.matrixWorld),this.prewarmCamera.matrixWorldInverse.copy(e.matrixWorldInverse),this.prewarmCamera.projectionMatrix.copy(e.projectionMatrix);let h=0;try{this.renderPrewarmDepth(f);const p=f.shadow.map;p&&(h=1,this.depthRenders+=1,((v=n.signal)!=null&&v.aborted||o!==this.prewarmRevision||c!==i.contentRevision||!this.prewarmPageIds.has(r)||!this.cache.admit(JSON.stringify([l,u]),r,p,l,{evictInactive:!1}))&&Mt(p))}catch(p){throw f.shadow.map&&Mt(f.shadow.map),p}finally{f.visible=g,f.shadow.map=null}return a(h)}renderPrewarmDepth(e){const{renderer:r,scene:n}=this,i=r.getContext(),s=r.getRenderTarget(),a=r.getActiveCubeFace(),o=r.getActiveMipmapLevel(),c=r.getViewport(new se),l=r.getScissor(new se),u=r.getScissorTest(),d=i.getParameter(i.DRAW_FRAMEBUFFER_BINDING),f=i.getParameter(i.READ_FRAMEBUFFER_BINDING),g=new se().fromArray(i.getParameter(i.VIEWPORT)),h=new se().fromArray(i.getParameter(i.SCISSOR_BOX)),S=i.isEnabled(i.SCISSOR_TEST),v=i.isEnabled(i.DEPTH_TEST),p=i.getParameter(i.DEPTH_RANGE),x=i.getParameter(i.DEPTH_WRITEMASK),C=i.getParameter(i.DEPTH_FUNC),I=i.getParameter(i.DEPTH_CLEAR_VALUE),R=i.getParameter(i.COLOR_CLEAR_VALUE),D=i.getParameter(i.COLOR_WRITEMASK),A=r.clippingPlanes,U=r.autoClear,E=n.background,L=r.xr.enabled,q=r.shadowMap.enabled,V=r.shadowMap.autoUpdate,P=r.shadowMap.needsUpdate,H=[];n.traverse(j=>{const Y=j;Y.isLight&&Y.castShadow&&Y!==e&&H.push(Y)});try{r.resetState(),r.autoClear=!1,r.xr.enabled=!1,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!0;for(const j of H)j.castShadow=!1;n.background=null,r.clippingPlanes=A,r.setRenderTarget(this.prewarmSink),i.depthRange(0,1),r.render(n,this.prewarmCamera)}finally{r.clippingPlanes=A,r.autoClear=U,r.xr.enabled=L,r.shadowMap.enabled=q,r.shadowMap.autoUpdate=V,r.shadowMap.needsUpdate=P;for(const j of H)j.castShadow=!0;n.background=E,r.resetState(),r.setRenderTarget(s,a,o),r.setViewport(c),r.setScissor(l),r.setScissorTest(u),r.state.bindFramebuffer(i.DRAW_FRAMEBUFFER,d),r.state.bindFramebuffer(i.READ_FRAMEBUFFER,f),r.state.viewport(g),r.state.scissor(h),r.state.setScissorTest(S),v?r.state.enable(i.DEPTH_TEST):r.state.disable(i.DEPTH_TEST),i.depthRange(p[0],p[1]),i.depthMask(x),i.depthFunc(C),i.clearDepth(I),i.clearColor(R[0],R[1],R[2],R[3]),i.colorMask(D[0],D[1],D[2],D[3])}}configurePage(e,r,n){let i=this.pages.get(e.id);if(!i){const u=new Yc(this.host);u.setMaxShadowMapSize(this.maxMapSize),u.setSoftSun(!0),i={controller:u,projectionKey:"",lightingKey:"",presentationKey:"",corridor:new Le,planes:[],width:0,height:0,limited:!1,screenBounds:e.screenBounds,receiverBounds:e.bounds.clone(),groundTexelTargetMeters:e.groundTexelTargetMeters,casterBounds:new Le,contentRevision:0,casterRevision:null}}this.pages.delete(e.id),this.pages.set(e.id,i);const s=i.controller.update({...r,maxReceiverBiasMeters:n?n(e.bounds,e.groundTexelTargetMeters):r.maxReceiverBiasMeters,receiverWorldPoints:zr(e.bounds),receiverAnchorWorldPosition:e.bounds.getCenter(new _),minimumElevationMeters:e.bounds.min.y,maximumElevationMeters:e.bounds.max.y,quality:4,groundTexelFit:!0,groundTexelTargetMeters:e.groundTexelTargetMeters});if(!s)return;const a=i.controller.lights[0];a.visible=!1;const o=s.camera,c=e.receiverObjectId===void 0?"spatial-partition-v1":"native-object-v1",l=JSON.stringify([c,o.viewMatrixElements,o.projectionMatrixElements,o.shadowMapWidth,o.shadowMapHeight,a.shadow.bias,a.shadow.normalBias,e.bounds.min,e.bounds.max]);i.projectionKey=l,i.lightingKey=JSON.stringify([r.directionToSun,r.shadowIntensity,e.bounds.min,e.bounds.max]),i.presentationKey=JSON.stringify([c,r.directionToSun,r.shadowIntensity,e.bounds.min.x,e.bounds.min.z,e.bounds.max.x,e.bounds.max.z]),i.receiverBounds.copy(e.bounds),i.receiverObjectId=e.receiverObjectId,i.groundTexelTargetMeters=e.groundTexelTargetMeters,i.screenBounds=e.screenBounds,i.width=o.shadowMapWidth,i.height=o.shadowMapHeight,i.limited=(o.groundTexelWidthMeters??1/0)>e.groundTexelTargetMeters*1.001||(o.groundTexelHeightMeters??1/0)>e.groundTexelTargetMeters*1.001,i.casterBounds.copy(Td(e.bounds,r.directionToSun,s.casterReachMeters+e.bounds.getSize(new _).length(),Lr,o.guardMeters)),i.corridor.union(i.casterBounds),i.planes=[new ht(new _(1,0,0),-e.bounds.min.x),new ht(new _(-1,0,0),e.bounds.max.x),new ht(new _(0,0,1),-e.bounds.min.z),new ht(new _(0,0,-1),e.bounds.max.z)]}invalidateCasters(e){const r=e instanceof Le?[e]:e,n=[];for(const[i,s]of this.pages)r.some(a=>s.corridor.intersectsBox(a))&&(s.contentRevision+=1,this.cache.invalidate(i),n.push(i));return n}setCasterRevision(e,r){const n=this.pages.get(e);return!n||r===null||n.casterRevision===r?!1:(n.casterRevision=r,n.contentRevision+=1,this.cache.invalidate(e),!0)}renderSample(e,r,n){this.renderSamples(e,this.activePageIds,r,n)}renderPageSample(e,r,n,i,s){return this.disposed||!this.activePageIds.has(r)?!1:this.renderSamples(e,[r],n,i,s)>0}renderPageColor(e,r){const n=this.pages.get(r);if(this.disposed||!n||!this.activePageIds.has(r))return!1;const{renderer:i,scene:s}=this,a=i.clippingPlanes,o=i.autoClear,c=s.background,l=i.shadowMap.autoUpdate,u=i.shadowMap.needsUpdate;i.autoClear=!1,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!1,i.clippingPlanes=[...a,...n.planes],s.background=null;try{const d=Pa(s,n.receiverObjectId,i,e,"color-only");return d&&(this.colorPasses+=1),d}finally{i.clippingPlanes=a,i.autoClear=o,i.shadowMap.autoUpdate=l,i.shadowMap.needsUpdate=u,s.background=c}}get accumulationPages(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e),n=r.controller.lights[0];return{id:e,receiverObjectId:r.receiverObjectId,contentKey:JSON.stringify([r.lightingKey,r.contentRevision]),casterRevision:r.casterRevision,presentationKey:r.presentationKey,revision:JSON.stringify([r.projectionKey,r.contentRevision,n.color.toArray(),n.intensity,n.shadow.intensity]),screenBounds:r.screenBounds.clone(),receiverBounds:r.receiverBounds.clone(),groundTexelTargetMeters:r.groundTexelTargetMeters}})}areCastersReady(e,r){const n=this.pages.get(e);return!!(n&&r(n.casterBounds))}getPageGeometry(e){const r=this.pages.get(e);return r?{casterBounds:r.casterBounds.clone(),receiverBounds:r.receiverBounds.clone(),width:r.width,height:r.height,projectionKey:r.projectionKey}:null}get supportsOpaqueAccumulation(){let e=!0;return this.scene.traverseVisible(r=>{const n=r;if(!(!n.isMesh||!n.receiveShadow))for(const i of Array.isArray(n.material)?n.material:[n.material])i.visible&&(i.transparent||!i.depthWrite||!i.depthTest)&&(e=!1)}),e}renderSamples(e,r,n,i,s){if(this.disposed)return 0;if(this.renderer.shadowMap.type!==vi)throw new Error("Shadow page cache must be recreated after changing the depth/filter format");if(!Number.isInteger(i)||i<1||!Number.isInteger(n)||n<0||n>=i)throw new RangeError("Shadow sample must lie within its finite-disc sequence");i!==this.activeSamples&&(this.activeSamples=i,this.updateActiveVariants());const{renderer:a,scene:o}=this,c=a.clippingPlanes,l=a.autoClear,u=o.background,d=a.getRenderTarget(),f=d==null?void 0:d.scissor.clone(),g=d==null?void 0:d.scissorTest;let h=0;a.autoClear=!1,o.background=null;try{for(const S of r){const v=this.pages.get(S),p=v.controller.lights[0];i===1?v.controller.restoreSunDiscCenter():v.controller.applySunDiscSample(n,i);const x=JSON.stringify([S,v.projectionKey,i]),C=JSON.stringify([x,n]),I=this.cache.get(C);if(!I&&this.streamedTarget&&(this.streamedTarget.width!==v.width||this.streamedTarget.height!==v.height)&&(Mt(this.streamedTarget),this.streamedTarget=null),p.shadow.map=I??this.streamedTarget,I||(this.streamedTarget=null),p.shadow.needsUpdate=!I,p.visible=!0,a.clippingPlanes=[...c,...v.planes],d){const{x:R,y:D,z:A,w:U}=s??v.screenBounds,E=Math.floor(R*d.width),L=Math.floor(D*d.height);d.scissor.set(E,L,Math.ceil((R+A)*d.width)-E,Math.ceil((D+U)*d.height)-L),d.scissorTest=!0,a.setRenderTarget(d)}try{if(Pa(o,v.receiverObjectId,a,e)&&(this.colorPasses+=1,h+=1),!I&&p.shadow.map){this.depthRenders+=1;const D=p.shadow.map;this.cache.admit(C,S,D,x)||(this.streamedTarget=D)}}catch(R){throw!I&&p.shadow.map&&Mt(p.shadow.map),R}finally{p.visible=!1,p.shadow.map=null}}}finally{a.clippingPlanes=c,a.autoClear=l,o.background=u,d&&f&&(d.scissor.copy(f),d.scissorTest=g??!1,a.setRenderTarget(d))}return h}get stats(){const e=[...this.activePageIds].map(r=>this.pages.get(r));return{pages:e.length,cachedSamplePages:this.cache.count,cacheBytes:this.cache.bytes,scratchBytes:this.reservedBytes,hits:this.cache.hits,misses:this.cache.misses,depthRenders:this.depthRenders,colorPasses:this.colorPasses,limitedPages:e.filter(r=>r.limited).length,dimensions:e.map(r=>`${r.width}×${r.height}`)}}clearCache(){this.cache.clear();for(const e of this.pages.values())e.contentRevision+=1}updateActiveVariants(){this.cache.setActiveVariants(new Set([...this.activePageIds].flatMap(e=>[...new Set([1,this.activeSamples])].map(r=>JSON.stringify([e,this.pages.get(e).projectionKey,r])))))}get pageLevels(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e);return{id:e,level:Math.max(0,Math.round(Math.log2(this.maxMapSize/Math.max(r.width,r.height)))),width:r.width,height:r.height}})}dispose(){var e;if(!this.disposed){this.disposed=!0,this.cache.clear(),this.streamedTarget&&Mt(this.streamedTarget),this.streamedTarget=null,(e=this.prewarmSink)==null||e.dispose(),this.prewarmSink=null,this.clearPrewarmView(),this.scratchBytes=0;for(const r of this.pages.values())r.controller.dispose();this.pages.clear(),this.activePageIds.clear()}}}const ap=async({pages:t,signal:e,prepare:r,render:n,yieldToInput:i})=>{let s=0,a=0,o=0,c=!1;try{for(const l of t){if(e.aborted)break;if(l.cachedSamples>=l.samples){s+=1;continue}if(!l.canPrewarm){c=!0;continue}if(await i(e),e.aborted)break;const u=await r(l,e);try{if(e.aborted)break;if(!u.covered||!u.isCurrent()){a+=1;continue}const d=Math.min(l.samples,l.sampleBudget);d<l.samples&&(c=!0);for(let f=l.cachedSamples;f<d&&(await i(e),!(e.aborted||!u.isCurrent()));f+=1){const g=n(l.id,u.group,e);if(o+=g.rendered,g.complete){s+=1;break}if(g.budgetLimited){c=!0;break}if(g.aborted||!g.rendered)break}}finally{u.dispose()}}}catch(l){if(!e.aborted)throw l}return{offered:t.length,completed:s,skippedCoverage:a,renderedSamples:o,budgetLimited:c,aborted:e.aborted}},op=t=>{const e=globalThis.scheduler;return e!=null&&e.postTask?e.postTask(()=>{},{priority:"background",delay:0,signal:t}):Promise.reject(new Error("Background scheduler unavailable"))},cp=({getRequest:t})=>{let e=!1,r=null,n=null,i=!1;const s=()=>{i=!1,n==null||n.abort()},a=()=>{if(!e){if(n){i=!0;return}try{const o=globalThis.scheduler;if(typeof(o==null?void 0:o.postTask)!="function")return;const c=t();if(!c||c.key===r)return;r=c.key;const l=new AbortController;n=l;let u=!1;const d=()=>{if(n!==l||u)return;n=null;const f=i;i=!1,f&&a()};try{o.postTask(async()=>{if(e||l.signal.aborted)return;const f=t();if(!(!f||f.key!==c.key)){u=!0;try{await f.run(l.signal)}finally{u=!1,d()}}},{priority:"background",delay:150,signal:l.signal}).then(d,d)}catch{d()}}catch{}}};return{onSettled:a,cancel:s,dispose(){e=!0,s()}}},$c=(t,e,r)=>JSON.stringify([t.matrixWorldInverse.elements,t.projectionMatrix.elements,e,r]),lp=(t,e)=>{if(!Number.isFinite(e)||e<t.length*8)throw new RangeError("Capture budget must fit at least one scalar/depth pixel per page");const r=[...t].sort((i,s)=>i.id<s.id?-1:i.id>s.id?1:0).map(({id:i,plan:s,screenArea:a})=>({id:i,plan:s,width:s.width,height:s.height,weight:2**Math.floor(Math.log2(Math.max(1/65536,Math.min(1,a))))}));let n=r.reduce((i,s)=>i+s.width*s.height,0);for(;n*8>e;){let i;for(const a of r)a.width===1&&a.height===1||(!i||a.width*a.height/a.weight>i.width*i.height/i.weight)&&(i=a);if(!i)break;const s=i.width*i.height;i.width>=i.height&&i.width>1?i.width/=2:i.height/=2,n-=s-i.width*i.height}return new Map(r.map(({id:i,plan:s,width:a,height:o})=>[i,a===s.width&&o===s.height?s:{...s,width:a,height:o,limited:!0,key:$c(s.camera,a,o)}]))},up=(t,e,r)=>{const{groundTexelTargetMeters:n,maximumDimension:i,maximumPixels:s}=r;if(t.isEmpty()||![...t.min.toArray(),...t.max.toArray(),...e.toArray()].every(Number.isFinite)||!(n>0&&Number.isFinite(n))||!(i>=1&&Number.isFinite(i))||!(s>=1&&Number.isFinite(s)))throw new RangeError("Receiver capture requires finite bounds and positive allocation limits");const a=t.getCenter(new _),o=t.getSize(new _).length()*.5,c=Math.max(.001,o*.001),l=new Ss;l.quaternion.copy(e).normalize(),l.position.copy(a).add(new _(0,0,o+c+1).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0);const u=new Le().setFromPoints(zr(t).map(p=>p.applyMatrix4(l.matrixWorldInverse)));l.left=u.min.x-c,l.right=u.max.x+c,l.bottom=u.min.y-c,l.top=u.max.y+c,l.near=Math.max(.001,-u.max.z-c),l.far=Math.max(l.near+.001,-u.min.z+c),l.updateProjectionMatrix();const d=p=>2**Math.ceil(Math.log2(Math.max(1,p/n))),f=d(l.right-l.left),g=d(l.top-l.bottom),h=2**Math.floor(Math.log2(i));let S=Math.min(f,h),v=Math.min(g,h);for(;S*v>s;)S>=v&&S>1?S/=2:v/=2;return{camera:l,width:S,height:v,limited:S<f||v<g,key:$c(l,S,v)}},dp=t=>new Ol().setFromRotationMatrix(new ee().extractRotation(t.matrixWorld)),Pn={namespace:"shadow-corridor-visibility",schema:"visibility-depth-world-basis-v1",maximumPayloadBytes:32*1024**2,maximumRecordBytes:33*1024**2,maximumIdentityCharacters:65536},dn={read:"read",write:"write",writePacked:"write-packed"},qe=t=>{if(!t||!Number.isInteger(t.samples)||t.samples<1||t.samples>4096)return null;const e=[t.source,t.dateTime,t.corridor,t.resolution,t.geometryFingerprint];return e.some(r=>typeof r!="string"||r.length===0)||e.reduce((r,n)=>r+n.length,0)>Pn.maximumIdentityCharacters?null:JSON.stringify([Pn.schema,...e,t.samples])},ki=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(Number.isFinite),Kc=t=>{if(!t||typeof t!="object")return!1;const e=t,r=e.width*e.height;return Number.isSafeInteger(e.width)&&e.width>0&&Number.isSafeInteger(e.height)&&e.height>0&&Number.isSafeInteger(r)&&r*8<=Pn.maximumPayloadBytes&&ki(e.captureMatrix,16)&&ki(e.worldBasis,16)&&ki(e.crop,4)&&e.crop[0]>=0&&e.crop[1]>=0&&e.crop[2]>0&&e.crop[3]>0&&e.crop[0]+e.crop[2]<=1.000001&&e.crop[1]+e.crop[3]<=1.000001},go=t=>{if(!Kc(t))return!1;const e=t,r=e.width*e.height;return e.visibility instanceof Float32Array&&e.visibility.length===r&&e.depth instanceof Float32Array&&e.depth.length===r},hp=t=>{if(!Kc(t))return!1;const e=t;return e.rgba instanceof Float32Array&&e.rgba.length===e.width*e.height*4},Er=64,ms=256*1024**2,zi=ms,mp=128*1024**2,vo=8,So=32*1024**2,fp=4,br=t=>{var e;t.target?((e=t.target.depthTexture)==null||e.dispose(),t.target.dispose()):(t.visibility.dispose(),t.depth.dispose())},pp=(t,e)=>t.elements.every((r,n)=>Number.isFinite(r)&&Math.abs(r-e.elements[n])<=1e-10*Math.max(1,Math.abs(r)));class qc{constructor(e){this.renderer=e,this.copyQuad.frustumCulled=!1,this.copyScene.add(this.copyQuad)}captures=new Map;visiblePageIds=new Set;samples=0;replayCount=0;matchingPages=0;persistence;persistenceGeneration=0;disposed=!1;restoreAttempts=new Set;pendingRestores=new Map;restoreRequests=new Map;pendingWrites=new Map;persistenceOffers=new WeakMap;persistenceAttempted=new WeakSet;persistenceTimer=null;readbackBusy=!1;readbackBytes=0;packMaterial=new nr({uniforms:{visibility:{value:null},depth:{value:null}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D visibility; uniform sampler2D depth; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(visibility, uvCopy).r, texture2D(depth, uvCopy).r, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:pn,toneMapped:!1});materials=new Map;unsupportedMaterials=new WeakSet;captureSupported=!0;contentRevision=0;get revision(){return this.contentRevision}get supportsCapture(){return this.captureSupported}copyScene=new Nr;copyCamera=new On;copyMaterial=new nr({uniforms:{source:{value:null},crop:{value:new se}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D source; uniform vec4 crop; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(source, crop.xy + uvCopy * crop.zw).r, 0.0, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:pn,toneMapped:!1});copyQuad=new Br(new gs(2,2),this.copyMaterial);downsampleMaterial=new nr({uniforms:{source:{value:null},depth:{value:null},texel:{value:new It}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source; uniform sampler2D depth;
      uniform vec2 texel; varying vec2 uvCopy;
      void main() {
        vec2 d = texel * 0.25;
        float visibility = (texture2D(source, uvCopy + d).r
          + texture2D(source, uvCopy - d).r
          + texture2D(source, uvCopy + vec2(d.x, -d.y)).r
          + texture2D(source, uvCopy + vec2(-d.x, d.y)).r) * 0.25;
        gl_FragColor = vec4(visibility, 0.0, 0.0, 1.0);
        gl_FragDepth = texture2D(depth, uvCopy).r;
      }`,depthTest:!0,depthFunc:jo,depthWrite:!0,blending:pn,toneMapped:!1});uniforms={carmaCaptureVisibility:{value:!1},carmaRetainedEnabled:{value:!1},carmaRetainedColor:{value:null},carmaRetainedDepth:{value:null},carmaRetainedMatrix:{value:new ee},carmaRetainedCrop:{value:new se(0,0,1,1)},carmaRetainedCount:{value:0},carmaRetainedBounds:{value:Array.from({length:Er},()=>new se)}};get memoryBytes(){return[...this.captures.values()].reduce((e,r)=>e+r.bytes,this.readbackBytes)}getCapturedSize(e){const r=this.captures.get(e);return r?{width:r.width,height:r.height,samples:r.samples}:null}get stats(){return{pages:this.captures.size,samples:this.samples,matchingPages:this.matchingPages,replays:this.replayCount,bytes:this.memoryBytes}}beginFrame(e=[]){this.matchingPages=0,this.visiblePageIds=new Set(e.map(r=>r.id)),this.schedulePersistence()}has(e,r){var i;const n=this.captures.get(e.id);if(!this.canReplay(e)||(n==null?void 0:n.casterRevision)!==e.casterRevision)return!1;if(n&&n.samples>1&&n.samples>=r&&e.captureSize&&e.presentationKey&&n.crop.x===0&&n.crop.y===0&&n.crop.z===1&&n.crop.w===1)return n.width>=e.captureSize.width&&n.height>=e.captureSize.height;if(n!=null&&n.restored){const s=this.restoreRequests.get(e.id),a=(i=this.persistence)==null?void 0:i.identity(e,r);if(e.ready===!1||!(s!=null&&s.expected)||!a||qe(a)!==n.persistentKey||!pp(n.matrix,s.expected))return!1;const o=e.screenBounds,c=n.crop;if(c.x>o.x+1e-6||c.y>o.y+1e-6||c.x+c.z<o.x+o.z-1e-6||c.y+c.w<o.y+o.w-1e-6)return!1}return(n==null?void 0:n.revision)===(e.contentKey??e.revision)&&n.samples===r}hasAtLeast(e,r){const n=this.captures.get(e.id);return!!(n&&n.samples>=r&&this.has(e,n.samples))}downsample(e,r,n){var v;if(!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1)return!1;const i=this.captures.get(e.id);if(!i||!this.canReplay(e))return!1;const s=Math.max(r,Math.ceil(i.width/2)),a=Math.max(n,Math.ceil(i.height/2));if(s>i.width||a>i.height||s*a>=i.width*i.height)return!1;const o=new Xe(s,a,{type:xt,format:tr,minFilter:Ne,magFilter:Ne,depthTexture:new sr(s,a,Gt),samples:0}),c=this.renderer,l=c.getRenderTarget(),u=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),f=c.getViewport(new se),g=c.getScissor(new se),h=c.getScissorTest(),S=c.autoClear;try{c.initRenderTarget(o),this.downsampleMaterial.uniforms.source.value=i.visibility,this.downsampleMaterial.uniforms.depth.value=i.depth,this.downsampleMaterial.uniforms.texel.value.set(1/s,1/a),this.copyQuad.material=this.downsampleMaterial,c.autoClear=!1,c.setRenderTarget(o),c.setViewport(new se(0,0,s,a)),c.setScissorTest(!1),c.render(this.copyScene,this.copyCamera)}catch(p){throw(v=o.depthTexture)==null||v.dispose(),o.dispose(),p}finally{this.copyQuad.material=this.copyMaterial,c.setRenderTarget(l,u,d),c.setViewport(f),c.setScissor(g),c.setScissorTest(h),c.autoClear=S}return this.captures.set(e.id,{...i,target:o,visibility:o.texture,depth:o.depthTexture,width:s,height:a,bytes:s*a*8}),this.pendingWrites.delete(e.id),br(i),this.contentRevision+=1,!0}isRestorePending(e,r){var s;const n=this.pendingRestores.get(e.id);if(!n||n.samples!==r)return!1;const i=(s=this.persistence)==null?void 0:s.identity(e,r);return!!(i&&qe(i)===n.key)}setPersistence(e){this.persistence!==e&&(this.cancelPendingPersistence(),this.persistence=e)}cancelPendingPersistence(){var e;(e=this.persistence)==null||e.cache.cancelPending(),this.persistenceGeneration+=1,this.restoreAttempts.clear(),this.pendingRestores.clear(),this.restoreRequests.clear(),this.pendingWrites.clear(),this.persistenceOffers=new WeakMap,this.persistenceAttempted=new WeakSet,this.persistenceTimer!==null&&clearTimeout(this.persistenceTimer),this.persistenceTimer=null}beginSolarTransition(){this.cancelPendingPersistence()}canPresent(e){return this.canReplay(e)}prepareRestore(e,r,n){if(this.disposed)return;if(this.restoreRequests.set(e.id,{page:e,samples:r,expected:n==null?void 0:n.clone()}),this.restoreRequests.size>Er*2){for(const l of this.restoreRequests.keys())if(l!==e.id&&!this.visiblePageIds.has(l)){this.restoreRequests.delete(l);break}}const i=this.persistence;if(!(i!=null&&i.cache.enabled)||i.cache.busy||e.ready===!1||this.hasAtLeast(e,r))return;const s=i.identity(e,r),a=s&&qe(s);if(!s||!a||this.restoreAttempts.has(a))return;this.restoreAttempts.add(a),this.restoreAttempts.size>Er*4&&this.restoreAttempts.delete(this.restoreAttempts.values().next().value);const o=this.persistenceGeneration,c=this.captures.get(e.id);this.pendingRestores.set(e.id,{key:a,samples:r}),i.cache.read(s).then(l=>{const u=this.restoreRequests.get(e.id),d=u&&i.identity(u.page,r);if(!l||this.disposed||this.persistenceGeneration!==o||this.persistence!==i||!u||u.page.ready===!1||!d||qe(d)!==a||this.captures.get(e.id)!==c)return;const f=new ee().fromArray(l.worldBasis),g=i.worldBasis();if(!f.elements.every(Number.isFinite)||f.determinant()===0||!g.elements.every(Number.isFinite)||g.determinant()===0)return;const h=new ee().fromArray(l.captureMatrix).multiply(f.invert()).multiply(g),S=[...new Set([l.visibility.buffer,l.depth.buffer])].reduce((C,I)=>C+I.byteLength,0),v=l.width*l.height*vo+S;if(!this.admit(e.id,v))return;const p=new Tn(l.visibility,l.width,l.height,tr,xt),x=new Tn(l.depth,l.width,l.height,tr,xt);for(const C of[p,x])C.minFilter=Ne,C.magFilter=Ne,C.generateMipmaps=!1,C.needsUpdate=!0;c&&br(c),this.captures.delete(e.id),this.captures.set(e.id,{target:null,visibility:p,depth:x,width:l.width,height:l.height,bytes:v,restored:!0,persistentKey:a,persistentIdentity:l.identity,revision:u.page.contentKey??u.page.revision,casterRevision:u.page.casterRevision,presentationKey:u.page.presentationKey??u.page.contentKey??u.page.revision,samples:l.identity.samples,matrix:h,crop:new se().fromArray(l.crop)}),this.samples=l.identity.samples,this.contentRevision+=1}).catch(()=>{}).finally(()=>{var l,u;!this.disposed&&o===this.persistenceGeneration&&(((l=this.pendingRestores.get(e.id))==null?void 0:l.key)===a&&this.pendingRestores.delete(e.id),(u=i.requestRepaint)==null||u.call(i),this.schedulePersistence())})}admit(e,r,n=!1){var a;const i=n?Math.min(((a=this.captures.get(e))==null?void 0:a.bytes)??0,mp):0,s=zi+i;for(const[o,c]of this.captures){if(r+this.memoryBytes<=s)break;o===e||this.visiblePageIds.has(o)||(br(c),this.captures.delete(o),this.contentRevision+=1,this.pendingWrites.delete(o))}return r+this.memoryBytes<=s}publish(e,r,n,i,s){var E;if(!this.captureSupported)return!1;const a=i.screenBounds,o=Math.max(0,Math.floor(a.x*e.width)),c=Math.max(0,Math.floor(a.y*e.height)),l=Math.min(e.width,Math.ceil((a.x+a.z)*e.width)),u=Math.min(e.height,Math.ceil((a.y+a.w)*e.height)),d=l-o,f=u-c,g=d*f*vo;if(d<=0||f<=0||g>zi||!r.depthTexture||!this.admit(i.id,g,!0))return!1;const h=this.renderer,S=h.getRenderTarget(),v=h.getActiveCubeFace(),p=h.getActiveMipmapLevel(),x=h.getViewport(new se),C=h.getScissor(new se),I=h.getScissorTest(),R=h.autoClear,D=new Xe(d,f,{type:xt,format:tr,minFilter:Ne,magFilter:Ne,depthTexture:new sr(d,f,Gt),samples:0});try{h.initRenderTarget(D);const L=new Ll(new It(o,c),new It(l,u));this.copyMaterial.uniforms.source.value=e.texture,this.copyMaterial.uniforms.crop.value.set(o/e.width,c/e.height,d/e.width,f/e.height),h.autoClear=!1,h.setRenderTarget(D),h.setViewport(new se(0,0,d,f)),h.setScissorTest(!1),h.render(this.copyScene,this.copyCamera),h.copyTextureToTexture(r.depthTexture,D.depthTexture,L)}catch(L){throw(E=D.depthTexture)==null||E.dispose(),D.dispose(),L}finally{h.setRenderTarget(S,v,p),h.setViewport(x),h.setScissor(C),h.setScissorTest(I),h.autoClear=R}const A=this.captures.get(i.id);A&&br(A),this.samples=s,this.captures.delete(i.id);const U={target:D,visibility:D.texture,depth:D.depthTexture,width:d,height:f,bytes:g,restored:!1,revision:i.contentKey??i.revision,casterRevision:i.casterRevision,samples:s,presentationKey:i.presentationKey??i.contentKey??i.revision,matrix:new ee().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),crop:new se(o/e.width,c/e.height,d/e.width,f/e.height)};return this.captures.set(i.id,U),this.contentRevision+=1,this.queuePersistence(i,U),!0}queuePersistence(e,r){const n=this.persistence;if(!(n!=null&&n.cache.enabled)||e.ready===!1||this.disposed)return;const i=n.identity(e,r.samples),s=i&&qe(i),a=n.worldBasis();!i||i.samples!==r.samples||!s||!a.elements.every(Number.isFinite)||a.determinant()===0||r.width*r.height*16>So||(this.pendingWrites.delete(e.id),this.persistenceOffers.set(r,{page:e,capture:r,identity:i,key:s,worldBasis:[...a.elements]}),this.schedulePersistence())}schedulePersistence(){var e;if(!(this.disposed||this.persistenceTimer!==null||this.readbackBusy||!((e=this.persistence)!=null&&e.cache.enabled)||this.persistence.cache.busy)){for(const[r,n]of this.pendingWrites)this.captures.get(r)!==n.capture&&this.pendingWrites.delete(r);for(const r of[!0,!1])for(const[n,i]of this.captures){if(this.pendingWrites.size>=fp)break;const s=this.persistenceOffers.get(i);this.visiblePageIds.has(n)===r&&s&&!this.persistenceAttempted.has(i)&&!this.pendingWrites.has(n)&&this.pendingWrites.set(n,s)}this.pendingWrites.size!==0&&(this.persistenceTimer=setTimeout(()=>{this.persistenceTimer=null,this.persistNextCapture()},0))}}persistNextCapture(){var h,S,v;const e=this.persistence;if(this.disposed||this.readbackBusy||!(e!=null&&e.cache.enabled)||e.cache.busy||typeof this.renderer.readRenderTargetPixelsAsync!="function")return;const r=[...this.pendingWrites.entries()].find(([p,x])=>this.captures.get(p)===x.capture);if(!r){this.pendingWrites.clear();return}const[n,i]=r,s=((h=this.restoreRequests.get(n))==null?void 0:h.page)??i.page,a=e.identity(s,i.capture.samples);if(s.ready===!1||!a||qe(a)!==i.key){this.pendingWrites.delete(n),this.persistenceAttempted.add(i.capture),this.schedulePersistence();return}const{capture:o}=i,c=o.width*o.height*16;if(c>So||this.memoryBytes+c*2>zi){this.pendingWrites.delete(n),this.persistenceAttempted.add(o),this.schedulePersistence();return}const l=this.persistenceGeneration,u={target:null,pixels:null,reading:null},d=()=>{const p=this.renderer,x=p.getRenderTarget(),C=p.getActiveCubeFace(),I=p.getActiveMipmapLevel(),R=p.getViewport(new se),D=p.getScissor(new se),A=p.getScissorTest(),U=p.autoClear,E=this.copyQuad.material;try{u.target=new Xe(o.width,o.height,{format:Or,type:xt,depthBuffer:!1,minFilter:Ne,magFilter:Ne}),p.initRenderTarget(u.target),u.pixels=new Float32Array(o.width*o.height*4),this.packMaterial.uniforms.visibility.value=o.visibility,this.packMaterial.uniforms.depth.value=o.depth,this.copyQuad.material=this.packMaterial,p.autoClear=!1,p.setRenderTarget(u.target),p.setViewport(new se(0,0,o.width,o.height)),p.setScissorTest(!1),p.render(this.copyScene,this.copyCamera),u.reading=p.readRenderTargetPixelsAsync(u.target,0,0,o.width,o.height,u.pixels)}finally{this.copyQuad.material=E,p.setRenderTarget(x,C,I),p.setViewport(R),p.setScissor(D),p.setScissorTest(A),p.autoClear=U}};try{if(e.runIdleRender){if(!e.runIdleRender(d)&&!u.target)return}else d()}catch{(S=u.target)==null||S.dispose(),this.pendingWrites.delete(n),this.persistenceAttempted.add(o),this.schedulePersistence();return}if(!u.reading||!u.target||!u.pixels){(v=u.target)==null||v.dispose();return}const f=u.target,g=u.pixels;this.pendingWrites.delete(n),this.persistenceAttempted.add(o),this.readbackBusy=!0,this.readbackBytes=c*2,u.reading.then(async()=>{var C;const p=((C=this.restoreRequests.get(n))==null?void 0:C.page)??i.page,x=e.identity(p,o.samples);this.disposed||l!==this.persistenceGeneration||this.persistence!==e||p.ready===!1||!x||qe(x)!==i.key||await e.cache.writePacked(i.identity,{width:o.width,height:o.height,rgba:g,captureMatrix:[...o.matrix.elements],crop:o.crop.toArray(),worldBasis:i.worldBasis})}).catch(()=>{}).finally(()=>{var p;f.dispose(),this.readbackBusy=!1,this.readbackBytes=0,this.disposed||((p=e.requestRepaint)==null||p.call(e),this.schedulePersistence())})}canReplay(e){var n;const r=this.captures.get(e.id);if(!r||r.presentationKey!==(e.presentationKey??e.contentKey??e.revision))return!1;if(r.restored){const i=(n=this.persistence)==null?void 0:n.identity(e,r.samples),s=r.persistentIdentity;if(e.captureSize&&s)return!!(i&&i.source===s.source&&i.dateTime===s.dateTime&&i.corridor===s.corridor&&i.geometryFingerprint===s.geometryFingerprint&&i.samples===s.samples);if(!i||qe(i)!==r.persistentKey)return!1}return!0}activate(e){const r=this.captures.get(e.id);this.captures.delete(e.id),this.captures.set(e.id,r),this.uniforms.carmaRetainedMatrix.value.copy(r.matrix),this.uniforms.carmaRetainedCrop.value.copy(r.crop),this.uniforms.carmaRetainedColor.value=r.visibility,this.uniforms.carmaRetainedDepth.value=r.depth,this.matchingPages+=1,this.replayCount+=1,this.uniforms.carmaRetainedCount.value=1;const n=e.receiverBounds;this.uniforms.carmaRetainedBounds.value[0].set(n.min.x,n.min.z,n.max.x,n.max.z),this.uniforms.carmaRetainedEnabled.value=!0}renderNative(e,r,n){if(r.length===0)return n(),new Set;this.configureScene(e);const i=new Map(r.filter(u=>u.receiverObjectId!==void 0&&this.canPresent(u)).map(u=>[u.receiverObjectId,u])),s=[],a=new Map;e.traverseVisible(u=>{const d=u;if(!d.isMesh)return;let f;for(let g=d;g&&(f=i.get(g.id),!f);g=g.parent);s.push({mesh:d,page:f});for(const g of Array.isArray(d.material)?d.material:[d.material]){let h=a.get(g);h||a.set(g,h=new Set),h.add(f==null?void 0:f.id)}});const o=new Set;for(const u of a.values())if(!(u.size<2))for(const d of u)d!==void 0&&o.add(d);const c=new Set,l=[];for(const{mesh:u,page:d}of s){const f=u.onBeforeRender,g=d!==void 0&&!o.has(d.id);u.onBeforeRender=(...h)=>{f.call(u,...h),this.uniforms.carmaRetainedEnabled.value=!1,g&&this.activate(d)},g&&c.add(d.id),l.push(()=>{u.onBeforeRender=f})}this.uniforms.carmaRetainedEnabled.value=!1;try{return n(),c}finally{this.uniforms.carmaRetainedEnabled.value=!1;for(const u of l)u()}}render(e,r,n,i){if(!this.canPresent(r))return i();this.configureScene(e),this.activate(r);try{return i()}finally{this.uniforms.carmaRetainedEnabled.value=!1}}capture(e,r){this.captureSupported=!0,this.configureScene(e),this.uniforms.carmaCaptureVisibility.value=!0;try{return r()}finally{this.uniforms.carmaCaptureVisibility.value=!1}}configureScene(e){e.traverseVisible(r=>{const n=r;if(!(!n.isMesh||!n.receiveShadow)){if(n.isInstancedMesh||n.isSkinnedMesh){this.captureSupported=!1;return}for(const i of Array.isArray(n.material)?n.material:[n.material]){if(this.unsupportedMaterials.has(i)&&(this.captureSupported=!1),!(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)||i.transparent){this.captureSupported=!1;continue}this.materials.has(i)||this.configure(i)}}})}configure(e){const r=e.onBeforeCompile,n=e.customProgramCacheKey,i=this.uniforms,s=(l,u)=>{r.call(e,l,u);const d=/getShadow\( directionalShadowMap\[ i \][^;]+?\)/;if(!l.vertexShader.includes("#include <common>")||!l.vertexShader.includes("#include <project_vertex>")||!l.fragmentShader.includes("#include <common>")||!l.fragmentShader.includes("#include <lights_fragment_begin>")||!l.fragmentShader.includes("#include <dithering_fragment>")||!d.test(Zi.lights_fragment_begin)){this.unsupportedMaterials.add(e),this.captureSupported=!1;return}this.unsupportedMaterials.delete(e),Object.assign(l.uniforms,i),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 carmaRetainedMatrix;
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 retainedWorld = modelMatrix * vec4(transformed, 1.0);
vCarmaRetainedClip = carmaRetainedMatrix * retainedWorld;
vCarmaRetainedWorld = retainedWorld.xz;
`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform bool carmaRetainedEnabled;
uniform bool carmaCaptureVisibility;
uniform sampler2D carmaRetainedColor;
uniform sampler2D carmaRetainedDepth;
uniform vec4 carmaRetainedCrop;
uniform int carmaRetainedCount;
uniform vec4 carmaRetainedBounds[${Er}];
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
float carmaRetainedCoverage(float fallbackCoverage) {
  vec3 ndc = vCarmaRetainedClip.xyz / vCarmaRetainedClip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  uv = (uv - carmaRetainedCrop.xy) / carmaRetainedCrop.zw;
  if (!carmaRetainedEnabled || carmaCaptureVisibility || vCarmaRetainedClip.w <= 0.0) return fallbackCoverage;
  bool owned = false;
  for (int i = 0; i < ${Er}; i++) {
    if (i >= carmaRetainedCount) break;
    vec4 b = carmaRetainedBounds[i];
    if (vCarmaRetainedWorld.x >= b.x && vCarmaRetainedWorld.y >= b.y &&
        vCarmaRetainedWorld.x < b.z && vCarmaRetainedWorld.y < b.w) owned = true;
  }
  if (owned && all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0)))) {
    float depth = texture2D(carmaRetainedDepth, uv).r;
    // Depth is only a capture-coverage marker. Per-fragment depth matching
    // rejected valid triangle-edge samples and exposed hard-shadow patches.
    // Baked visibility intentionally survives observer motion; see
    // BAKED-VISIBILITY-20260909 in three/TILED_SHADOW_PAGES.md.
    if (depth < 1.0) {
      return texture2D(carmaRetainedColor, uv).r;
    }
  }
  return fallbackCoverage;
}
`);const f=Zi.lights_fragment_begin.replace(d,g=>`(carmaCapturedCoverage = ${g}, carmaRetainedCoverage(carmaCapturedCoverage))`);l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",`float carmaCapturedCoverage = 1.0;
${f}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (carmaCaptureVisibility) gl_FragColor.rgb = vec3(carmaCapturedCoverage);`)},a=()=>`${n.call(e)}|retained-corridor-visibility-v4`;e.onBeforeCompile=s,e.customProgramCacheKey=a,e.needsUpdate=!0;const o=()=>{e.onBeforeCompile===s&&(e.onBeforeCompile=r),e.customProgramCacheKey===a&&(e.customProgramCacheKey=n),e.removeEventListener("dispose",c),e.needsUpdate=!0},c=()=>{o(),this.materials.delete(e)};e.addEventListener("dispose",c),this.materials.set(e,o)}dispose(){this.disposed=!0,this.setPersistence(void 0);for(const e of this.captures.values())br(e);this.captures.clear(),this.uniforms.carmaRetainedEnabled.value=!1,this.uniforms.carmaRetainedColor.value=null,this.uniforms.carmaRetainedDepth.value=null,this.copyQuad.geometry.dispose(),this.copyMaterial.dispose(),this.downsampleMaterial.dispose(),this.packMaterial.dispose();for(const e of this.materials.values())e();this.materials.clear()}}const Ut=64,vn=512*1024**2,tt={inactive:"inactive",dimensions:"dimensions",budget:"budget",msaa:"msaa",format:"format",receivers:"receivers",pages:"pages",renderer:"renderer",disposed:"disposed"},yo=`
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,gp=`
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tPrevious;
  uniform sampler2D tReference;
  uniform sampler2D tReferenceDepth;
  uniform sampler2D tSample;
  uniform sampler2D tSampleDepth;
  uniform mat4 uInverseViewProjection;
  uniform vec4 uBounds[${Ut}];
  uniform int uBoundsCount;
  uniform bool uRefresh;
  uniform bool uResetAll;
  uniform float uWeights[${Ut}];
  void main() {
    vec4 reference = texture(tReference, vUv);
    float depth = texture(tReferenceDepth, vUv).r;
    if (uResetAll || depth >= 1.0) {
      outColor = reference;
      return;
    }
    vec4 position = uInverseViewProjection * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec2 world = position.xz / position.w;
    bool owned = false;
    float weight = 0.0;
    for (int i = 0; i < ${Ut}; i++) {
      if (i >= uBoundsCount) break;
      vec4 bounds = uBounds[i];
      if (world.x >= bounds.x && world.y >= bounds.y &&
        world.x < bounds.z && world.y < bounds.w) {
        owned = true;
        weight = uWeights[i];
        break;
      }
    }
    vec4 previous = texture(tPrevious, vUv);
    if (!owned) {
      outColor = previous;
    } else if (uRefresh) {
      outColor = reference;
    } else {
      float sampleDepth = texture(tSampleDepth, vUv).r;
      // Screen rectangles overlap. Only the camera's nearest actual surface
      // belongs to this update, never a hidden receiver from another page.
      outColor = abs(sampleDepth - depth) <= 0.000001
        ? mix(previous, texture(tSample, vUv), weight)
        : previous;
    }
  }
`,vp=`
#include <common>
#include <dithering_pars_fragment>
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform bool uOutputDither;
  void main() {
    vec4 color = texture(tColor, vUv);
    if (color.a < 0.004) discard;
    #ifdef TONE_MAPPING
      color.rgb = toneMapping(color.rgb);
    #endif
    outColor = linearToOutputTexel(color);
    #ifdef DITHERING
      if (uOutputDither) outColor.rgb = dithering(outColor.rgb);
    #endif
    gl_FragDepth = texture(tDepth, vUv).r;
  }
`;class Sp{constructor(e,r){this.renderer=e,this.ownsPresentation=r===void 0,this.presentation=r??new qc(e),this.quad.frustumCulled=!1,this.fullscreenScene.add(this.quad)}fullscreenScene=new Nr;fullscreenCamera=new Ss(-1,1,1,-1,0,1);blendMaterial=new nr({glslVersion:Pr,vertexShader:yo,fragmentShader:gp,uniforms:{tPrevious:{value:null},tReference:{value:null},tReferenceDepth:{value:null},tSample:{value:null},tSampleDepth:{value:null},uInverseViewProjection:{value:new ee},uBounds:{value:Array.from({length:Ut},()=>new se)},uBoundsCount:{value:0},uRefresh:{value:!1},uResetAll:{value:!1},uWeights:{value:new Float32Array(Ut).fill(1)}},depthTest:!1,depthWrite:!1,blending:pn});compositeMaterial=new nr({glslVersion:Pr,vertexShader:yo,fragmentShader:vp,uniforms:{tColor:{value:null},tDepth:{value:null},uOutputDither:{value:!1}},dithering:!0,transparent:!0,blending:Lo,depthTest:!0,depthFunc:jo,depthWrite:!0});quad=new Br(new gs(2,2),this.blendMaterial);referenceTarget=null;sampleTarget=null;readTarget=null;writeTarget=null;pages=new Map;stateKey="";targetKey="";cursor=0;totalSamples=1;broken=!1;disposed=!1;allocatedBytes=0;lastFallbackReason=null;presentation;publishedStateKeys=new Map;publicationRetryMs=250;ownsPresentation;get pageProgress(){return[...this.pages].map(([e,r])=>({id:e,samples:r.samples,totalSamples:this.totalSamples,ready:r.page.ready!==!1,published:this.publishedStateKeys.get(e)===JSON.stringify([this.stateKey,r.page.revision])}))}get memoryBytes(){return this.allocatedBytes+this.presentation.memoryBytes}get fallbackReason(){return this.lastFallbackReason}render(e,r,n){var U,E;if(this.disposed)return this.fallback(tt.disposed);if(this.broken)return this.fallback(tt.renderer);if(!n.active)return this.stateKey="",this.lastFallbackReason=tt.inactive,null;const{width:i,height:s,samples:a}=n,o=ws((U=n.options)==null?void 0:U.format),c=((E=n.options)==null?void 0:E.msaaSamples)??Yo.msaaSamples,l=i*s,u=n.visibilityOnly?tr:Or,d=n.visibilityOnly?1:4,f=l*(2*(o.bytesPerPixel*d/4+4)+2*o.accumulationBytesPerPixel*d/4);if(!Number.isInteger(i)||i<1||!Number.isInteger(s)||s<1||!Number.isInteger(a)||a<1||i>this.renderer.capabilities.maxTextureSize||s>this.renderer.capabilities.maxTextureSize)return this.fallback(tt.dimensions);if(n.maxRenderTargetPixels!==void 0&&(!(n.maxRenderTargetPixels>0)||l>n.maxRenderTargetPixels)||f+this.presentation.memoryBytes>vn)return this.fallback(tt.budget);if(o.format!==Or)return this.fallback(tt.format);if(c!==0)return this.fallback(tt.msaa);if(!r.supportsOpaqueAccumulation)return this.fallback(tt.receivers);const g=r.accumulationPages.map(L=>{var q;return{...L,ready:L.ready!==!1&&(((q=n.isPageReady)==null?void 0:q.call(n,L.id))??!0)}});if(g.length===0||g.length>Ut)return this.fallback(tt.pages);this.lastFallbackReason=null;const h=this.renderer,S=h.getRenderTarget(),v=h.getActiveCubeFace(),p=h.getActiveMipmapLevel(),x=h.getClearColor(new Fe),C=h.getClearAlpha(),I=h.autoClear,R=h.getViewport(new se),D=h.getScissor(new se),A=h.getScissorTest();try{h.autoClear=!1;const L=JSON.stringify([i,s,o.type,o.accumulationType,u]);if(this.targetKey!==L){this.releaseTargets();const F={type:o.type,format:u,minFilter:Ne,magFilter:Ne,depthBuffer:!0,samples:0};this.referenceTarget=new Xe(i,s,{...F,depthTexture:new sr(i,s,Gt)}),this.sampleTarget=new Xe(i,s,{...F,depthTexture:new sr(i,s,Gt)});const X={type:o.accumulationType,format:u,minFilter:Ne,magFilter:Ne,depthBuffer:!1};this.readTarget=new Xe(i,s,X),this.writeTarget=new Xe(i,s,X),this.targetKey=L,this.allocatedBytes=f}const q=JSON.stringify([n.viewKey,n.visibilityOnly?0:n.styleEpoch,a,L]),V=this.stateKey!==q,P=new Set(g.map(({id:F})=>F)),H=[...this.pages.values()].filter(({page:F})=>!P.has(F.id)).map(({page:F})=>F),Y=[...V?g:g.filter(F=>{var N;const X=(N=this.pages.get(F.id))==null?void 0:N.page;return(X==null?void 0:X.revision)!==F.revision||(X==null?void 0:X.ready)===!1&&F.ready}),...H].flatMap(F=>[F.screenBounds,...this.pages.has(F.id)?[this.pages.get(F.id).page.screenBounds]:[]]),J=V?g:g.filter(F=>Y.some(X=>this.overlaps(F.screenBounds,X)));this.blendMaterial.uniforms.uInverseViewProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),V&&(this.pages.clear(),this.cursor=0);for(const F of H)this.pages.delete(F.id);for(const F of J)this.publishedStateKeys.delete(F.id);J.length>0&&(this.publicationRetryMs=250),this.cursor%=Math.max(1,g.length);for(const F of g){const X=this.pages.get(F.id);X?X.page=F:this.pages.set(F.id,{page:F,samples:0})}if(this.totalSamples=a,J.length>0||H.length>0){this.clearTarget(this.referenceTarget),r.renderSample(e,0,a),this.blend(J,!0,V,J.map(()=>1));for(const F of J)this.pages.get(F.id).samples=1}else{const F=[...this.pages.values()],X=performance.now(),N=n.maxPagesPerFrame??4,G=Number.isFinite(N)?Math.min(Ut,Math.max(1,Math.floor(N))):4,de=n.maxFrameCpuMilliseconds??4,Me=Number.isFinite(de)?Math.max(0,de):4;let ae=0;do{const Ce=[],ge=this.cursor;for(let k=0;k<F.length;k+=1){const ze=(ge+k)%F.length,ne=F[ze];if(!(ne.samples>=a||ne.page.ready===!1)){if(Ce.length===0&&this.clearTarget(this.sampleTarget),!r.renderPageSample(e,ne.page.id,ne.samples,a))return this.fallback(tt.pages);if(Ce.push(ne),ae+=1,this.cursor=(ze+1)%F.length,ae>=G||performance.now()-X>=Me)break}}if(Ce.length===0)break;this.blend(Ce.map(({page:k})=>k),!1,!1,Ce.map(k=>1/(k.samples+1)));for(const k of Ce)k.samples+=1}while(ae<G&&performance.now()-X<Me)}this.stateKey=q,h.setRenderTarget(S,v,p),h.setViewport(R),h.setScissor(D),h.setScissorTest(A),this.quad.material=this.compositeMaterial;const he=[...this.pages.values()].every(F=>F.samples>=a);this.compositeMaterial.uniforms.tColor.value=he?this.readTarget.texture:this.referenceTarget.texture,this.compositeMaterial.uniforms.tDepth.value=this.referenceTarget.depthTexture,this.compositeMaterial.uniforms.uOutputDither.value=S===null,n.visibilityOnly||h.render(this.fullscreenScene,this.fullscreenCamera);let pe=!1;for(const{page:F,samples:X}of this.pages.values()){if(F.ready===!1||X<a)continue;const N=JSON.stringify([q,F.revision]);if(this.publishedStateKeys.get(F.id)!==N)try{this.presentation.publish(this.readTarget,this.referenceTarget,e,F,a)?this.publishedStateKeys.set(F.id,N):pe=!0}catch(G){pe=!0,console.error("[shadow-simulation] retaining previous corridor capture after copy failure",G)}}for(const F of this.publishedStateKeys.keys())P.has(F)||this.publishedStateKeys.delete(F);const le=[...this.pages.values()].reduce((F,{page:X,samples:N})=>{const G=X.ready!==!1&&this.publishedStateKeys.get(X.id)===JSON.stringify([q,X.revision]);return F+(G?a:Math.min(N,a-1))},0),Ye=pe?this.publicationRetryMs:void 0;return this.publicationRetryMs=pe?Math.min(4e3,this.publicationRetryMs*2):250,{progress:le/(this.pages.size*a),settled:le===this.pages.size*a,...Ye===void 0?{}:{retryAfterMs:Ye},needsRepaint:[...this.pages.values()].some(F=>F.samples<a&&F.page.ready!==!1)}}catch(L){return this.broken=!0,console.error("[shadow-simulation] corridor accumulation failed; using direct rendering",L),this.fallback(tt.renderer)}finally{h.autoClear=I,h.setClearColor(x,C),h.setRenderTarget(S,v,p),h.setViewport(R),h.setScissor(D),h.setScissorTest(A)}}overlaps(e,r){return e.x<=r.x+r.z&&e.x+e.z>=r.x&&e.y<=r.y+r.w&&e.y+e.w>=r.y}clearTarget(e){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1)}blend(e,r,n,i){const s=this.blendMaterial.uniforms;s.tPrevious.value=this.readTarget.texture,s.tReference.value=this.referenceTarget.texture,s.tReferenceDepth.value=this.referenceTarget.depthTexture,s.tSample.value=this.sampleTarget.texture,s.tSampleDepth.value=this.sampleTarget.depthTexture,s.uBoundsCount.value=e.length,e.forEach(({receiverBounds:o},c)=>s.uBounds.value[c].set(o.min.x,o.min.z,o.max.x,o.max.z)),s.uRefresh.value=r,s.uResetAll.value=n,s.uWeights.value.set(i),this.quad.material=this.blendMaterial,this.renderer.setRenderTarget(this.writeTarget),this.renderer.render(this.fullscreenScene,this.fullscreenCamera);const a=this.readTarget;this.readTarget=this.writeTarget,this.writeTarget=a}releaseTargets(){var e;for(const r of[this.referenceTarget,this.sampleTarget,this.readTarget,this.writeTarget])(e=r==null?void 0:r.depthTexture)==null||e.dispose(),r==null||r.dispose();this.referenceTarget=null,this.sampleTarget=null,this.readTarget=null,this.writeTarget=null,this.stateKey="",this.targetKey="",this.allocatedBytes=0,this.pages.clear()}releaseScratch(e=!1){e?(this.stateKey="",this.pages.clear()):this.releaseTargets(),this.publishedStateKeys.clear(),this.cursor=0}fallback(e){return this.lastFallbackReason=e,this.releaseTargets(),null}dispose(){this.disposed||(this.disposed=!0,this.releaseTargets(),this.ownsPresentation&&this.presentation.dispose(),this.quad.geometry.dispose(),this.blendMaterial.dispose(),this.compositeMaterial.dispose())}}const To=2e4;let yp=0;var Oo;class Tp{enabled=Fl((Oo=globalThis.location)==null?void 0:Oo.hostname);reportId=++yp;nextCorridorId=0;labels=new Map;pending=new Map;timer;context;observe(e,r){var s;if(!this.enabled)return;const n=performance.now();for(const{id:a}of e)this.labels.has(a)||this.labels.set(a,`C${this.reportId}.${++this.nextCorridorId}`);this.context={total:e.length,ready:e.filter(a=>a.ready).length,completed:e.filter(a=>a.published).length,samples:e.reduce((a,o)=>a+o.samples,0),activeId:r.activeId?this.labels.get(r.activeId):null,memoryBytes:r.memoryBytes,fallbackReason:r.fallbackReason,publicationRetries:(s=r.publicationRetries)==null?void 0:s.map(([a,o])=>({id:this.labels.get(a),attempts:o.attempts,retryInMs:Math.max(0,Math.round(o.retryAt-n))}))};const i=new Set(e.map(({id:a})=>a));for(const a of this.pending.keys())i.has(a)||this.pending.delete(a);for(const a of this.labels.keys())i.has(a)||this.labels.delete(a);for(const a of e){if(a.published){this.pending.delete(a.id);continue}const o=this.pending.get(a.id),c=!o||a.samples>o.progress.samples;this.pending.set(a.id,{progress:a,advancedAt:c?n:o.advancedAt,reported:c?!1:o.reported})}this.schedule()}pause(){clearTimeout(this.timer),this.timer=void 0,this.pending.clear()}schedule(){if(this.timer!==void 0)return;let e=1/0;for(const r of this.pending.values())r.reported||(e=Math.min(e,r.advancedAt+To));Number.isFinite(e)&&(this.timer=setTimeout(()=>{var i;this.timer=void 0;const r=performance.now(),n=[];for(const s of this.pending.values())s.reported||r-s.advancedAt<To||(s.reported=!0,n.push({...s.progress,id:this.labels.get(s.progress.id),file:(i=s.progress.id.match(/\/([^/"\\]+\.b3dm)/))==null?void 0:i[1],stalledMilliseconds:Math.round(r-s.advancedAt),waitingForReadiness:!s.progress.ready}));n.length>0&&console.warn("[shadow-simulation] corridors without progress for 20 seconds",JSON.stringify({corridors:n,scheduler:this.context})),this.schedule()},Math.max(0,e-performance.now())))}}class wp{constructor(e){this.renderer=e,this.presentation=new qc(e),this.scratch=new Sp(e,this.presentation)}presentation;scratch;captures=[];activeId=null;activeCapture=null;cursor=0;samples=1;disposed=!1;watchdog=new Tp;publicationRetries=new Map;restoreOpportunities=new Map;allocationKey="";allocations=new Map;plans=new Map;get memoryBytes(){return this.scratch.memoryBytes}get fallbackReason(){return this.presentation.supportsCapture?this.scratch.fallbackReason:"receivers"}get capturePages(){return this.captures.map(({page:e})=>e)}get pageProgress(){const e=this.scratch.pageProgress;return this.captures.map(({page:r,plan:n,ready:i})=>{const s=i&&this.presentation.has(r,this.samples),a=e.find(({id:o})=>o===r.id);return{id:r.id,samples:s?this.samples:(a==null?void 0:a.samples)??0,totalSamples:this.samples,ready:i,published:s,limited:n.limited,width:n.width,height:n.height}})}updateCaptures(e,r,n,i=!0){var h;const s=dp(e),a=ws((h=n.options)==null?void 0:h.format),o=2*(a.bytesPerPixel/4+4)+2*a.accumulationBytesPerPixel/4+8,c=Math.max(1,Math.floor(Math.min(n.maxRenderTargetPixels??n.width*n.height,vn/2/o))),l=r.accumulationPages.map(S=>{const v=this.plans.get(S.id),p=(v==null?void 0:v.orientation)??s,x={groundTexelTargetMeters:S.groundTexelTargetMeters??1,maximumDimension:this.renderer.capabilities.maxTextureSize,maximumPixels:c},C=JSON.stringify([S.receiverBounds.min,S.receiverBounds.max,p.toArray(),x]),I=(v==null?void 0:v.inputs)===C?v.plan:up(S.receiverBounds,p,x);return this.plans.set(S.id,{inputs:C,plan:I,orientation:p}),I.camera.layers.mask=e.layers.mask,{page:S,plan:I}}),u=l.find(({page:S})=>{var v;return this.activeId===S.id&&((v=this.activeCapture)==null?void 0:v.page.id)===S.id&&this.activeCapture.page.contentKey===JSON.stringify([S.contentKey??S.revision,this.activeCapture.plan.key])}),d=u?this.activeCapture.plan:null,f=JSON.stringify(l.map(({page:S,plan:v})=>[S.id,v.key,S.screenBounds.z*S.screenBounds.w]));if(f!==this.allocationKey){const S=new Map(lp(l.filter(({page:v})=>v.id!==(u==null?void 0:u.page.id)).map(({page:v,plan:p})=>({id:v.id,plan:p,screenArea:v.screenBounds.z*v.screenBounds.w})),ms-(d?d.width*d.height*8:0)));u&&d&&S.set(u.page.id,d),this.allocationKey=f,this.allocations=S}this.captures=l.map(({page:S,plan:v})=>{var I;const p=this.allocations.get(S.id)??v,x=JSON.stringify([S.contentKey??S.revision,p.key]),C=(!i||S.ready!==!1)&&(((I=n.isPageReady)==null?void 0:I.call(n,S.id))??!0);return{page:{...S,ready:C,captureKey:JSON.stringify([p.camera.quaternion.toArray(),p.width,p.height]),captureSize:{width:p.width,height:p.height},contentKey:x,revision:x,screenBounds:new se(0,0,1,1)},plan:p,ready:C}});const g=new Set(this.captures.map(({page:S})=>S.id));for(const S of this.plans.keys())g.has(S)||this.plans.delete(S);for(const[S,v]of this.publicationRetries){const p=this.captures.find(({page:x})=>x.id===S);(!p||p.page.contentKey!==v.contentKey)&&this.publicationRetries.delete(S)}this.presentation.beginFrame(this.capturePages);for(const{page:S,plan:v}of this.captures)this.presentation.prepareRestore(S,n.samples,new ee().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse));n.active&&this.reportProgress()}reportProgress(){this.watchdog.enabled&&this.watchdog.observe(this.pageProgress,{activeId:this.activeId,memoryBytes:this.memoryBytes,fallbackReason:this.fallbackReason,publicationRetries:[...this.publicationRetries.entries()]})}yieldForRestore(e,r){if(!this.presentation.isRestorePending(e,r))return!1;const n=JSON.stringify([e.id,r]),i=e.contentKey??e.revision;if(this.restoreOpportunities.get(n)===i)return!1;if(this.restoreOpportunities.set(n,i),this.restoreOpportunities.size>1024){const s=this.restoreOpportunities.keys().next().value;s!==void 0&&this.restoreOpportunities.delete(s)}return!0}render(e,r,n){var f;if(this.disposed)return null;if(!n.active)return this.watchdog.pause(),null;if(this.samples=n.samples,this.updateCaptures(e,r,n),!this.presentation.supportsCapture)return this.scratch.releaseScratch(),this.activeId=null,null;const i=performance.now();let s,a=this.captures.find(({page:g})=>g.id===this.activeId);const o=a&&!a.ready&&this.captures.some(({page:g,ready:h})=>h&&g.id!==(a==null?void 0:a.page.id)&&!this.presentation.has(g,n.samples));if((!a||o||this.presentation.has(a.page,n.samples))&&(this.scratch.releaseScratch(!0),this.activeId=null,a=void 0),a){const g=this.publicationRetries.get(a.page.id);g&&g.retryAt>i&&(s=Math.ceil(g.retryAt-i))}if(!a&&this.captures.length>0)for(let g=0;g<this.captures.length;g+=1){const h=(this.cursor+g)%this.captures.length,S=this.captures[h];if(!S.ready||this.presentation.has(S.page,n.samples)||this.yieldForRestore(S.page,n.samples))continue;const v=this.publicationRetries.get(S.page.id);if(v&&v.retryAt>i){s=Math.min(s??1/0,Math.ceil(v.retryAt-i));continue}a=S,s=void 0,this.activeId=S.page.id,this.activeCapture=S,this.cursor=(h+1)%this.captures.length;break}let c=null;if(a!=null&&a.ready&&s===void 0){this.activeCapture=a;const{page:g,plan:h}=a,S=(v,p,x)=>r.renderPageSample(v,g.id,p,x,g.screenBounds);if(c=this.scratch.render(h.camera,{accumulationPages:[g],supportsOpaqueAccumulation:r.supportsOpaqueAccumulation,renderSample:S,renderPageSample:(v,p,x,C)=>S(v,x,C)},{...n,width:h.width,height:h.height,viewKey:h.key,visibilityOnly:!0,isPageReady:void 0,maxPagesPerFrame:n.maxPagesPerFrame??4}),c!=null&&c.settled)this.publicationRetries.delete(g.id),this.scratch.releaseScratch(!0),this.activeId=null;else if((c==null?void 0:c.retryAfterMs)!==void 0){const v=(((f=this.publicationRetries.get(g.id))==null?void 0:f.attempts)??0)+1;s=Math.max(250,c.retryAfterMs);const p=v>=3;p&&(s=Math.max(1e3,s)),this.publicationRetries.set(g.id,{contentKey:g.contentKey,attempts:p?0:v,retryAt:i+s}),p&&(this.scratch.releaseScratch(),this.activeId=null,this.captures.some(({page:x,ready:C})=>{var I;return C&&x.id!==g.id&&!this.presentation.has(x,n.samples)&&(((I=this.publicationRetries.get(x.id))==null?void 0:I.retryAt)??0)<=i})&&(s=void 0))}if(!c)return null}!this.activeId&&!this.captures.some(({page:g,ready:h})=>h&&!this.presentation.has(g,n.samples))&&this.scratch.releaseScratch();const l=this.pageProgress;this.reportProgress();const u=l.reduce((g,h)=>g+(h.published?n.samples:Math.min(h.samples,n.samples-1)),0),d=l.length*n.samples;return{progress:d>0?u/d:1,settled:d===u,needsRepaint:l.some(g=>g.ready&&!g.published)&&s===void 0,...s===void 0?{}:{retryAfterMs:s}}}renderHard(e,r,n){var D;if(this.disposed||!n.active)return{published:0,needsRepaint:!1};if(this.updateCaptures(e,r,{...n,samples:1},n.isPageReady===void 0),!r.supportsOpaqueAccumulation||!this.presentation.supportsCapture||!this.renderer.extensions.has("EXT_color_buffer_float"))return{published:0,needsRepaint:!1};const i=new Map(this.captures.map(({page:A})=>[A.id,this.presentation.getCapturedSize(A.id)])),s=this.captures.reduce((A,{page:U,plan:E})=>{const L=i.get(U.id);return A+Math.max(E.width*E.height,L?L.width*L.height:0)*8},0)>ms,a=({page:A,plan:U})=>{const E=i.get(A.id);return E?(E.width*E.height-U.width*U.height)*8:0},o=this.captures.filter(({page:A,plan:U,ready:E})=>{if(!E)return!1;const L=i.get(A.id);return this.presentation.hasAtLeast(A,1)&&(!s||!L||L.width*L.height<=U.width*U.height)?!1:!(L&&L.samples>1&&!s&&(L.width!==U.width||L.height!==U.height)&&this.presentation.canReplay(A))});s&&o.sort((A,U)=>a(U)-a(A));const c=o.find(({page:A})=>!this.yieldForRestore(A,1));if(!c)return{published:0,needsRepaint:o.length>0};const{page:l,plan:u}=c;if(s&&this.presentation.hasAtLeast(l,1)&&a(c)>0){const A=i.get(l.id),U=Math.max(u.width,Math.ceil(A.width/2))*Math.max(u.height,Math.ceil(A.height/2))*8;if(this.memoryBytes+U>vn)return{published:0,needsRepaint:!1,retryAfterMs:1e3};try{const E=this.presentation.downsample(l,u.width,u.height);return{published:E?1:0,needsRepaint:E,...E?{}:{retryAfterMs:1e3}}}catch{return{published:0,needsRepaint:!1,retryAfterMs:1e3}}}if(this.memoryBytes+u.width*u.height*16>vn)return{published:0,needsRepaint:!1,retryAfterMs:1e3};const d=this.renderer,f=d.getRenderTarget(),g=d.getActiveCubeFace(),h=d.getActiveMipmapLevel(),S=d.getViewport(new se),v=d.getScissor(new se),p=d.getScissorTest(),x=d.autoClear,C=d.getClearColor(new Fe),I=d.getClearAlpha(),R=new Xe(u.width,u.height,{type:xt,format:tr,minFilter:Ne,magFilter:Ne,samples:0,depthTexture:new sr(u.width,u.height,Gt)});try{d.initRenderTarget(R),d.autoClear=!1,d.setRenderTarget(R),d.setViewport(new se(0,0,u.width,u.height)),d.setScissorTest(!1),d.setClearColor(0,0),d.clear(!0,!0,!1);const U=r.renderPageSample(u.camera,l.id,0,1,l.screenBounds)&&this.presentation.publish(R,R,u.camera,l,1);return{published:U?1:0,needsRepaint:U&&o.length>1,...U?{}:{retryAfterMs:1e3}}}catch(A){return console.warn("[shadow-simulation] retaining completed corridor after hard-stage capture failure",A),{published:0,needsRepaint:!1,retryAfterMs:1e3}}finally{d.setRenderTarget(f,g,h),d.setViewport(S),d.setScissor(v),d.setScissorTest(p),d.setClearColor(C,I),d.autoClear=x,(D=R.depthTexture)==null||D.dispose(),R.dispose()}}pausePending(){this.watchdog.pause()}cancelPending(){this.watchdog.pause(),this.activeId!==null&&this.scratch.releaseScratch(),this.activeId=null,this.publicationRetries.clear(),this.restoreOpportunities.clear()}dispose(){this.disposed||(this.disposed=!0,this.watchdog.pause(),this.scratch.dispose(),this.presentation.dispose(),this.captures=[],this.plans.clear(),this.allocations=new Map,this.publicationRetries.clear(),this.restoreOpportunities.clear())}}const _p=750,xp=5e3,wo=new Set,Ep=t=>{const e=Bl({assetUrl:t,production:!0});let r=null,n=!1,i=!1,s=0,a=null;const o=()=>{if(r&&(r.onmessage=null,r.onerror=null,r.onmessageerror=null,r.terminate(),r=null),a){const d=a;a=null,clearTimeout(d.timer),d.finish(null)}},c=()=>{i=!0,o()},l=(d,f=[])=>{if(!e||n||i||a||typeof Worker>"u")return Promise.resolve(null);try{return r||(r=new Worker(new URL("https://cismet.github.io/carma-pr-deployments/871/geoportal/assets/shadow-corridor-cache.worker-BqzYLnOC.js",import.meta.url),{type:"module"}),r.onerror=c,r.onmessageerror=c,r.onmessage=g=>{var S;if(!a||((S=g.data)==null?void 0:S.id)!==a.id)return;const h=a;a=null,clearTimeout(h.timer),h.finish(g.data)}),new Promise(g=>{const h=setTimeout(c,d.operation===dn.read?_p:xp);a={id:d.id,timer:h,finish:g};try{r.postMessage(d,f)}catch{c()}})}catch{return c(),Promise.resolve(null)}},u={cancelPending:o,get enabled(){return!!(e&&!n&&!i&&typeof Worker<"u")},get busy(){return a!==null},async read(d){const f=qe(d);if(!f)return null;const g=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:dn.read}),h=g==null?void 0:g.record;return!n&&(h==null?void 0:h.schema)===Pn.schema&&qe(h.identity)===f&&go(h)?h:null},async write(d,f,g){if(!qe(d)||!go(f))return!1;const h=[f.visibility,f.depth];if(h.some(v=>!(v.buffer instanceof ArrayBuffer)||v.byteOffset!==0||v.byteLength!==v.buffer.byteLength))return!1;const S=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:dn.write,capture:f,costs:g},[...new Set(h.map(v=>v.buffer))]);return!n&&(S==null?void 0:S.written)===!0},async writePacked(d,f,g){if(!qe(d)||!hp(f)||!(f.rgba.buffer instanceof ArrayBuffer)||f.rgba.byteOffset!==0||f.rgba.byteLength!==f.rgba.buffer.byteLength)return!1;const h=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:dn.writePacked,capture:f,costs:g},[f.rgba.buffer]);return!n&&(h==null?void 0:h.written)===!0},dispose(){n=!0,o(),wo.delete(u)}};return wo.add(u),u};class bp{constructor(e,r,n){this.scene=e,this.renderer=r,this.host=n,this.frameCache=new Du(r),this.pages=new sp(e,r,n.maximumMapSize**2*8*2,n.maximumMapSize,n.frame),this.accumulation=new wp(r),n.worldBasis&&n.corridorRevision&&n.dateTimeKey&&this.accumulation.presentation.setPersistence({cache:this.persistentCache,identity:(i,s)=>{var u,d,f;const a=this.pages.getPageGeometry(i.id),o=(u=n.dateTimeKey)==null?void 0:u.call(n);if(!a||!o||!i.captureKey)return null;const c=s===1?(d=n.receiverStageError)==null?void 0:d.call(n,i.receiverBounds):void 0,l=(f=n.corridorRevision)==null?void 0:f.call(n,a.casterBounds,c,i.receiverBounds);return l?{source:"shared-scene-corridor-v2",dateTime:o,corridor:i.id,resolution:JSON.stringify([a.width,a.height,i.captureKey]),geometryFingerprint:l,samples:s}:null},worldBasis:n.worldBasis,runIdleRender:n.runIdleRender,requestRepaint:n.requestRepaint})}pages;viewKey="";idleStats=null;accumulation;persistentCache=Ep(import.meta.url);accumulationSettled=!1;viewport=new It(1,1);lastFrame=null;frameCache;presentedPageIds=new Set;casterRevisionsDirty=!0;casterRevisionCursor=0;hardRetryTimer=null;update(e,r,n,i,s=r.renderCamera){this.viewport.copy(r.viewport);const a=JSON.stringify([e.map(({id:o,bounds:c,receiverObjectId:l})=>[o,c.min,c.max,l]),s.projectionMatrix.elements,s.matrixWorldInverse.elements,r.viewport,n,i]);a!==this.viewKey&&(this.pages.setView(e,s,r.viewport,i,n,this.host.receiverBiasLimit),this.viewKey=a,this.casterRevisionsDirty=!0,this.casterRevisionCursor=0)}updatePresentation(e,r=e.renderCamera){this.viewport.copy(e.viewport),this.pages.updatePresentation(r)}invalidateContent(e){(e==null?void 0:e.length)!==0&&(this.casterRevisionsDirty=!0,this.casterRevisionCursor=0,this.frameCache.invalidate(),e?e.length>0&&this.pages.invalidateCasters(e):this.pages.clearCache())}async prewarm({cells:e,frame:r,lighting:n,targetPixels:i,samples:s,prepare:a,signal:o,yieldToInput:c=op,planningCamera:l}){if(o.aborted)return null;this.idleStats=null,this.pages.setPrewarmView(e,l??r.renderCamera,r.viewport,i,n,s);try{return this.idleStats=await ap({pages:this.pages.prewarmPages,signal:o,prepare:a,yieldToInput:c,render:(u,d,f)=>{if(d!=null&&d.parent)throw new Error("Idle caster lease must own an unmounted group");const g=this.host.light.visible;this.host.light.visible=!1,d&&this.scene.add(d);try{let h=null;const S=()=>{h=this.pages.prewarmNext(r.renderCamera,u,{signal:f})};return this.host.runIdleRender?this.host.runIdleRender(S):S(),h??{pageId:u,rendered:0,cachedSamples:0,totalSamples:s,complete:!1,budgetLimited:!1,aborted:!0}}finally{d&&this.scene.remove(d),this.host.light.visible=g}}}),this.idleStats}finally{this.pages.clearPrewarmView()}}renderProgressive(e,r){if(this.lastFrame=r,!r.active)return this.pausePending(),null;if(this.pages.accumulationPages.length===0)return this.accumulationSettled=!1,null;const n=this.renderWithHost(e,()=>{const a=this.captureHard(e);if(this.casterRevisionsDirty&&this.host.corridorRevision)return null;const o=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.render(e,this.pages,{...r,visibilityOnly:!0,maxPagesPerFrame:Math.min(r.samples,64),maxFrameCpuMilliseconds:r.maxFrameCpuMilliseconds??2,isPageReady:c=>this.isPageReady(c,!1)}));return o&&this.renderContent(e,null,r.samples),o&&{...o,settled:o.settled&&!a.needsRepaint,needsRepaint:o.needsRepaint||a.needsRepaint}});if(!n)return this.accumulationSettled=!1,null;const i="retryAfterMs"in n?n.retryAfterMs:void 0;i!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var a,o;this.hardRetryTimer=null,(o=(a=this.host).requestRepaint)==null||o.call(a)},Math.max(1,i)));const s=n.settled&&!this.accumulationSettled;return this.accumulationSettled=n.settled,{...n,settled:s}}render(e,r,n,i=!0){return this.pages.accumulationPages.length===0?!1:(this.renderWithHost(e,()=>{i&&this.captureHard(e),this.renderContent(e,r,n,!i)}),!0)}cancelPending(e=!1){this.accumulation.cancelPending(),e&&this.accumulation.presentation.beginSolarTransition(),this.pausePending()}pausePending(){this.accumulation.pausePending(),this.hardRetryTimer!==null&&(globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null),this.accumulationSettled=!1}isPageReady(e,r){var i,s;const n=this.pages.getPageGeometry(e);return n?!this.host.isCorridorReady||this.host.isCorridorReady(n.casterBounds,r?(s=(i=this.host).receiverStageError)==null?void 0:s.call(i,n.receiverBounds):void 0,n.receiverBounds):!1}captureHard(e){var n,i,s,a,o,c;if(this.casterRevisionsDirty&&this.host.corridorRevision){const l=this.pages.accumulationPages,u=performance.now();let d=0;for(;this.casterRevisionCursor<l.length;){if(d>=4||d>0&&performance.now()-u>=4)return(i=(n=this.host).requestRepaint)==null||i.call(n),{published:0,needsRepaint:!0};const f=l[this.casterRevisionCursor++];d+=1;const g=this.pages.getPageGeometry(f.id);if(!g)continue;const h=this.host.corridorRevision(g.casterBounds,(a=(s=this.host).receiverStageError)==null?void 0:a.call(s,g.receiverBounds),g.receiverBounds);this.pages.setCasterRevision(f.id,h)&&this.frameCache.invalidate()}this.casterRevisionsDirty=!1,this.casterRevisionCursor=0}const r=this.accumulation.presentation.capture(this.scene,()=>{var l;return this.accumulation.renderHard(e,this.pages,{...this.lastFrame,width:this.viewport.x,height:this.viewport.y,viewKey:this.viewKey,styleEpoch:((l=this.lastFrame)==null?void 0:l.styleEpoch)??0,samples:1,active:!0,isPageReady:u=>this.isPageReady(u,!0)})});return r.needsRepaint&&((c=(o=this.host).requestRepaint)==null||c.call(o)),r.retryAfterMs!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var l,u;this.hardRetryTimer=null,(u=(l=this.host).requestRepaint)==null||u.call(l)},r.retryAfterMs)),r}renderContent(e,r,n,i=!1){var u,d,f,g,h;const s=this.accumulation.capturePages;this.accumulation.presentation.beginFrame(s);const a=s.map(S=>{const v=this.accumulation.presentation.canPresent(S);return{page:S,replay:v,ready:v||(!this.host.corridorRevision||!this.casterRevisionsDirty)&&this.isPageReady(S.id,!0)}});let o=!1;const c=()=>{this.presentedPageIds.clear();const S=this.host.light.visible,v=r===null&&a.some(({replay:p})=>p);this.host.light.visible=!0;try{let p=new Set;r===null?p=this.accumulation.presentation.renderNative(this.scene,a.filter(x=>x.replay).map(x=>x.page),()=>this.renderer.render(this.scene,e)):this.renderer.render(this.scene,e);for(const{page:x,replay:C,ready:I}of a){if(!I)continue;if(p.has(x.id)){this.presentedPageIds.add(x.id);continue}if(r===null&&!C){this.presentedPageIds.add(x.id);continue}if(i&&!C){this.presentedPageIds.add(x.id);continue}const R=i||v&&C;this.host.light.visible=R,this.accumulation.presentation.render(this.scene,x,n,()=>R?this.pages.renderPageColor(e,x.id):this.pages.renderPageSample(e,x.id,r??0,r===null?1:n))?this.presentedPageIds.add(x.id):o=!0}}finally{this.host.light.visible=S}};if((u=this.lastFrame)!=null&&u.active&&r===null&&this.accumulation.presentation.supportsCapture){const S=JSON.stringify([this.viewKey,e.projectionMatrix.elements,e.matrixWorldInverse.elements,e.layers.mask,this.lastFrame.styleEpoch,this.lastFrame.presentationRevision??"",((f=(d=this.host).visualEpoch)==null?void 0:f.call(d))??0,this.accumulation.presentation.revision,a.map(({page:v,replay:p,ready:x})=>[v.id,v.contentKey??v.revision,p,x])]);this.frameCache.render(S,this.lastFrame.width,this.lastFrame.height,c),o&&this.frameCache.invalidate()}else this.frameCache.invalidate(),c();const l=a.filter(({page:S,replay:v})=>this.presentedPageIds.has(S.id)&&(this.accumulation.presentation.hasAtLeast(S,1)||!v&&(r===null||n===1))).map(({page:S})=>S);l.length>0&&((h=(g=this.host).onPresentedPages)==null||h.call(g,l,s))}renderWithHost(e,r){const{renderer:n,host:i}=this,s=i.light.visible,a=i.sky.visible,o=i.overlay.visible,c=n.autoClear;i.light.visible=!1,n.autoClear=!1;try{a&&this.renderHostObject(i.sky,e),i.sky.visible=!1,i.overlay.visible=!1;const l=r();return l!==null&&o&&(i.overlay.visible=!0,this.renderHostObject(i.overlay,e)),l}finally{n.autoClear=c,i.light.visible=s,i.sky.visible=a,i.overlay.visible=o}}renderHostObject(e,r){const n=this.scene.children.filter(i=>i!==e&&i.visible);for(const i of n)i.visible=!1;try{this.renderer.render(this.scene,r)}finally{for(const i of n)i.visible=!0}}get pageLevels(){return this.pages.pageLevels}get stats(){return{...this.pages.stats,framePresentation:this.frameCache.stats,corridorAccumulation:{retained:this.accumulation.presentation.stats,pageSamples:this.accumulation.pageProgress,memoryBytes:this.accumulation.memoryBytes,fallbackReason:this.accumulation.fallbackReason},...this.idleStats?{idlePrewarm:this.idleStats}:{},...this.host.auditCorridors?{corridorAudit:this.host.auditCorridors(this.pages.accumulationPages.flatMap(e=>{const r=this.pages.getPageGeometry(e.id);return r?[{id:e.id,casterBounds:r.casterBounds,receiverBounds:r.receiverBounds}]:[]}))}:{}}}dispose(){this.hardRetryTimer!==null&&globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null,this.accumulation.dispose(),this.frameCache.dispose(),this.persistentCache.dispose(),this.pages.dispose()}}function Rp(){const t=new WeakSet;return e=>{let r=!1;for(const n of e)if(!(!n.providesTerrain||!n.hasRenderableContent)&&(r=!0,t.has(n)||n.hasRenderableContent()))return t.add(n),!1;return r}}const Wi=(t,e,r)=>JSON.stringify([t.min.toArray(),t.max.toArray(),e,r==null?void 0:r.min.toArray(),r==null?void 0:r.max.toArray()]),Ap=(t,e)=>{const r=new Map(t.map(s=>[s.id,s])),n=[],i=s=>n.push(new Le(new _(...s.minimum),new _(...s.maximum)));for(const s of e){const a=r.get(s.id);a&&s.minimum.every((c,l)=>c===a.minimum[l])&&s.maximum.every((c,l)=>c===a.maximum[l])||(a&&i(a),i(s)),r.delete(s.id)}for(const s of r.values())i(s);return n},Mp=(t,e,r)=>{const n=new Set(r.map(({id:i})=>i));return t.filter(i=>{if(i.loadReason===ir.SHADOW)return!1;const s=e.filter(({bounds:a})=>i.minimum[0]<a.max.x&&i.maximum[0]>a.min.x&&i.minimum[2]<a.max.z&&i.maximum[2]>a.min.z);return s.length>0&&s.every(({id:a})=>n.has(a))}).map(({id:i})=>i)},Cp=(t,e,r)=>{if(![t,e,r].every(Number.isFinite)||r<=0)throw new RangeError("Invalid shared-scene Mercator basis");return new ee().set(r,0,0,t,0,0,r,e,0,r,0,0,0,0,0,1)},_o=(t,e,r)=>Hl(e.reduce((n,i)=>{if(i.loadReason===ir.SHADOW)return n;const[s,,a]=i.minimum,[o,,c]=i.maximum;return s<t.max.x&&o>t.min.x&&a<t.max.z&&c>t.min.z&&Number.isFinite(i.errorPixels)?Math.max(n,i.errorPixels):n},r),r),Ip=({stageErrorPixels:t,targetErrorPixels:e,groundTexelTargetMeters:r,finalBiasMeters:n,maximumCoarseBiasMeters:i,metersPerPixel:s=0})=>{const a=Math.max(n,Math.min(i,Math.max(0,s)*.1)),o=Math.max(1,Math.min(i/n,t/Math.max(e,.25)));return Math.max(a,Math.min(i,n*o,Math.max(n,r*2)))},Dp=({id:t,casterBounds:e,sunElevationDegrees:r,regions:n,volumes:i})=>{const s=new Set(n.flatMap(u=>u.selectedTileIds)),a=new Map(i.map(u=>[u.id,u])),o=[],c=[];let l=0;for(const u of s){const d=a.get(u);if(!d){o.push(u);continue}d.loadReason===ir.SHADOW&&(l+=1),e.intersectsBox(new Le(new _(...d.minimum),new _(...d.maximum)))||c.push(u)}return{id:t,ready:n.length>0&&n.every(u=>u.ready),selectedTiles:s.size,offscreenTiles:l,reviewCount:r>=10&&s.size>10,nearHorizon:r<10,exactPrismTested:n.length>0&&n.every(u=>u.receiverPrismTested),visitedNodes:n.reduce((u,d)=>u+d.visitedNodes,0),broadPhaseNodes:n.reduce((u,d)=>u+d.broadPhaseNodes,0),rejectedPrismNodes:n.reduce((u,d)=>u+d.rejectedPrismNodes,0),missingPublishedVolumes:o,outsideEnvelope:c,selectedTileIds:[...s].sort()}},Np=1024,Pp=2048,Op=4096,Lp=1e6,Fp=2e6,xo=(t,e=Gl())=>{const r=Math.max(256,Math.floor(t)),n=Ul(e);return n===ga.PHONE?{maxShadowMapSize:Math.min(r,Np),maxAccumulationPixels:Lp}:n===ga.TABLET?{maxShadowMapSize:Math.min(r,Pp),maxAccumulationPixels:Fp}:{maxShadowMapSize:Math.min(r,Op),maxAccumulationPixels:Number.POSITIVE_INFINITY}},Bp=(t,e)=>{if(t===Number.POSITIVE_INFINITY)return t;const r=ws(e.format),n=e.msaaSamples??Yo.msaaSamples,i=2*(r.bytesPerPixel+4)*(1+Math.max(0,n))+3*r.accumulationBytesPerPixel;return Math.min(t,Math.floor(256*1024*1024/i))},Eo=(t,e=_s,r=2560*1440,n=1)=>Math.floor(Math.max(256**2,Math.min(t**2,Ct[e].depthSize**2*(Number.isFinite(r)&&r>0?r/(2560*1440):1)*n**2))),bo=new WeakMap,Hp=t=>{const e=bo.get(t);if(e)return e;const r=t.getContext(),n=r.getInternalformatParameter(r.RENDERBUFFER,r.DEPTH_COMPONENT24,r.SAMPLES),i=a=>[0,...Array.from(r.getInternalformatParameter(r.RENDERBUFFER,a,r.SAMPLES)).filter(o=>n.includes(o))],s={maxTextureSize:t.capabilities.maxTextureSize,maxRenderbufferSize:r.getParameter(r.MAX_RENDERBUFFER_SIZE),hdrSamples:i(r.RGBA16F),sdrSamples:i(r.RGBA8)};return bo.set(t,s),s},Up=(t,e)=>{if(t.shadowBufferFormat===er.HDR_32)return 0;const r=t.shadowMsaaSamples===kl?1/0:t.shadowMsaaSamples;return Math.max(0,...e.filter(n=>Number.isFinite(n)&&n<=r))},bt=new WeakMap,Xc=t=>{let e=bt.get(t);return e||(e={snapshot:null,listeners:new Set,demandListeners:new Set},bt.set(t,e)),e},kg=t=>{var e;return((e=bt.get(t))==null?void 0:e.snapshot)??null},zg=(t,e)=>{const r=Xc(t),n=r.listeners.size===0;if(r.listeners.add(e),n)for(const i of r.demandListeners)i(!0);return()=>{if(!(!r.listeners.delete(e)||r.listeners.size>0)){r.snapshot=null;for(const i of r.demandListeners)i(!1);r.demandListeners.size===0&&bt.delete(t)}}},Gp=(t,e)=>{const r=Xc(t);return r.demandListeners.add(e),r.listeners.size>0&&e(!0),()=>{r.demandListeners.delete(e),r.listeners.size===0&&r.demandListeners.size===0&&bt.delete(t)}},fs=t=>{var e;return(((e=bt.get(t))==null?void 0:e.listeners.size)??0)>0},Wg=(t,e)=>{const r=bt.get(t);if(r!=null&&r.listeners.size){r.snapshot=e;for(const n of r.listeners)n()}},Vi=t=>{const e=bt.get(t);if(e){e.snapshot=null;for(const r of e.listeners)r();e.listeners.size===0&&e.demandListeners.size===0&&bt.delete(t)}};let ps;const Vg=t=>{ps=t},kp=(...t)=>{const[e]=t;let r,n=!1,i=!1,s=null;const a=()=>{if(!(i||!fs(e)))return!r&&ps&&(r=ps(...t)),!r&&!n&&(n=!0,Ur(()=>import("./shadow-projection-debug-publisher-BesUjLT3.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(o=>{i||!fs(e)||(r=o.createShadowProjectionDebugPublisher(...t),r.setSnapshot(s),r.publish())}).catch(o=>{i||console.error("Unable to load shadow diagnostics",o)}).finally(()=>{n=!1})),r};return{publish:()=>{var o;return(o=a())==null?void 0:o.publish()},setSnapshot(o){var c;s=o,(c=a())==null||c.setSnapshot(o)},markStale:()=>{var o;return(o=a())==null?void 0:o.markStale()},reset(){s=null,r==null||r.reset()},dispose(){i=!0,s=null,r==null||r.dispose()}}},Ro=.01,zp=500,ji=1500,Yi=(t=_s)=>({lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:Ct[t].targetFps?1e3/Ct[t].targetFps:0,targetFrameMs:Ct[t].targetFps?1e3/Ct[t].targetFps:0,depthScale:1,trial:null,adaptationBlocked:!1}),$i=(t,e,r,{enabled:n=!0,allowCadenceReduction:i=!0}={})=>{var S,v;if(t.targetFrameMs===0)return t;if(!n)return t.lastFrameMs===null&&t.updateIntervalMs===t.targetFrameMs&&t.depthScale===1&&!t.adaptationBlocked?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:t.targetFrameMs,depthScale:1,trial:null,adaptationBlocked:!1};if(!r||!Number.isFinite(e))return t.lastFrameMs===null?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,depthScale:1,trial:null,adaptationBlocked:!1};const s=t.lastFrameMs===null?0:e-t.lastFrameMs;if(s<=0)return{...t,lastFrameMs:e};const a=t.sampleDurationMs+s,o=t.sampleCount+1;if(a<zp)return{...t,lastFrameMs:e,sampleDurationMs:a,sampleCount:o};const c=a/o,l=t.targetFrameMs;if(t.trial&&c>=t.trial.baselineFrameMs*.95||t.adaptationBlocked)return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,trial:null,adaptationBlocked:!0,updateIntervalMs:((S=t.trial)==null?void 0:S.updateIntervalMs)??t.updateIntervalMs,depthScale:((v=t.trial)==null?void 0:v.depthScale)??t.depthScale};const f=c<l/1.2?t.recoveryDurationMs+a:0,g=i?c>l+Ro?Math.min(l*4,t.updateIntervalMs+l):f>=ji?Math.max(l,t.updateIntervalMs-l):t.updateIntervalMs:l,h=c>l+Ro&&(!i||t.updateIntervalMs>=l*4)?Math.max(.5,t.depthScale-.25):f>=ji?Math.min(1,t.depthScale+.25):t.depthScale;return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:f>=ji?0:f,updateIntervalMs:g,depthScale:h,trial:g>t.updateIntervalMs||h<t.depthScale?{baselineFrameMs:c,updateIntervalMs:t.updateIntervalMs,depthScale:t.depthScale}:null,adaptationBlocked:!1}},Ao=4e3,Zc=(t,e,r)=>{t.updateMatrixWorld(!0),r==null||r.updateMatrixWorld(!0);const n=r?new Hr().setFromProjectionMatrix(new ee().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.coordinateSystem,r.reversedDepth):null;let i=e,s=e;const a=new Le;return t.traverseVisible(o=>{var l,u;const c=o;if(!(c.userData[wn.OVERLAY]||!c.isMesh&&!c.isInstancedMesh||!((u=(l=c.geometry)==null?void 0:l.getAttribute("position"))!=null&&u.count))){for(let d=c;d;d=d.parent)if(d.userData.renderAsOverlay===!0)return;c.geometry.boundingBox||c.geometry.computeBoundingBox(),c.geometry.boundingBox&&(a.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld),!(n&&!n.intersectsBox(a))&&(i=Math.min(i,a.min.y),s=Math.max(s,a.max.y)))}}),[i,s]},Wp=(t,e,r,n)=>{var o;const i=e.filter(c=>c.providesTerrain&&!c.renderAsOverlay).flatMap(c=>{var u;const l=(u=c.getViewElevationRange)==null?void 0:u.call(c,r);return l?[l]:[]});if(i.length>0)return[Math.min(...i.map(c=>c[0])),Math.max(...i.map(c=>c[1]))];let[s,a]=Zc(t,n,r);for(const c of e){if(c.renderAsOverlay)continue;const l=(o=c.getViewElevationRange)==null?void 0:o.call(c,r);l&&(s=Math.min(s,l[0]),a=Math.max(a,l[1]))}return[s,a]},Vp=[[-1,-1],[-1,1],[1,-1],[1,1]],jp=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Yp=(t,e,r,n)=>{t.updateMatrixWorld(!0);const i=Math.min(e,r),s=Math.max(e,r),a=[-1,1].flatMap(c=>Vp.map(([l,u])=>new _(l,u,c).unproject(t))),o=a.filter(c=>c.y>=i&&c.y<=s).map(c=>c.clone());for(const[c,l]of jp){const u=a[c],d=a[l],f=d.y-u.y;if(!(Math.abs(f)<=Number.EPSILON))for(const g of[i,s]){const h=(g-u.y)/f;h<0||h>1||o.push(u.clone().lerp(d,h))}}for(const c of o){const l=c.clone().sub(n),u=Math.hypot(l.x,l.z);if(u<=Ao)continue;const d=Ao/u;l.x*=d,l.z*=d,c.copy(n).add(l)}return o},$p=`
float carmaReceiverPlaneTap(sampler2DShadow map, vec2 uv, vec3 receiver, vec2 gradient) {
  // Clamp the reference plane AND the depth fetch to the same texel centre.
  // CLAMP_TO_EDGE alone only clamps the fetch, creating false self-shadows for
  // sloped receivers whose bilinear footprint crosses the texture boundary.
  vec2 halfTexel = vec2(0.5) / vec2(textureSize(map, 0));
  uv = clamp(uv, halfTexel, vec2(1.0) - halfTexel);
  return texture(map, vec3(uv, receiver.z + dot(gradient, uv - receiver.xy)));
}
float getShadow(sampler2DShadow map, vec2 size, float intensity, float bias, float radius, vec4 coord) {
  if (!carmaReceiverPlaneShadow) return carmaOriginalGetShadow(map, size, intensity, bias, radius, coord);
  vec3 receiver = coord.xyz / coord.w;
  vec3 dx = dFdx(receiver);
  vec3 dy = dFdy(receiver);
  float determinant = dx.x * dy.y - dx.y * dy.x;
  float scale = max(length(dx.xy) * length(dy.xy), 1e-20);
  vec2 gradient = abs(determinant) > scale * 1e-5
    ? vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / determinant
    : vec2(0.0);
  receiver.z += bias;
  if (any(lessThan(receiver.xy, vec2(0.0))) || any(greaterThan(receiver.xy, vec2(1.0))) || receiver.z > 1.0) return 1.0;
  vec2 pixel = receiver.xy * size - 0.5;
  vec2 fraction = fract(pixel);
  vec2 uv = (floor(pixel) + 0.5) / size;
  vec2 stepUV = 1.0 / size;
  float a = carmaReceiverPlaneTap(map, uv, receiver, gradient);
  float b = carmaReceiverPlaneTap(map, uv + vec2(stepUV.x, 0.0), receiver, gradient);
  float c = carmaReceiverPlaneTap(map, uv + vec2(0.0, stepUV.y), receiver, gradient);
  float d = carmaReceiverPlaneTap(map, uv + stepUV, receiver, gradient);
  return mix(1.0, mix(mix(a, b, fraction.x), mix(c, d, fraction.x), fraction.y), intensity);
}
`,Mo="float getShadow( sampler2DShadow shadowMap,",Ki="#elif defined( SHADOWMAP_TYPE_VSM )",Kp=()=>{const t=Zi.shadowmap_pars_fragment;if(!t.includes(Mo)||!t.includes(Ki))throw new Error("Three PCF shader changed; validate receiver-plane shadow integration");return`uniform bool carmaReceiverPlaneShadow;
${t.replace(Mo,"float carmaOriginalGetShadow( sampler2DShadow shadowMap,").replace(Ki,`${$p}
${Ki}`)}`},Co=new WeakMap,Io=(t,e)=>{const r=Co.get(t);if(r)return e!==void 0&&r.value!==e&&(r.value=e,t.needsUpdate=!0),r;const n={value:e??!1},i=t.onBeforeCompile,s=t.customProgramCacheKey(),a=Kp();return t.onBeforeCompile=function(o,c){i.call(this,o,c),o.uniforms.carmaReceiverPlaneShadow=n,o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",a)},t.customProgramCacheKey=()=>`${s}|carma-receiver-plane-pcf-v3|${n.value?"mesh":"stock"}`,t.needsUpdate=!0,Co.set(t,n),n},Qc=(t,e=!1)=>{for(let n=t;n;n=n.parent)if(n.userData.renderAsOverlay===!0){t.castShadow=!1,t.receiveShadow=!1;return}if(t.userData[wn.OVERLAY])return;t.castShadow=t.userData.disableShadowCasting!==!0;const r=Array.isArray(t.material)?t.material:[t.material];t.receiveShadow=r.some(n=>n.visible&&n.colorWrite);for(const n of r)t.userData.isShadowTerrainSurface?Io(n,!0):(n.shadowSide??(n.shadowSide=Vo),Io(n,e))},Qt=(t,e=!1)=>{t.traverseVisible(r=>{const n=r;!n.isMesh&&!n.isInstancedMesh||Qc(n,e)})},qp=t=>t.visible&&t.opacity>0,Xp=(t,e)=>{let r=t;for(;r&&r!==e;){if(!r.visible)return!1;r=r.parent}return(Array.isArray(t.material)?t.material:[t.material]).some(qp)},Do=t=>{t.traverse(e=>{const r=e;if(!r.isMesh&&!r.isInstancedMesh)return;const n=Array.isArray(r.material)?r.material:[r.material];for(const i of n)i.dispose()})},Zp=(t,e)=>{const r=e.uniformColor!==null&&Be(e.uniformColorMix??1,0,1)>=1;t.traverse(n=>{const i=n;if(!i.userData.isBuilding)return;const s=Array.isArray(i.material)?i.material:[i.material];for(const a of s){e.fullOpacity&&(a.opacity=1,a.transparent=!1,a.depthWrite=!0);const o=a;r&&e.uniformColor&&o.color&&(o.color.set(e.uniformColor),o.vertexColors=!1),a.needsUpdate=!0}})},Qp=(t,e,r)=>{var d;const n=(d=e._originMerc)==null?void 0:d.toLngLat();if(!n)return null;const i=new xs;i.name=`shadow-simulation-copy-${e.id}`;const s=new Map;let a=r,o=!1;const c=()=>{for(const[f,g]of s)f.visible=g;s.clear()},l=()=>{if(o)return;c(),Do(i),i.clear(),e.scene.updateMatrixWorld(!0);const f=[];e.scene.traverse(g=>{var S,v;const h=g;!h.isMesh&&!h.isInstancedMesh||(v=(S=h.geometry)==null?void 0:S.getAttribute("position"))!=null&&v.count&&Xp(h,e.scene)&&f.push(h)});for(const g of f){const h=g.clone(!1);h.name=`${g.name||"mesh"}-shadow-simulation-copy`,h.visible=!0,h.matrixAutoUpdate=!1,h.matrix.copy(g.matrixWorld),h.matrixWorldNeedsUpdate=!0,h.material=Array.isArray(g.material)?g.material.map(S=>S.clone()):g.material.clone(),Qc(h),s.set(g,g.visible),g.visible=!1,i.add(h)}i.visible=i.children.length>0,Zp(i,a)},u={id:`shadow-simulation-generic-${e.id}`,originLngLat:[n.lng,n.lat],root:i,update:()=>{},dispose:()=>{o||(o=!0,c(),Do(i),i.clear())}};return l(),i.visible?(t.addRuntime(u),{runtime:u,sync:l,updateBuildingAppearance(f){a=f,l()}}):(u.dispose(),null)},Jc=2500,el=.5,Jp="shadow-simulation-sky-light",eg=t=>{const e=new Le().setFromObject(t.scene);e.isEmpty()?t.center.set(0,0,0):e.getCenter(t.center)},tg=(t,e,r,n)=>{const i=new Yc(e),a=i.lights[0].target,o=new xs;o.visible=!1,o.userData[wn.OVERLAY]=!0;const c=new Wo(void 0,0);c.name=Jp;const l=jf(n);l.mesh.userData[wn.OVERLAY]=!0;const u=new Map;t.traverse(f=>{const g=f;g.isAmbientLight&&u.set(g,g.intensity)});const d={scene:t,frame:e,controller:i,skyLight:c,atmosphericSky:l,ambientLightIntensities:u,lightTarget:a,sunVector:null,sunVectorRoot:o,center:new _,shadowCameraOffsetMeters:Math.max(Jc,r*1.5),shadowAreaMeters:r,sunVectorLengthMeters:r*el,sunVectorVisible:!1,shadowQuality:_s,shadowIntensity:1,directionToSun:new _(0,1,0),sunColor:new Fe(16773848),sunIntensity:jr,receiverWorldPoints:[],minimumElevationMeters:0,maximumElevationMeters:0,dirty:!0};return Qt(t),eg(d),t.add(c),t.add(l.mesh),d},rg=(t,e)=>{t.scene.traverse(n=>{const i=n;i.isAmbientLight&&!t.ambientLightIntensities.has(i)&&t.ambientLightIntensities.set(i,i.intensity)});const r=e.skyIrradianceCoefficients;if((r==null?void 0:r.length)===t.skyLight.sh.coefficients.length){r.forEach((n,i)=>{t.skyLight.sh.coefficients[i].copy(n)}),t.skyLight.intensity=jr;for(const n of t.ambientLightIntensities.keys())n.intensity=0;return}t.skyLight.sh.zero(),t.skyLight.intensity=0;for(const[n,i]of t.ambientLightIntensities)n.intensity=i},No=(t,e,r=16773848,n,i=!0)=>{var a;const s=e.clone().normalize();t.directionToSun.copy(s),t.sunColor.set(r);for(const o of t.controller.lights)o.color.copy(t.sunColor);(a=t.sunVector)==null||a.update(t.center,s,t.sunVectorLengthMeters),t.sunVectorRoot.visible=t.sunVectorVisible&&!!t.sunVector,t.sunIntensity=n??jr;for(const o of t.controller.lights)o.intensity=t.sunIntensity;t.lightTarget.updateMatrixWorld(!0);for(const o of t.controller.lights)o.updateMatrixWorld(!0);i&&(t.controller.invalidate(),t.dirty=!0)},ng=t=>{var e;for(const[r,n]of t.ambientLightIntensities)r.intensity=n;t.scene.remove(t.skyLight),t.scene.remove(t.atmosphericSky.mesh),t.sunVectorRoot.removeFromParent(),(e=t.sunVector)==null||e.dispose(),t.atmosphericSky.dispose(),t.controller.dispose()},ig={[je.STANDARD]:0,[je.HIGH]:1,[je.MAX]:1,[je.ULTRA]:1,[je.EXTREME]:1},sg=128,ag={[je.STANDARD]:0,[je.HIGH]:0,[je.MAX]:1,[je.ULTRA]:2,[je.EXTREME]:3},og=(t,e,r,n)=>{var u,d;const i=t==null?void 0:t.tileManager;if(!t||!i||!Number.isFinite(i.deltaZoom)||!Number.isFinite(i.tileSize)||!i.tileManager)return()=>{};const s={deltaZoom:i.deltaZoom,terrainTileSize:i.tileSize,sourceTileSize:i.tileManager.tileSize,meshSize:t.meshSize,calculateTileZoom:(u=i.tileManager._source)==null?void 0:u.calculateTileZoom},o=1-ig[r],c=e*2**o;i.deltaZoom=o,i.tileSize=c,i.tileManager.tileSize=c,t.meshSize=sg;const l=ag[r];if(l>0&&i.tileManager._source){s.calculateTileZoom||n==null||n();const f=i.tileManager._source.calculateTileZoom;f&&(i.tileManager._source.calculateTileZoom=(...g)=>f(...g)+l)}return t._meshCache={},(d=i.freeRtt)==null||d.call(i),()=>{var f;i.deltaZoom=s.deltaZoom,i.tileSize=s.terrainTileSize,i.tileManager.tileSize=s.sourceTileSize,t.meshSize=s.meshSize,i.tileManager._source&&(i.tileManager._source.calculateTileZoom=s.calculateTileZoom),t._meshCache={},(f=i.freeRtt)==null||f.call(i)}},hn="carma-shadow-map-style-base",Dr={OPAQUE:"opaque",LABELS:"labels"},cg=(t,e=$o,r=()=>!0,n=()=>Dr.OPAQUE,i=je.MAX)=>{const s=e.id,a=t;if(typeof a.getTerrain!="function"||typeof a.getSource!="function"||typeof a.setTerrain!="function")return Object.assign(()=>{},{refresh:()=>{}});const o=a.getTerrain(),c=new Map;let l=!1,u=!1,d=!1,f=null,g=!1,h,S=null,v=()=>{},p=null;const x=()=>{f&&(g?delete f.getMeshFrameDelta:f.getMeshFrameDelta=h,f=null,h=void 0,g=!1)},C=()=>{const H=a.terrain;!H||H===f||(x(),typeof H.getMeshFrameDelta=="function"&&(g=!Object.prototype.hasOwnProperty.call(H,"getMeshFrameDelta"),h=H.getMeshFrameDelta,H.getMeshFrameDelta=()=>0,f=H))},I=()=>{var j;const H=a.terrain;!H||H===S||(v(),S=H,v=og(H,e.tileSize,i,()=>{var Y;(Y=t.setSourceTileLodParams)==null||Y.call(t,9.314,3,e.id)}),(j=t.triggerRepaint)==null||j.call(t))},R=H=>`${H.type}:${String(H.source)}:${String(H["source-layer"])}`,D=()=>{var Y;const j=t.getStyle().layers??[];for(const J of j){if(!Vl(J))continue;const he=R(J);let pe=c.get(J.id);const le=t.getLayoutProperty(J.id,"visibility");!pe||pe.signature!==he?(pe={signature:he,value:le},c.set(J.id,pe)):le!=="none"&&(pe.value=le),le!=="none"&&t.setLayoutProperty(J.id,"visibility","none")}r()&&(t.getLayer(hn)||(t.addLayer({id:hn,type:"background",paint:{"background-color":va.baseColor,"background-opacity":va.opacity}},(Y=j[0])==null?void 0:Y.id),d=!0))},A=H=>{var j;for(const[Y,J]of H)try{const he=(j=t.getStyle().layers)==null?void 0:j.find(({id:pe})=>pe===Y);he&&R(he)===J.signature&&t.getLayoutProperty(Y,"visibility")==="none"&&t.setLayoutProperty(Y,"visibility",J.value===void 0?null:J.value)}catch{}H.clear()},U=()=>{if(d){d=!1;try{t.getLayer(hn)&&t.removeLayer(hn)}catch{}}},E=()=>{if(!(l||u)){u=!0;try{if(tn(t)){x(),v(),v=()=>{},S=null,U(),A(c),a.getTerrain()&&a.setTerrain(null),p=null;return}if(!a.getSource(s)&&t.isStyleLoaded()&&t.addSource(s,{type:"raster-dem",tiles:[Wl(e)],tileSize:e.tileSize,minzoom:e.minzoom,maxzoom:e.maxzoom,encoding:e.encoding,bounds:[...e.bounds]}),n()===Dr.LABELS?(U(),A(c)):D(),a.getSource(s)){const H=a.getTerrain();((H==null?void 0:H.source)!==s||(H.exaggeration??1)!==1)&&a.setTerrain({source:s,exaggeration:1}),I(),C()}p=null}catch(H){const j=H instanceof Error?H.message:String(H);j!==p&&(p=j,console.error("[shadow-simulation] MapLibre terrain setup failed",H))}finally{u=!1}}},L=()=>{u||E()};t.on(we.STYLE_DATA,E),t.on(we.TERRAIN,L);let q=tn(t);const V=zl(t,()=>{const H=tn(t);H!==q&&(q=H,E())});return E(),Object.assign(()=>{if(!l){l=!0,V(),t.off(we.STYLE_DATA,E),t.off(we.TERRAIN,L),x(),v(),S=null,U(),A(c);try{!tn(t)&&o&&a.getSource(o.source)!==void 0?a.setTerrain(o):a.getTerrain()&&a.setTerrain(null)}catch{}}},{refresh:()=>{!l&&!u&&E()}})},Po=1e3,lg=(t,e,r,n)=>{let i=Number.NEGATIVE_INFINITY,s=null,a=null;const o=u=>{s=null,i=performance.now();const d=`#${u.color.getHexString()}`;if(r()||e(d),!t.isStyleLoaded())return;const f=[1.5,u.azimuthDegrees,90-u.elevationDegrees],g=Be(u.relativeIntensity,0,1),h=t.getLight(),S=h.position;h.anchor==="map"&&Array.isArray(S)&&S.length===f.length&&S.every((v,p)=>v===f[p])&&h.color===d&&h.intensity===g||t.setLight({anchor:"map",position:f,color:d,intensity:g})},c=()=>{a!==null&&(globalThis.clearTimeout(a),a=null);const u=s;u&&o(u)};return{apply:u=>{if(s=u,!r()&&!n()){c();return}const d=performance.now()-i;if(d>=Po){c();return}a===null&&(a=globalThis.setTimeout(()=>{a=null;const f=s;f&&o(f)},Po-d))},flush(u){u&&(s=u),c()},dispose(){a!==null&&(globalThis.clearTimeout(a),a=null)}}},qi=new ee,ug=(t,e)=>{const r=()=>{var o,c;return((c=(o=e())==null?void 0:o.localFrame)==null?void 0:c.currentToReference)??(t==null?void 0:t.currentToReference)??qi},n=new Sa,i=new On;return{frameFromScene:r,getFrameCamera:o=>{const c=o.renderCamera,{localFrame:l}=o;if(!l||l.currentToReference.equals(qi))return c;const u=c instanceof Sa?n.copy(c,!1):i.copy(c,!1);return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld.multiplyMatrices(l.currentToReference,c.matrixWorld),u.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.matrix.copy(u.matrixWorld),u.matrixWorldInverse.multiplyMatrices(c.matrixWorldInverse,l.referenceToCurrent),u},toFrameVolumes:(o,c)=>{if(o!=null&&o.mountsOnLocalFrame||c.length===0)return c;const l=r();if(l.equals(qi))return c;const u=new Le;return c.map(d=>(u.min.set(...d.minimum),u.max.set(...d.maximum),u.applyMatrix4(l),{...d,minimum:[u.min.x,u.min.y,u.min.z],maximum:[u.max.x,u.max.y,u.max.z]}))}}},dg=900,mn=.01,hg=.25,mg=1e3,fg=10,pg="shadow-simulation-raster-dem",gg=200,fn=100,vg=1e3,Sg=(t,e={})=>{var sa,aa,oa,ca,la,ua,da;const{shadowAreaMeters:r,terrain:n,mapLibreTerrain:i,terrainQuality:s=je.MAX}=e,a=jl();let o=n;const c=r??dg,l=t.getLight();let u=!0;const d=()=>{const m=Ee(t).filter(y=>y.providesTerrain===!0);return m.length>0&&m.every(y=>y.mapStyleProjectionBlend===ql.OVERLAY)?Dr.LABELS:Dr.OPAQUE},f=cg(t,i??$o,()=>u,d,a?je.STANDARD:s),g=()=>{P.setMeshLabelStyle(d()===Dr.LABELS)};let h=null,S={fullOpacity:!0,uniformColor:null,uniformColorMix:0,textureSaturation:1,textureBrightness:1,textureColorCorrection:!0},v=1,p=null;const x=()=>{var m,y;return p??((y=(m=Ee(t).find(T=>T.providesTerrain===!0))==null?void 0:m.getErrorTarget)==null?void 0:y.call(m))??ru};let C=a?Ti:void 0;const I=new WeakMap;let R=null,D={useTransmittanceLut:!0,useIrradianceLut:!0},A=!1,U=!1,E=!1,L=null,q=new Fe(((sa=o==null?void 0:o.material)==null?void 0:sa.color)??Ko);const V=()=>{var m,y,T,b;if(u){L==null||L(),L=null,(y=(m=P.layer).setMapStyleProjectionVisible)==null||y.call(m,!0);return}(b=(T=P.layer).setMapStyleProjectionVisible)==null||b.call(T,!1),L??(L=Xl(t))},P=Yl(t,{mapStylePresentation:!0}),H=(m,y)=>{var T,b;return{observer:{longitude:m[0],latitude:m[1],altitudeMeters:0},scenePosition:((b=(T=P.layer).projectLngLatToScene)==null?void 0:b.call(T,[m[0],m[1]],fn))??new _(0,fn,0),sceneFromLocal:y}};let j=null;const Y=((oa=(aa=P.layer).getLocalFrame)==null?void 0:oa.call(aa))??null;let J=(Y==null?void 0:Y.revision)??0,he=Y?H(Y.lngLat,Y.sceneFromLocalRotation):H([t.getCenter().lng,t.getCenter().lat]);const{frameFromScene:pe,getFrameCamera:le,toFrameVolumes:Ye}=ug(Y,()=>j),F=new Hf;let X=()=>{},N=m=>X(m),G=null,de=0;const Me=m=>{if(!o)return null;const y=t.getCenter(),{errorTargetPixels:T,motionErrorTargetPixels:b,shadowLevelOffset:te,minimumLevel:W,maximumLevel:B,maxSelectionTiles:$,requestConcurrency:ie,maxCacheBytes:me,maxCachedMeshes:Te,maxCachedMeshBytes:ve,persistBaseTiles:ye,baseRasterEdgePixels:K,baseCoverageMemoryShare:_e,meshSegments:$t,maximumMeshSegments:Kt,noDataHeightMeters:pi,heightRangeMeters:Qr,geometryProjection:Jr,heightOffsetMeters:en,heightOffsetRangeMeters:At,material:et,...Lt}=Zl(o,a);return Ql(`${pg}-${++de}`,Lt,m??[y.lng,y.lat],{errorTargetPixels:T??wi,motionErrorTargetPixels:b,shadowLevelOffset:te,minimumLevel:W,maximumLevel:B,maxSelectionTiles:$,requestConcurrency:ie,maxCacheBytes:me,maxCachedMeshes:Te,maxCachedMeshBytes:ve,persistBaseTiles:ye,baseRasterEdgePixels:K,baseCoverageMemoryShare:_e,meshSegments:$t??Lt.tileSize,maximumMeshSegments:Kt,noDataHeightMeters:pi,heightRangeMeters:Qr,geometryProjection:Jr??"ecef",heightOffsetMeters:en,heightOffsetRangeMeters:At,material:et,receivesMapStyleTexture:!0,onContentChanged:ct=>N(ct),onError:ct=>{const qt=ct instanceof Error?ct.message:String(ct);qt!==G&&(G=qt,console.error("[shadow-simulation] Raster DEM terrain runtime failed",ct))}})},ae=()=>Ee(t).some(m=>m.providesTerrain===!0),Ce=()=>Ee(t).every(m=>{var y,T;return!m.providesTerrain||(((y=m.hasRenderableContent)==null?void 0:y.call(m))??((T=m.isMainViewReady)==null?void 0:T.call(m))??!0)});let ge=Ee(t).filter(m=>m.providesTerrain),k=ae()?null:Me(),ze=k===null;k&&P.layer.addRuntime(k);const ne=((la=(ca=P.layer).getLocalFrameGroup)==null?void 0:la.call(ca))??P.layer.getScene(),w=tg(P.layer.getScene(),ne,c,q),gt=new _;let $e=0,Dt=0;const Ie=cp({getRequest:()=>{var T;if(A||!o||!k||!ze||Tr(t)||E||U||Ze!==0||!j)return null;const m=(T=k.getIdlePrefetchAvailability)==null?void 0:T.call(k);if(!(m!=null&&m.ready))return null;const y=k;return{key:JSON.stringify([de,$e,Dt,j.renderCamera.projectionMatrix.elements,j.renderCamera.matrixWorldInverse.elements,j.viewport.x,j.viewport.y]),run:async b=>{var W;if(await y.prefetchIdleTerrain(b),b.aborted||!st||!jt||!Oe()||!Q||!j||!P.layer.runIdleRender||vt.size>0||St().some(B=>B!==y&&B!==Yt)||Rt.some(({id:B})=>!/^\d+:[-\d]+:[-\d]+$/.test(B)))return;const te=((W=y.getIdleShadowRegions)==null?void 0:W.call(y))??[];te.length===0||!y.prepareIdleShadowRegion||(await Q.prewarm({cells:Rd(Rt),frame:j,planningCamera:le(j),lighting:{directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},targetPixels:Ct[w.shadowQuality].shadowTexelErrorPixels,samples:yr(),signal:b,prepare:async(B,$)=>{const ie=Ad(B.receiverBounds,te);return ie===null?{covered:!1,group:null,isCurrent:()=>!1,dispose:()=>{}}:y.prepareIdleShadowRegion({receiverBounds:B.receiverBounds,casterBounds:B.casterBounds,terrainLevel:ie},$)}}),b.aborted||Je.publish())}}}});let De=null,dr="";const Yr=(m,y,T)=>{const b=`${m}:${y}`;b!==dr&&(dr=b,console.error(`[SHADOW] Atmospheric update rejected; retaining last valid frame (${m}: ${y})`,{phase:m,reason:y,...T}))},tl=()=>{dr=""},Ge=()=>{Ie.cancel(),$e+=1,Dt+=1},zt=lg(t,m=>P.setLocationLabelColor(m),()=>U,()=>E),Nt=m=>{const y={longitude:he.observer.longitude,latitude:he.observer.latitude,altitudeMeters:fn},T=Nf(m.instant,y,he);if(T)return Yr("sunlight input",T,{observer:y,skyReference:he}),R;F.ensure(()=>{if(A||!h)return;Ge();const W=Nt(h);W&&zt.apply(W),t.triggerRepaint()},D),F.ensureSky(()=>{A||!h||(Ge(),Nt(h),t.triggerRepaint())});let b;try{b=F.evaluate(m.instant,y,D,he)}catch(W){return Yr("sunlight generation","generator threw",{observer:y,error:W}),R}const te=Pf(b);return te?(Yr("sunlight output",te,{observer:y,sample:b}),R):(tl(),R=b,w.atmosphericSky.update(b.skyFrame,F.skyTextures),rg(w,b),No(w,b.directionToSun.clone().transformDirection(pe()),b.radiance,jr),b)};X=m=>{A||(Ie.cancel(),Q==null||Q.invalidateContent(m),w.controller.invalidate(),w.dirty=!0)};const vt=new Map,St=()=>{const m=Ee(t);return k&&!m.includes(k)?[k,...m]:m};let Wt=null,yt=null,Ke=null,Tt=null,zs=[];const Ws=()=>St().flatMap(m=>{var y;return Ye(m,((y=m.getActiveTileVolumes)==null?void 0:y.call(m))??[])}),hr=()=>Wt??Ws(),Vs=(m,y=mn*4)=>{if(!ae())return;const T=hr(),b=x(),te=m?_o(m,T,b):Math.max(b,...T.filter(({loadReason:B})=>B!==ir.SHADOW).map(({errorPixels:B})=>B).filter(B=>Number.isFinite(B)));let W=1/0;for(const B of T){if(B.loadReason===ir.SHADOW||m&&(B.minimum[0]>=m.max.x||B.maximum[0]<=m.min.x||B.minimum[2]>=m.max.z||B.maximum[2]<=m.min.z))continue;const $=B.geometricError,ie=B.errorPixels;$!==void 0&&ie!==void 0&&Number.isFinite($)&&Number.isFinite(ie)&&$>0&&ie>0&&(W=Math.min(W,$/ie))}return Ip({stageErrorPixels:te,targetErrorPixels:b,groundTexelTargetMeters:y,finalBiasMeters:mn,maximumCoarseBiasMeters:hg,metersPerPixel:Number.isFinite(W)?W:0})},js=m=>{const y=Wt,T=yt,b=Ke,te=Tt;if(Wt=y??Ws(),yt=T??new Map,Ke=b??new Map,Tt=te??new Map,!y){const W=Ap(zs,Wt);W.length>0&&(Q==null||Q.invalidateContent(W),pr.length=0),zs=Wt}try{return m()}finally{Wt=y,yt=T,Ke=b,Tt=te}};let Pt=null,mr=null,si=Number.NEGATIVE_INFINITY,ai=!1;const Ys=new WeakMap,rl=m=>{var b,te,W;if(!m)return"none";const y=t.getCenter(),T=t.getCanvas();return[Math.round(y.lng*1e7),Math.round(y.lat*1e7),Math.round((((b=t.getZoom)==null?void 0:b.call(t))??0)*1e4),Math.round((((te=t.getBearing)==null?void 0:te.call(t))??0)*1e3),Math.round((((W=t.getPitch)==null?void 0:W.call(t))??0)*1e3),`${T.clientWidth||T.width}x${T.clientHeight||T.height}`,(h==null?void 0:h.azimuthDegrees)??"no-sun",(h==null?void 0:h.elevationDegrees)??"no-sun",w.shadowQuality].join(";")},fr=m=>{var $,ie,me,Te,ve,ye;if(U){const K=performance.now();if(K-si<vg){ai=!0;return}si=K}mr=m,ai=!1;const y=rl(m),T=j?le(j):null,b=m&&T?new Hr().setFromProjectionMatrix(new ee().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.coordinateSystem,T.reversedDepth):null,te=new Le,W=b?Ye(k,(($=k==null?void 0:k.getActiveTileVolumes)==null?void 0:$.call(k))??[]).filter(K=>(te.min.fromArray(K.minimum),te.max.fromArray(K.maximum),b.intersectsBox(te))):void 0,B=[...Ee(t),...k?[k]:[]];for(const K of new Set(B)){if((ie=K.setShadowStagePresentationGate)==null||ie.call(K,!1),!K.providesTerrain){K===k?(me=K.setErrorTarget)==null||me.call(K,(o==null?void 0:o.errorTargetPixels)??wi):(Te=K.setErrorTargetOverride)==null||Te.call(K,p),(ve=K.setShadowView)==null||ve.call(K,m?{...m,terrainReceivers:W}:null);continue}Ys.get(K)!==y&&(Ys.set(K,y),(ye=K.setShadowView)==null||ye.call(K,m))}},oi=m=>{var y;Pt=m;for(const T of new Set([...Ee(t),...k?[k]:[]]))(y=T.setLiveShadowView)==null||y.call(T,m);E||fr(m)};let st=!a;a&&(w.shadowQuality=Jt.FPS_120);let ci={},Pe=Si(yi(ci,a),w.shadowQuality),at=null;const $r=()=>({format:Pe.shadowBufferFormat,msaaSamples:Pe.shadowBufferLayout===ya.TILED?0:Up(Pe,(Pe.shadowBufferFormat===er.SDR_8?at==null?void 0:at.sdrSamples:at==null?void 0:at.hdrSamples)??[0,2,4])});let Vt=$r(),Ze=0,li=!1,Kr=!1;const pr=[];let Qe=!0,ui=[],$s="",ot=Yi(w.shadowQuality),qr=Number.POSITIVE_INFINITY,jt=!0,Ot=xo(4096);w.controller.setMaxShadowMapSize(Ot.maxShadowMapSize);let Q=null,di=null,Rt=[];const Oe=()=>Pe.shadowBufferLayout===ya.TILED,gr=()=>{Q==null||Q.dispose(),Q=null,di=null,Rt=[]},Je=kp(t,()=>({bufferLayout:Pe.shadowBufferLayout,sunDiscSamples:Pe.shadowSunDiscSamples,tiledStats:Oe()?(Q==null?void 0:Q.stats)??null:null}));w.controller.setSoftSun(st);const vr=(m,y)=>Math.round(m/y)*y,nl=m=>{var T,b,te,W;const y=t.getCenter();return[vr(y.lng,1e-7),vr(y.lat,1e-7),vr(((T=t.getZoom)==null?void 0:T.call(t))??0,1e-4),vr(((b=t.getBearing)==null?void 0:b.call(t))??0,.001),vr(((te=t.getPitch)==null?void 0:te.call(t))??0,.001),`${m.viewport.x}x${m.viewport.y}`,(W=m.cssViewport)==null?void 0:W.toArray().join("x")].join(";")},Sr=(m=!0,y=!0,T)=>{var ie,me,Te,ve;const b=t.getCenter(),te=(k==null?void 0:k.getElevation(b.lng,b.lat))??0,W=(me=(ie=P.layer).projectLngLatToScene)==null?void 0:me.call(ie,[b.lng,b.lat],te);if(!W){h&&Nt(h),y&&t.triggerRepaint();return}w.center.copy(W).applyMatrix4(pe()),De??(De=Zc(w.scene,W.y));const[B,$]=De;if(T){const ye=Yp(le(T),B,$,w.center);if(ye.length>0){const K=new Le().setFromPoints(ye).getSize(new _),_e=Math.max(...ye.map($t=>$t.distanceTo(w.center)));w.sunVectorLengthMeters=Math.min(K.x,K.z)*el,w.shadowAreaMeters=Math.max(r??0,fg,_e*2),ui=ye}}else Qe=!0;if(w.shadowCameraOffsetMeters=Math.max(Jc,w.shadowAreaMeters*1.5),w.receiverWorldPoints=ui,w.minimumElevationMeters=B,w.maximumElevationMeters=$,w.dirty=!0,h&&(m||!R))Nt(h);else{w.lightTarget.position.copy(w.center);for(const ye of w.controller.lights)ye.target.position.copy(w.center),ye.target.updateMatrixWorld(!0);(Te=w.sunVector)==null||Te.root.position.copy(w.center),(ve=w.sunVector)==null||ve.root.updateMatrixWorld(!0)}y&&t.triggerRepaint()},Yt={id:"shadow-simulation-controller",originLngLat:[t.getCenter().lng,t.getCenter().lat],root:new xs,updatePriority:gg,update(m){var Qr,Jr,en;j=m;const{localFrame:y}=m;y&&y.revision!==J&&(J=y.revision,he=H(y.lngLat,y.sceneFromLocalRotation),R&&(R=Ff(R,he),w.atmosphericSky.update(R.skyFrame,F.skyTextures)));const T=(Jr=(Qr=P.layer).getRenderer)==null?void 0:Jr.call(Qr);T&&!at&&(at=Hp(T),Vt=$r(),Ot=xo(Math.min(at.maxTextureSize,at.maxRenderbufferSize)),w.controller.setMaxShadowMapSize(Ot.maxShadowMapSize)),qr=Bp(Ot.maxAccumulationPixels,Vt),jt=m.viewport.x*m.viewport.y<=qr,ot=$i(ot,performance.now(),E,{enabled:Pe.shadowAdaptiveQuality,allowCadenceReduction:!Oe()});const b=Math.max(0,m.lodCamera.position.y-m.lookTarget.y),te=fn+b,W=he.scenePosition.y+b;![...m.lodCamera.matrixWorld.elements,...m.lodCamera.projectionMatrix.elements].every(Number.isFinite)||!Number.isFinite(te)||!Number.isFinite(W)?Yr("render camera","local Three.js camera matrix or altitude is invalid",{altitudeMeters:te,cameraHeightAboveTargetMeters:b,matrixWorld:m.lodCamera.matrixWorld.elements,projectionMatrix:m.lodCamera.projectionMatrix.elements}):(w.atmosphericSky.updateViewCamera(m.lodCamera),w.atmosphericSky.updateObserverScenePosition(gt.set(he.scenePosition.x,W,he.scenePosition.z)));const $=nl(m);if((Qe||$!==$s)&&(performance.now(),$s=$,De=E?De??[w.minimumElevationMeters,w.maximumElevationMeters]:Wp(w.scene,Ee(t),m.renderCamera,w.center.y),Sr(!1,!1,m),Qe=!1),!w.dirty)return;w.sunVectorVisible&&w.sunVector&&w.sunVector.root.cone.position.y!==w.sunVectorLengthMeters&&No(w,w.directionToSun,w.sunColor,w.sunIntensity),$e+=1;const ie=hr(),me=ie.flatMap(({minimum:At,maximum:et})=>sc(le(m),new Le(new _(...At),new _(...et))));if(w.receiverWorldPoints=me.length>0?me:ui,w.receiverWorldPoints.length===0||!h){oi(null),Je.setSnapshot(null),Vi(t);return}if(Oe()){Rt=bd(ie.filter(({loadReason:et})=>et!==ir.SHADOW).map(({id:et,minimum:Lt,maximum:ct,receiverObjectId:qt})=>({id:et,receiverObjectId:qt,bounds:new Le(new _(...Lt),new _(...ct))})));const At=wd(Rt,le(m));At.length>0&&(w.receiverWorldPoints=[...At])}const Te=Eo(Ot.maxShadowMapSize,w.shadowQuality,m.viewport.x*m.viewport.y,E&&ae()?ot.depthScale:1),ve=m.cssViewport??m.viewport,ye=Eo(Ot.maxShadowMapSize,w.shadowQuality,ve.x*ve.y,E?ot.depthScale:1),K=w.controller.update({maxReceiverBiasMeters:Vs(),receiverTexelMeters:ae()?void 0:eu(t.getZoom(),tu(((en=k==null?void 0:k.originLngLat)==null?void 0:en[1])??t.getCenter().lat),{tileSize:512})*Ct[w.shadowQuality].shadowTexelErrorPixels,mountedShadowCamera:!ae(),rasterKey:ae()?void 0:String(t.getZoom()),receiverWorldPoints:w.receiverWorldPoints,receiverAnchorWorldPosition:ae()?w.center:new _,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity,quality:w.shadowQuality,mapTexelBudget:Te,casterMapTexelBudget:ye,groundTexelFit:ae()?Pe.shadowGroundTexelFit:!1,stabilizeMapSize:E});if(w.dirty=!1,!K){oi(null),Je.setSnapshot(null),Vi(t);return}const _e=K.camera,$t=w.controller.lights[0].shadow.camera,Kt=R==null?void 0:R.skyFrame.directionToSunECEF;oi({camera:$t,directionToSunECEF:Kt?[Kt.x,Kt.y,Kt.z]:void 0,casterAngularRadiusRadians:st?Lr:0,shadowMapSize:{width:(_e.rightMeters-_e.leftMeters)/K.casterMetersPerTexel[0],height:(_e.topMeters-_e.bottomMeters)/K.casterMetersPerTexel[1]}});const pi=fs(t);if(_e&&pi){m.lodCamera.updateMatrixWorld(!0),m.lodCamera.updateProjectionMatrix();const At=St().flatMap(et=>{var Lt;return(((Lt=et.getActiveTileVolumes)==null?void 0:Lt.call(et))??[]).map(({id:ct,loadReason:qt,minimum:ul,maximum:dl})=>({id:ct,loadReason:qt,minimum:ul,maximum:dl}))});Je.setSnapshot({bufferLayout:Pe.shadowBufferLayout,sunDiscSamples:Pe.shadowSunDiscSamples,tiledStats:null,cameraRangeMeters:$t.position.distanceTo(w.controller.lights[0].target.position),leftMeters:_e.leftMeters,rightMeters:_e.rightMeters,bottomMeters:_e.bottomMeters,topMeters:_e.topMeters,nearMeters:_e.nearMeters,farMeters:_e.farMeters,projectionMatrixElements:_e.projectionMatrixElements,shadowMapWidth:_e.shadowMapWidth,shadowMapHeight:_e.shadowMapHeight,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,sceneAnchorPositionElements:w.center.toArray(),mainCamera:{viewMatrixElements:[...m.lodCamera.matrixWorldInverse.elements],projectionMatrixElements:[...m.lodCamera.projectionMatrix.elements],nearMeters:m.lodCamera.near,farMeters:m.lodCamera.far,viewportWidth:m.viewport.x,viewportHeight:m.viewport.y},tileVolumes:At,shadow:K,atmosphericSunlight:R?{azimuthDegrees:R.azimuthDegrees,elevationDegrees:R.elevationDegrees,relativeIntensity:R.relativeIntensity,color:`#${R.color.getHexString()}`,transmittanceReady:R.atmosphericTransmittanceReady,irradianceReady:R.atmosphericIrradianceReady}:null}),Je.publish()}},dispose:()=>{}};P.layer.addRuntime(Yt);const yr=()=>Pe.shadowSunDiscSamples,Ks=()=>{var T,b;if(!Oe()||!j||w.directionToSun.y<=0)return null;const m=(b=(T=P.layer).getRenderer)==null?void 0:b.call(T);if(!m)return null;let y=!1;if(!Q||di!==m){const te=Rt;gr(),Rt=te,di=m,Q=new bp(w.scene,m,{light:w.controller.lights[0],sky:w.atmosphericSky.mesh,overlay:w.sunVectorRoot,frame:w.frame,maximumMapSize:Ot.maxShadowMapSize,isCorridorReady:(W,B,$)=>{const ie=Wi(W,B,$),me=yt==null?void 0:yt.get(ie);if(me!==void 0)return me;const Te=St().every(ve=>{var ye;return((ye=ve.isShadowRegionReady)==null?void 0:ye.call(ve,W,B,$))??(ve.getRequestDemand?ve.getRequestDemand()===0:!ve.providesTerrain||!Tr(t))});return yt==null||yt.set(ie,Te),Te},receiverStageError:W=>{const B=Wi(W),$=Tt==null?void 0:Tt.get(B);if($!==void 0)return $;const ie=_o(W,hr(),ae()?x():(o==null?void 0:o.errorTargetPixels)??wi);return Tt==null||Tt.set(B,ie),ie},receiverBiasLimit:(W,B)=>Vs(W,B)??mn,onPresentedPages:(W,B)=>{var ie;const $=Mp(hr(),B.map(({id:me,receiverBounds:Te})=>({id:me,bounds:Te})),W.map(({id:me,receiverBounds:Te})=>({id:me,bounds:Te})));if($.length!==0)for(const me of St())(ie=me.acknowledgeShadowStage)==null||ie.call(me,$)},corridorRevision:(W,B,$)=>{var ye;const ie=Wi(W,B,$),me=Ke==null?void 0:Ke.get(ie);if(me!==void 0)return me;const Te=[];for(const K of St()){if(K===Yt)continue;const _e=(ye=K.getShadowRegionRevision)==null?void 0:ye.call(K,W,B,$);if(!_e)return Ke==null||Ke.set(ie,null),null;Te.push(JSON.stringify([K.id,_e]))}const ve=Te.length?JSON.stringify(Te.sort()):null;return Ke==null||Ke.set(ie,ve),ve},dateTimeKey:()=>(h==null?void 0:h.instant.toISOString())??null,worldBasis:()=>{const W=P.layer.projectSceneToLngLat([0,0,0]);if(!W)throw new Error("Shared scene origin is not initialized");const B=Ru.MercatorCoordinate.fromLngLat(W,0);return Cp(B.x,B.y,B.meterInMercatorCoordinateUnits())},requestRepaint:()=>t.triggerRepaint(),visualEpoch:()=>Dt,auditCorridors:W=>{const B=hr(),$=St();return W.map(({id:ie,casterBounds:me,receiverBounds:Te})=>Dp({id:ie,casterBounds:me,sunElevationDegrees:(h==null?void 0:h.elevationDegrees)??0,volumes:B,regions:$.flatMap(ve=>{var K;const ye=(K=ve.getShadowRegionDiagnostics)==null?void 0:K.call(ve,me,void 0,Te);return ye?[ye]:[]})}))},runIdleRender:W=>{var B,$;return(($=(B=P.layer).runIdleRender)==null?void 0:$.call(B,W))??!1}}),y=!0}return!E||y?Q.update(Rt,j,{maxReceiverBiasMeters:ae()?mn:void 0,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},Ct[w.shadowQuality].shadowTexelErrorPixels,le(j)):Q.updatePresentation(j,le(j)),Q},il=Rp(),Xr=()=>Oe()&&il(St()),qs={onSettled:Ie.onSettled,onPresented:()=>{var y;const m=performance.now();for(const T of Ee(t))(y=T.onShadowPresented)==null||y.call(T,m)},get options(){return Vt},get maxRenderTargetPixels(){return qr},get rounds(){return yr()},epoch:()=>$e,visualEpoch:()=>Dt,pending:()=>jt&&st&&!U&&(!ze||Xr()||!Oe()&&!Ce()||!Oe()&&Tr(t)||E||!Oe()&&Ze!==0),active:()=>jt&&st&&ze&&!Xr()&&(Oe()||Ce())&&(Oe()||!Tr(t))&&!E&&!U&&(Oe()||Ze===0)&&h!==null&&Pt!==null&&w.receiverWorldPoints.length>0,retainSettledFrame:()=>!U&&jt&&st&&h!==null&&Pt!==null&&w.receiverWorldPoints.length>0,prepareRound:m=>{Oe()||w.controller.applySunDiscSample(m,yr())},finishRound:()=>w.controller.restoreSunDiscCenter(),get renderProgressive(){if(Oe())return(m,y)=>!st||U||!jt?null:js(()=>{if(Xr())return null;const T=Ks();if(!T)return null;const b=T.renderProgressive(m,{...y,samples:yr(),maxRenderTargetPixels:qr,options:Vt});return Je.publish(),b})},renderScene:(m,y)=>!st||U||!Oe()?!1:js(()=>{if(Xr())return!1;const T=Ks();if(!T)return!1;const b=T.render(m,y,yr(),!E);return Je.publish(),b})};(da=(ua=P.layer).setAccumulationController)==null||da.call(ua,qs);const Zr=()=>{De=null,Qe=!0,Sr()};N=m=>{X(m),Zr()};const Xs=()=>{Ie.cancel(),Q==null||Q.pausePending(),ot=$i(ot,performance.now(),!1),E=!0,Qe=!0},hi=()=>{Ie.cancel(),Qe=!0},Zs=()=>{E=!1,ot=$i(ot,performance.now(),!1),li?(li=!1,fi()):Zr(),R&&zt.flush(R),mr!==Pt&&fr(Pt)},Qs=()=>{hi(),t.triggerRepaint()};t.on(we.MOVE_START,Xs),t.on(we.MOVE,hi),t.on(we.MOVE_END,Zs),t.on(we.RESIZE,Qs);const mi=m=>{m.ready.then(y=>{!y||A||k!==m||(ze=!0,Zr(),t.triggerRepaint())})},Js=()=>{var b,te,W,B;const m=Ee(t).filter($=>$.providesTerrain);if(m.length!==ge.length||m.some($=>!ge.includes($))){ge=m,gr(),(te=(b=P.layer).setAccumulationController)==null||te.call(b,null),(B=(W=P.layer).setAccumulationController)==null||B.call(W,qs);for(const $ of w.controller.lights)$.shadow.map&&(Mt($.shadow.map),$.shadow.map=null);Ge()}const y=ae();if(!o)return;if(y){Ie.cancel(),ze=!0;const $=k;k=null,$&&P.layer.hasRuntime($.id)&&P.layer.removeRuntime($.id),De=null,Qe=!0;return}if(k)return;const T=Me();T&&(Ie.cancel(),ze=!1,k=T,T.setMaterialColor(`#${q.getHexString()}`),T.setShadowView(mr),P.layer.addRuntime(T),mi(T),De=null,Qe=!0)};k&&mi(k),Sr();const ea=()=>{if(A)return;const m=new Set(Jl(t));for(const[y,T]of vt)m.has(y)||(P.layer.removeRuntime(T.runtime.id),vt.delete(y));for(const y of m){const T=vt.get(y);if(T){T.sync();continue}if(!y.scene)continue;const b=Qp(P.layer,y,S);b&&vt.set(y,b)}Qt(P.layer.getScene(),ae()),Zr(),t.triggerRepaint()},sl=$l(t,ea);ea(),g();const ta=new WeakSet,fi=()=>{var m,y,T;if(!A){Ze&&(window.clearTimeout(Ze),Ze=0),Kr?Q==null||Q.invalidateContent():pr.length>0&&(Q==null||Q.invalidateContent(pr)),Kr=!1,pr.length=0,Ie.cancel(),Js(),f.refresh(),g();for(const b of Ee(t))b.providesTerrain&&((m=b.setErrorTargetOverride)==null||m.call(b,p),(!I.has(b)||I.get(b)!==C)&&((y=b.setCacheBudget)==null||y.call(b,C),I.set(b,C))),(T=b.setShadowSimulationStyle)==null||T.call(b,S),ta.has(b)||(Qt(b.root,ae()),ta.add(b));fr(mr),vt.size>0&&Qt(P.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,Qe=!0,De=null,t.triggerRepaint()}},al=qo(t,m=>{if(A)return;const y=m==null?void 0:m.bounds;if(m===void 0){const T=Ee(t).filter(b=>b.providesTerrain);(T.length!==ge.length||T.some(b=>!ge.includes(b)))&&(Js(),f.refresh(),g())}for(const T of(m==null?void 0:m.roots)??[])Qt(T,ae());if((y==null?void 0:y.length)===0){t.triggerRepaint();return}if(y===void 0?Kr=!0:y.length>0&&pr.push(...y.map(T=>T.clone())),Ie.cancel(),y===void 0&&St().some(T=>T!==Yt&&!T.getActiveTileVolumes)&&(Kr=!0),E){li=!0,t.triggerRepaint();return}t.triggerRepaint(),!Ze&&(Ze=window.setTimeout(()=>{Ze=0,fi()},mg))}),ol=Kl(t,()=>{Tr(t)&&Ie.cancel(),A||t.triggerRepaint()});fi();const ra=m=>{const y=R??Nt(m);y&&zt.apply(y)},cl=m=>{(h==null?void 0:h.instant.getTime())!==m.instant.getTime()&&(Q==null||Q.cancelPending(!0),Ge(),h=m,Sr(),ra(m))},na=()=>{A||h&&ra(h)};t.on(we.STYLE_LOAD,na);const ia=()=>{Je.markStale(),w.dirty=!0,t.triggerRepaint()},ll=Gp(t,m=>{m?ia():Je.reset()});return{updateSolarPosition:cl,updateMeshCacheBudget(m){var T;a&&(m=Math.min(m??Ti,Ti));const y=m!==void 0&&Number.isFinite(m)&&m>0?m:void 0;if(!(C===y&&Ee(t).filter(b=>b.providesTerrain).every(b=>I.has(b)&&I.get(b)===y))){C=y;for(const b of Ee(t))b.providesTerrain&&((T=b.setCacheBudget)==null||T.call(b,y),I.set(b,y));t.triggerRepaint()}},updateTerrain(m){if(o===m||(Ie.cancel(),o=m,!m||ae()))return;const y=k,T=Me(y==null?void 0:y.originLngLat);T&&(T.setMaterialColor(`#${q.getHexString()}`),T.setShadowView(mr),y&&T.adoptPresentation(y),k=T,P.layer.addRuntime(T),y&&P.layer.removeRuntime(y.id),mi(T),De=null,Qe=!0,Ge(),N(),t.triggerRepaint())},updateTerrainColor(m){const y=new Fe(m);q.equals(y)||(Ge(),k==null||k.setMaterialColor(m),w.atmosphericSky.updateGroundAlbedo(y),q=y)},updateMeshErrorTarget(m){var y;if(p!==m){p=m;for(const T of Ee(t))(y=T.setErrorTargetOverride)==null||y.call(T,m);t.triggerRepaint()}},updateBuildingAppearance(m){var y;if(!(S.fullOpacity===m.fullOpacity&&S.uniformColor===m.uniformColor&&(S.uniformColorMix??1)===(m.uniformColorMix??1)&&(S.textureSaturation??1)===(m.textureSaturation??1)&&(S.textureBrightness??1)===(m.textureBrightness??1)&&(S.textureColorCorrection??!1)===(m.textureColorCorrection??!1))){Ge(),Q==null||Q.invalidateContent(),S=m;for(const T of vt.values())T.updateBuildingAppearance(m);for(const T of Ee(t))(y=T.setShadowSimulationStyle)==null||y.call(T,m);Qt(P.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},updateShadowQuality(m){a&&(m=Jt.FPS_120),w.shadowQuality!==m&&(Ge(),w.shadowQuality=m,Pe=Si(yi(ci,a),m),Vt=$r(),ot=Yi(m),w.dirty=!0,Sr(),w.controller.invalidate())},updateRenderQuality(m){m=yi(m,a);const y=Pe,T=Si(m,w.shadowQuality);ci={...m},Pe=T;const b=y.shadowAdaptiveQuality!==T.shadowAdaptiveQuality;(b||y.shadowBufferLayout!==T.shadowBufferLayout)&&(ot=Yi(w.shadowQuality)),!(!b&&y.shadowBufferLayout===T.shadowBufferLayout&&y.shadowBufferFormat===T.shadowBufferFormat&&y.shadowSunDiscSamples===T.shadowSunDiscSamples&&y.shadowMsaaSamples===T.shadowMsaaSamples&&y.shadowGroundTexelFit===T.shadowGroundTexelFit)&&(Vt=$r(),Ge(),y.shadowBufferLayout!==T.shadowBufferLayout&&(gr(),Qe=!0),(b||y.shadowGroundTexelFit!==T.shadowGroundTexelFit||y.shadowBufferLayout!==T.shadowBufferLayout)&&(w.dirty=!0,w.controller.invalidate()),Je.publish(),t.triggerRepaint())},updateSoftSunShadows(m){m=m&&!a,st!==m&&(Ge(),st=m,gr(),w.controller.setSoftSun(m),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint())},updateTimeAnimating(m){U!==m&&(Ie.cancel(),U=m,m&&(Q==null||Q.pausePending()),m||(zt.flush(),si=Number.NEGATIVE_INFINITY,ai&&!E&&fr(Pt),w.dirty=!0),t.triggerRepaint())},refreshProjectionDebug:ia,updateShadowIntensity(m){const y=Be(m,0,1);if(v!==y){Ge(),v=y,w.shadowIntensity=v;for(const T of w.controller.lights)T.shadow.intensity=v;t.triggerRepaint()}},updateMapStyleContentVisibility(m){u!==m&&(u=m,V(),t.triggerRepaint())},updateMapStyleElevationVisibility(m,y){P.setMapStyleElevationVisibility(m,y),t.triggerRepaint()},updateMapStyleLabelOverlayVisibility(m){P.setPointLabelOverlayVisible(m),t.triggerRepaint()},updateSunDebugVectorVisibility(m){w.sunVectorVisible!==m&&(Ge(),w.sunVectorVisible=m,w.sunVectorRoot.visible=m&&!!h,m?(w.frame.add(w.sunVectorRoot),Ur(async()=>{const{buildSunVector:y}=await import("./shadow-sun-vector-D9En0iIw.js");return{buildSunVector:y}},__vite__mapDeps([10,1,2,3,4,5,6,7,8,9])).then(({buildSunVector:y})=>{if(A||!w.sunVectorVisible||w.sunVector)return;const T=y();w.sunVector=T,w.sunVectorRoot.add(T.root),T.update(w.center,w.directionToSun,w.sunVectorLengthMeters),T.root.visible=!0,w.sunVectorRoot.visible=!!h,t.triggerRepaint()}).catch(y=>{A||console.error("Unable to load sun-vector diagnostics",y)})):(w.frame.remove(w.sunVectorRoot),w.sunVector&&(w.sunVectorRoot.remove(w.sunVector.root),w.sunVector.dispose(),w.sunVector=null)),t.triggerRepaint())},updateAtmosphericLutUsage(m){D.useTransmittanceLut===m.useTransmittanceLut&&D.useIrradianceLut===m.useIrradianceLut||(Ge(),D={...D,...m},R=null,h&&(Nt(h),X()),t.triggerRepaint())},updateSunlightTint(m){const y=Number.isFinite(m)?Be(m,0,1):1;if((D.sunlightTint??1)!==y){if(Ge(),D={...D,sunlightTint:y},R=null,h){const T=Nt(h);T&&zt.apply(T)}t.triggerRepaint()}},dispose(){var m,y,T,b,te,W;if(!A){A=!0,Ie.dispose(),ll(),gr(),Je.dispose(),Ze&&window.clearTimeout(Ze),zt.dispose(),Vi(t),t.off(we.STYLE_LOAD,na),t.off(we.MOVE_START,Xs),t.off(we.MOVE,hi),t.off(we.MOVE_END,Zs),t.off(we.RESIZE,Qs),sl(),al(),ol(),Pt=null,fr(null);for(const B of Ee(t))(m=B.setShadowSimulationStyle)==null||m.call(B,null),(y=B.setErrorTargetOverride)==null||y.call(B,null);for(const B of vt.values())P.layer.hasRuntime(B.runtime.id)&&P.layer.removeRuntime(B.runtime.id);vt.clear();try{L==null||L()}catch{}L=null,(b=(T=P.layer).setMapStyleProjectionVisible)==null||b.call(T,!0),f(),P.layer.hasRuntime(Yt.id)&&P.layer.removeRuntime(Yt.id),k&&P.layer.hasRuntime(k.id)&&P.layer.removeRuntime(k.id),F.dispose(),ng(w),(W=(te=P.layer).setAccumulationController)==null||W.call(te,null),P.release();try{t.isStyleLoaded()&&t.setLight(l)}catch{}}}}},yg=({tiledShadows:t=!1,libreMap:e,shadowAreaMeters:r,terrain:n,mapLibreTerrain:i,terrainQuality:s,location:a,state:o,dateState:c,setDateState:l})=>{const u=z.useRef(null),d=ad(e),f=gd({dateState:c,setDateState:l,location:a,shadowState:o,onFrame:p=>{var x;o.enabled&&((x=u.current)==null||x.updateSolarPosition(_n(p,a)))}}),g=z.useMemo(()=>nu(n?{...n,geometryProjection:o.terrainGeometryProjection??n.geometryProjection??"ecef"}:void 0,Ta(o.shadowQuality),o.terrainErrorTarget),[n,o.shadowQuality,o.terrainErrorTarget,o.terrainGeometryProjection]),h=z.useRef(g);h.current=g;const[S,v]=z.useState(0);return z.useEffect(()=>{if(!e||!o.enabled)return;let p=null,x=null,C=null;const I=()=>{e.off(we.STYLE_DATA,R),e.off(we.STYLE_LOAD,R),e.off(we.IDLE,R)},R=()=>{p||x!==null||C!==null||!e.isStyleLoaded()||(x=requestAnimationFrame(()=>{x=null,C=setTimeout(()=>{C=null,e.isStyleLoaded()&&(I(),p=Sg(e,{shadowAreaMeters:r,terrain:h.current,mapLibreTerrain:i,terrainQuality:s}),u.current=p,v(D=>D+1))},0)}))};return e.on(we.STYLE_DATA,R),e.on(we.STYLE_LOAD,R),e.on(we.IDLE,R),R(),()=>{I(),x!==null&&cancelAnimationFrame(x),C!==null&&clearTimeout(C),u.current=null,p==null||p.dispose(),p=null}},[e,r,o.enabled,i,s]),z.useEffect(()=>{var p;(p=u.current)==null||p.updateTerrain(g)},[g,S]),z.useEffect(()=>{var x;if(!o.enabled)return;const p=f.current??c;(x=u.current)==null||x.updateSolarPosition(_n(p,a))},[f,c,a,o.enabled,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateShadowQuality(Ta(o.shadowQuality)))},[o.enabled,o.shadowQuality,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateRenderQuality({shadowAdaptiveQuality:o.shadowAdaptiveQuality,shadowBufferLayout:t?o.shadowBufferLayout:void 0,shadowBufferFormat:o.shadowBufferFormat,shadowSunDiscSamples:o.shadowSunDiscSamples,shadowMsaaSamples:o.shadowMsaaSamples,shadowGroundTexelFit:o.shadowGroundTexelFit}))},[o.enabled,t,o.shadowAdaptiveQuality,o.shadowBufferLayout,o.shadowBufferFormat,o.shadowSunDiscSamples,o.shadowMsaaSamples,o.shadowGroundTexelFit,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateMeshErrorTarget(o.meshErrorTarget??null))},[o.enabled,o.meshErrorTarget,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateMeshCacheBudget(o.meshCacheBudgetBytes))},[o.enabled,o.meshCacheBudgetBytes,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateSoftSunShadows(o.softSunShadows??!0))},[o.enabled,o.softSunShadows,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateTimeAnimating((o.isAnimating??!1)||d))},[o.enabled,o.isAnimating,d,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateShadowIntensity(o.shadowIntensity??Xo))},[o.enabled,o.shadowIntensity,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateMapStyleContentVisibility(o.showMapStyleContent??!0))},[o.enabled,o.showMapStyleContent,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateMapStyleLabelOverlayVisibility((o.showMapStyleContent??!0)&&(o.showMapStyleLabels??!0)))},[o.enabled,o.showMapStyleContent,o.showMapStyleLabels,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateMapStyleElevationVisibility(o.showMapStyleElevationLines??!1,o.showMapStyleElevationLabels??!1))},[o.enabled,o.showMapStyleElevationLines,o.showMapStyleElevationLabels,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateSunDebugVectorVisibility((o.showProjectionDebugView??!1)&&(o.showSunDebugVector??!0)))},[o.enabled,o.showProjectionDebugView,o.showSunDebugVector,S]),z.useEffect(()=>{if(!e)return;const p=o.enabled&&(o.showProjectionDebugView??!1)&&(o.showTileBounds??!0);if(!p)return;const x=new Set,C=()=>{var D;const R=Ee(e);for(const A of x)R.includes(A)||x.delete(A);for(const A of R)x.has(A)||((D=A.setTileBoundsVisible)==null||D.call(A,p),x.add(A))};C();const I=qo(e,C);return()=>{var R;I();for(const D of Ee(e))(R=D.setTileBoundsVisible)==null||R.call(D,!1)}},[e,S,o.enabled,o.showProjectionDebugView,o.showTileBounds]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateAtmosphericLutUsage({useTransmittanceLut:o.useTransmittanceLut??!0,useIrradianceLut:o.useSkyIrradianceLut??!0}))},[o.enabled,o.useSkyIrradianceLut,o.useTransmittanceLut,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateSunlightTint(o.sunlightTint??Zo))},[o.enabled,o.sunlightTint,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateTerrainColor(o.terrainColor??Ko))},[o.enabled,o.terrainColor,S]),z.useEffect(()=>{var p;o.enabled&&((p=u.current)==null||p.updateBuildingAppearance({fullOpacity:o.buildingsFullOpacity??!0,uniformColor:o.buildingColor??iu,uniformColorMix:Be(o.buildingColorMix??su,0,1),textureColorCorrection:o.meshTextureColorCorrection??!0,textureSaturation:Be(o.meshTextureSaturation??au,0,1),textureBrightness:Be(o.meshTextureBrightness??ou,lu,cu)}))},[o.buildingColor,o.buildingColorMix,o.buildingsFullOpacity,o.enabled,o.meshTextureSaturation,o.meshTextureBrightness,o.meshTextureColorCorrection,S]),null},Tg=t=>({...t,animationMode:it.DAY,animationSpeed:4,isAnimating:!1,shadowIntensity:Xo,meshTextureColorCorrection:!0,showSunDebugVector:!0,showTileBounds:!0,showProjectionDebugView:!1,showDisplaySettings:!1,showMapStyleContent:!0,showMapStyleLabels:!0,showMapStyleElevationLines:!1,showMapStyleElevationLabels:!1,useTransmittanceLut:!0,useSkyIrradianceLut:!0,sunlightTint:Zo,shadowBufferLayout:void 0,shadowBufferFormat:void 0,shadowSunDiscSamples:void 0,shadowMsaaSamples:void 0,shadowGroundTexelFit:void 0,shadowAdaptiveQuality:void 0}),wg=({location:t,state:e,setState:r,dateState:n,setDateState:i})=>{const s=e.animationMode??it.DAY,a=e.animationSpeed??4,o=(c,l)=>i(rd(n,n.year,Bo(n.year,c,l),t));return M.jsxs(M.Fragment,{children:[M.jsxs("section",{className:"min-w-0",children:[M.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Datum"}),M.jsxs("div",{className:"grid grid-cols-2 gap-2","data-test-id":"shadow-date-shortcuts",children:[M.jsx("button",{type:"button",className:wr,onClick:()=>i(nd(n,t)),children:"Heute"}),M.jsx("button",{type:"button",className:wr,onClick:()=>o(2,21),children:"21. März"}),M.jsx("button",{type:"button",className:wr,onClick:()=>o(5,21),children:"21. Juni"}),M.jsx("button",{type:"button",className:wr,onClick:()=>o(11,21),children:"21. Dezember"})]})]}),M.jsxs("section",{children:[M.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Uhrzeit"}),M.jsx("div",{className:"grid grid-cols-4 gap-2",children:[9,12,15,18].map(c=>M.jsx("button",{type:"button",className:wr,onClick:()=>i(Vn(n,{...n,minutes:c*60},t)),children:ld(c)},c))})]}),M.jsxs("section",{children:[M.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Animation"}),M.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2",children:[M.jsx("div",{className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[[it.DAY,"Tagesverlauf"],[it.YEAR,"Jahresverlauf"]].map(([c,l])=>M.jsx("button",{type:"button",className:`${nc} ${s===c?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":s===c,onClick:()=>{const u=c;r({...e,animationMode:u,isAnimating:s===u?!e.isAnimating:!0})},children:l},c))}),M.jsx(md,{value:a,onChange:c=>r({...e,animationSpeed:c})})]})]})]})},_g=({location:t,state:e,setState:r,dateState:n,setDateState:i})=>{const s=z.useMemo(()=>_n(n,t),[n,t]);return M.jsx("div",{className:"w-full","data-test-id":"shadow-simulation-secondary-panel",children:M.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2",children:[M.jsx(wg,{location:t,state:e,setState:r,dateState:n,setDateState:i}),M.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-4 gap-y-2 self-end text-sm",children:[M.jsxs("span",{className:"whitespace-nowrap tabular-nums text-neutral-500",children:["Höhe ",s.elevationDegrees.toFixed(0),"° · Azimut"," ",s.azimuthDegrees.toFixed(0),"°"]}),M.jsxs("button",{type:"button",className:"flex items-center gap-2 whitespace-nowrap text-neutral-600 hover:text-amber-700",onClick:()=>{r(Tg(e)),i(id(n,t))},children:[M.jsx(_t,{icon:xu}),"Zurücksetzen"]})]})]})})},xg=({config:t,libreMap:e,location:r,state:n,setState:i,dateState:s,setDateState:a})=>{const[o,c]=z.useState(!1);return M.jsxs("div",{className:"w-full","data-test-id":"shadow-simulation-ribbon",children:[M.jsxs("div",{className:"flex items-center gap-1.5",children:[M.jsx(hd,{config:t,libreMap:e,state:n,setState:i,dateState:s,setDateState:a}),M.jsx("button",{type:"button",className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-black/5","aria-label":o?"Einstellungen ausblenden":"Einstellungen anzeigen","aria-expanded":o,onClick:()=>c(!o),"data-test-id":"shadow-simulation-ribbon-toggle",children:M.jsx(_t,{icon:o?Eu:bu})})]}),o&&M.jsx("div",{className:"mt-2 border-0 border-t border-solid border-gray-200 pt-2",children:M.jsx(_g,{location:r,state:n,setState:i,dateState:s,setDateState:a})})]})},Eg=z.lazy(()=>Ur(()=>import("./ShadowProjectionDebugView-D1KpcwiO.js"),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,12])).then(t=>({default:t.ShadowProjectionDebugView}))),bg=z.lazy(()=>Ur(()=>import("./ShadowSimulationDisplaySettingsPanel-IqGryK6Y.js"),__vite__mapDeps([13,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationDisplaySettingsPanel}))),Rg=z.lazy(()=>Ur(()=>import("./ShadowSimulationCurveSettings-BXdNAbxN.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationCurveSettings}))),Ag="#1677ff",jg=({config:t,debugEnabled:e=!0,displaySettingsEnabled:r=!0,libreMap:n,targeted:i,sharedState:s,setSharedState:a,sharedDateState:o,setSharedDateState:c})=>{var H,j;const{year:l,initialDayOfYear:u,initialMinutes:d,latitude:f=yn.latitude,longitude:g=yn.longitude,timeZone:h=fu,shadowAreaMeters:S,terrain:v,terrainSources:p,mapLibreTerrain:x,controlPosition:C="topleft",controlOrder:I=70,experimentalTiledShadows:R=!1}=t??{},D=rc(n,f,g),A=z.useMemo(()=>uu({terrain:v,terrainSources:p}),[v,p]),U=z.useMemo(()=>o??du({year:l,initialDayOfYear:u,initialMinutes:d,timeZone:h},D),[o,u,d,D,h,l]),E=s??A,L=z.useMemo(()=>e?E:{...E,showProjectionDebugView:!1,showTileDiagnostics:!1},[e,E]),q=o??U,V=z.useMemo(()=>p??(v?[{label:v.id,terrain:v}]:void 0),[v,p]),P=((H=V==null?void 0:V.find(({terrain:Y})=>Y.id===E.terrainSourceId))==null?void 0:H.terrain)??((j=V==null?void 0:V[0])==null?void 0:j.terrain);return z.useEffect(()=>{s||a(A)},[A,a,s]),z.useEffect(()=>{o||c(U)},[U,c,o]),i?M.jsx(xg,{config:t,libreMap:n,location:D,state:E,setState:a,dateState:q,setDateState:c}):M.jsxs(M.Fragment,{children:[n&&M.jsx(hu,{position:C,order:I,children:M.jsx(Iu,{title:E.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten",placement:"right",children:M.jsx(mu,{onClick:()=>a({...E,enabled:!E.enabled}),dataTestId:"shadow-simulation-control-button","aria-label":E.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten","aria-pressed":E.enabled,children:M.jsx(_t,{icon:Qo,style:E.enabled?{color:Ag}:void 0})})})}),M.jsx(yg,{tiledShadows:R,libreMap:n,shadowAreaMeters:S,terrain:P,mapLibreTerrain:x,terrainQuality:E.terrainQuality,location:D,state:L,dateState:q,setDateState:c}),E.controlStyle===wa.CURVE&&M.jsx(z.Suspense,{fallback:null,children:M.jsx(Rg,{location:D,dateState:q,setDateState:c,onClose:()=>a({...E,controlStyle:wa.QUICK})})}),r&&E.showDisplaySettings&&M.jsx(z.Suspense,{fallback:null,children:M.jsx(bg,{tiledShadows:R,debugEnabled:e,state:E,setState:a,terrainSources:V,map:n})}),e&&E.enabled&&E.showProjectionDebugView&&n&&M.jsx(z.Suspense,{fallback:null,children:M.jsx(Eg,{map:n,solarPosition:_n(q,D),settings:{showSunDebugVector:E.showSunDebugVector??!0,showTileBounds:E.showTileBounds??!0},onSettingsChange:Y=>a({...E,...Y}),onClose:()=>a({...E,showProjectionDebugView:!1})})})]})};export{Bg as M,Lr as S,ud as a,hd as b,md as c,jg as d,zg as e,Aa as f,Fu as g,kg as h,Hg as i,Fg as j,fs as k,Vg as l,Wg as p,Pa as r,Bu as s,gd as u};
