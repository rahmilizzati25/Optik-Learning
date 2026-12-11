/* Mesin simulasi: membaca katalog.json (dari importer) lalu menghitung kecocokan lensa dan menjelaskan langkahnya. */
(function(g){
function r2(x){var s=x<0?-1:1;return s*Math.round(Math.abs(x)*100+1e-9)/100}
function f2(x){x=r2(x);return (x>=0?"+":"-")+Math.abs(x).toFixed(2)}
function ax90(a){return a<=90?a+90:a-90}
function toMinus(e){if(e.cyl>0)return {sph:e.sph+e.cyl,cyl:-e.cyl,axis:ax90(e.axis),trans:true,asli:e};return {sph:e.sph,cyl:e.cyl,axis:e.axis,trans:false,asli:e}}
function strongest(e){var a=e.sph,b=e.sph+e.cyl;return Math.abs(a)>=Math.abs(b)?a:b}
function pedoman(se){var a=Math.abs(se);if(a<=2)return {n:1.50,label:"CR-39 1.50 atau PNX 1.53"};if(a<=4)return {n:1.60,label:"indeks 1.60"};if(a<=6)return {n:1.67,label:"indeks 1.67"};return {n:1.67,label:"indeks 1.67 atau 1.74 (frame kecil)"}}
function sag(F,s,n){return s*s*Math.abs(F)/(2000*(n-1))}
function evalEye(p,e,ctx){ // e sudah minus-cyl
 var why=[],sc=e.sph+e.cyl,ca=Math.abs(e.cyl);
 if(e.sph<p.sph_min-1e-9||e.sph>p.sph_max+1e-9)why.push("SPH "+f2(e.sph)+" di luar "+f2(p.sph_max)+" s/d "+f2(p.sph_min));
 if(p.cyl_maks!==null&&ca>p.cyl_maks+1e-9)why.push("CYL "+f2(e.cyl)+" melebihi batas -"+p.cyl_maks.toFixed(2));
 if(p.sc_min!==null&&p.sc_max!==null&&(sc<p.sc_min-1e-9||sc>p.sc_max+1e-9))why.push("S+C "+f2(sc)+" di luar "+f2(p.sc_max)+" s/d "+f2(p.sc_min));
 if(p.tipe!=="SV"){if(ctx.add===null||isNaN(ctx.add))why.push("ADD belum diisi");else if(ctx.add<p.add_min-1e-9||ctx.add>p.add_max+1e-9)why.push("ADD +"+ctx.add.toFixed(2)+" di luar +"+p.add_min.toFixed(2)+" s/d +"+p.add_max.toFixed(2))}
 if(p.tipe==="Progresif"&&p.fitting_min!==null&&ctx.fit!==null&&!isNaN(ctx.fit)&&ctx.fit<p.fitting_min)why.push("Tinggi fitting "+ctx.fit+" mm kurang dari minimum "+p.fitting_min+" mm");
 var stok=false;if(p.stok&&p.stok.length)stok=p.stok.some(function(r){return ca>=r.cyl_dari-1e-9&&ca<=r.cyl_sampai+1e-9&&e.sph>=r.sph_min-1e-9&&e.sph<=r.sph_max+1e-9});
 return {ok:why.length===0,why:why,stok:stok&&why.length===0};
}
function diaStok(p,od,os,mbs){ // diameter stok yang melayani kedua mata
 var rows=[od,os].map(function(e){var ca=Math.abs(e.cyl);var r=p.stok.filter(function(r){return ca>=r.cyl_dari-1e-9&&ca<=r.cyl_sampai+1e-9&&e.sph>=r.sph_min-1e-9&&e.sph<=r.sph_max+1e-9})[0];return r?r.diameter:[]});
 var a=rows[0].filter(function(d){return rows[1].indexOf(d)>=0}).filter(function(d){return d>=mbs-1e-9}).sort(function(x,y){return x-y});return a[0]||null}
function diaRx(p,mbs){var a=(p.diameter||[]).filter(function(d){return d>=mbs-1e-9}).sort(function(x,y){return x-y});return a[0]||null}
function hitung(inp,kat){
 var L=[],od=toMinus(inp.od),os=toMinus(inp.os);
 L.push("Langkah 1. Samakan bentuk resep (silinder minus).");
 [["OD",od],["OS",os]].forEach(function(x){var e=x[1];L.push("  "+x[0]+": "+(e.trans?("ditranspose dari "+f2(e.asli.sph)+" "+f2(e.asli.cyl)+" x "+e.asli.axis+" menjadi "):"sudah minus-cyl: ")+f2(e.sph)+" "+f2(e.cyl)+" x "+e.axis)});
 var seR=od.sph+od.cyl/2,seL=os.sph+os.cyl/2;
 L.push("Langkah 2. Hitung SE dan meridian terkuat tiap mata.");
 L.push("  OD: SE = "+f2(od.sph)+" + ("+f2(od.cyl)+"/2) = "+f2(seR)+" ; S+C = "+f2(od.sph+od.cyl)+" ; meridian terkuat = "+f2(strongest(od)));
 L.push("  OS: SE = "+f2(os.sph)+" + ("+f2(os.cyl)+"/2) = "+f2(seL)+" ; S+C = "+f2(os.sph+os.cyl)+" ; meridian terkuat = "+f2(strongest(os)));
 var kuatKanan=Math.abs(seR)>=Math.abs(seL),se=kuatKanan?seR:seL,ped=pedoman(se),eyeK=kuatKanan?od:os;
 L.push("Langkah 3. Mata paling kuat: "+(kuatKanan?"OD":"OS")+" (|SE| = "+Math.abs(r2(se)).toFixed(2)+"). Menurut pedoman modul: "+ped.label+". Kedua lensa harus memakai material dan desain yang sama.");
 var fpd=inp.A+inp.DBL,dec=(fpd-inp.PD)/2,mbs=inp.ED+2*Math.abs(dec)+2;
 L.push("Langkah 4. Frame PD = A + DBL = "+inp.A+" + "+inp.DBL+" = "+fpd+" mm. Decentration = ("+fpd+" - "+inp.PD+")/2 = "+dec+" mm per mata "+(dec>0?"ke arah hidung":dec<0?"ke arah telinga":"(tidak digeser)")+".");
 L.push("Langkah 5. MBS = ED + 2 x dec + 2 = "+inp.ED+" + "+(2*Math.abs(dec))+" + 2 = "+mbs+" mm.");
 var addv=isNaN(inp.add)?null:inp.add,ctx={add:addv,fit:isNaN(inp.fit)?null:inp.fit};
 var sRad=inp.ED/2+Math.abs(dec),Fm=strongest(eyeK);
 var hasil=kat.produk.filter(function(p){return p.tipe===inp.tipe}).map(function(p){
  var a=evalEye(p,od,ctx),b=evalEye(p,os,ctx),ok=a.ok&&b.ok,status="Tidak tersedia",dia=null,why=a.why.map(function(x){return "OD: "+x}).concat(b.why.map(function(x){return "OS: "+x}));
  if(ok){
   if(/Stok/.test(p.pasokan)&&a.stok&&b.stok){dia=diaStok(p,od,os,mbs);if(dia)status="Stok (precal)";else why.push("Diameter stok tidak cukup untuk MBS "+mbs+" mm")}
   if(status==="Tidak tersedia"&&/Rx/.test(p.pasokan)){dia=diaRx(p,mbs);if(dia||!(p.diameter&&p.diameter.length))status="Rx (pesan khusus)";else why.push("Diameter lensa bulat produk tidak cukup untuk MBS "+mbs+" mm")}
   if(status==="Tidak tersedia"&&!why.length)why.push(a.stok!==b.stok?"Salah satu mata di luar rentang stok; aturan modul: pesan keduanya Rx, tetapi produk ini tidak melayani Rx":"Pasokan produk tidak sesuai")
  }
  var tc=Fm<0||(Fm===0)?1.5:(Fm>0&&strongest(eyeK)>0?1.0:1.5),g=sag(Fm,sRad,p.indeks);
  var tebal=(Fm<0?"tepi":"tengah"),mm=(Fm<0?1.5:1.0)+g;
  return {p:p,status:status,why:why,dia:dia,tebal:mm,tebalLabel:tebal};
 });
 var ok=hasil.filter(function(h){return h.status!=="Tidak tersedia"}).sort(function(x,y){return x.p.indeks-y.p.indeks||((x.p.harga||1e12)-(y.p.harga||1e12))});
 var paket={};
 if(ok.length){
  var sei=ok.filter(function(h){return h.p.indeks>=ped.n-1e-9})[0]||ok[ok.length-1];
  paket.seimbang=sei;
  var lower=ok.filter(function(h){return h.p.indeks<sei.p.indeks-1e-9}).pop();if(lower)paket.hemat=lower;
  var upper=ok.filter(function(h){return h.p.indeks>sei.p.indeks+1e-9})[0];if(upper)paket.premium=upper;
  if(sei.p.indeks<ped.n-1e-9)L.push("  Perhatian: tidak ada produk eligible yang mencapai target indeks "+ped.n.toFixed(2)+"; dipilih indeks tertinggi yang tersedia.");
 }
 L.push("Langkah 6. Cocokkan dengan katalog ("+inp.tipe+"). "+ok.length+" dari "+hasil.length+" produk bisa melayani kedua mata."+(ok.length?"":" Tidak ada produk yang cocok. Periksa alasan di tabel."));
 if(paket.seimbang)L.push("Langkah 7. Paket Seimbang: "+paket.seimbang.p.nama+" ("+paket.seimbang.status+(paket.seimbang.dia?", lensa bulat "+paket.seimbang.dia+" mm":"")+"). Perkiraan tebal "+paket.seimbang.tebalLabel+" mata terkuat sekitar "+paket.seimbang.tebal.toFixed(1)+" mm (s = "+r2(sRad)+" mm, F = "+f2(Fm)+").");
 var diff=Math.abs(seR-seL);
 L.push("Langkah 8. Selisih SE kanan-kiri = "+diff.toFixed(2)+" D"+(diff>=2?" (cukup besar: periksa ketidakseimbangan prisma dan konsultasikan bila perlu).":" (aman)."));
 return {od:od,os:os,seR:seR,seL:seL,ped:ped,fpd:fpd,dec:dec,mbs:mbs,hasil:hasil,paket:paket,langkah:L,diff:diff,sRad:sRad,F:Fm};
}
function acak(level){
 function R(a,b){return a+Math.random()*(b-a)}function q(x){return Math.round(x*4)/4}function pick(a){return a[Math.floor(Math.random()*a.length)]}
 var cfg={mudah:{s:[-3,-0.5],c:[0,-1],plus:0,pr:0},sedang:{s:[-6,-2],c:[0,-2],plus:0.25,pr:0},sulit:{s:[-9,-3],c:[-0.5,-3],plus:0.5,pr:0.3}}[level]||{s:[-3,-0.5],c:[0,-1],plus:0,pr:0};
 function mata(){var plusLens=level==="sulit"&&Math.random()<0.25,s=plusLens?q(R(1,5)):q(R(cfg.s[0],cfg.s[1])),c=Math.random()<0.7?q(R(cfg.c[1],cfg.c[0])):0;if(c===0&&level!=="mudah")c=-0.5;
  var ax=Math.max(5,Math.min(180,Math.round(R(5,180)/5)*5));if(c===0)ax=0;
  if(c!==0&&Math.random()<cfg.plus){return {sph:s+c,cyl:-c,axis:ax90(ax)}}return {sph:s,cyl:c,axis:ax}}
 var od=mata(),os=mata(),A=Math.round(R(48,56)),DBL=Math.round(R(16,22)),ED=A+Math.round(R(2,8)),fpd=A+DBL,PD=fpd-2*Math.round(R(-1,4));
 var prog=Math.random()<cfg.pr;
 return {od:od,os:os,A:A,DBL:DBL,ED:ED,B:Math.round(R(34,44)),PD:PD,tipe:prog?"Progresif":"SV",add:prog?q(R(1,2.75)):NaN,fit:prog?Math.round(R(17,24)):NaN};
}
g.Simulasi={hitung:hitung,acak:acak,f2:f2,r2:r2,pedoman:pedoman};
})(window);
