/* OpticModul: menampilkan modul-faset.json sebagai halaman rapi (tabel, gambar, kotak, soal).
   Pakai:  OpticModul.mount(document.getElementById("modul"), "modul-faset.json", {base:""});
   base = awalan folder jika file JSON dan images ada di folder lain, contoh "/modul-faset/". */
(function(g){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function blok(b,base){
 var t=b.type;
 if(t==="judul")return '<h3 id="'+esc(b.id)+'">'+esc(b.teks)+'</h3>';
 if(t==="paragraf")return '<p class="'+(b.kecil?"kecil":"")+'">'+b.html+'</p>';
 if(t==="daftar")return '<ul>'+b.item.map(function(i){return '<li>'+i+'</li>'}).join("")+'</ul>';
 if(t==="gambar")return '<figure class="gambar"><img src="'+base+esc(b.src)+'" alt="'+esc(b.alt)+'" loading="lazy"><figcaption><b>'+esc(b.label)+'.</b> '+esc(b.keterangan)+'</figcaption></figure>';
 if(t==="kotak")return '<aside class="kotak '+esc(b.jenis)+'"><strong>'+b.judul+'</strong><div>'+b.html+'</div></aside>';
 if(t==="tabel"){
  var cg=b.lebar.map(function(w){return '<col style="width:'+w+'%">'}).join("");
  var hd=b.kepala?'<thead><tr>'+b.kepala.map(function(x){return '<th>'+x+'</th>'}).join("")+'</tr></thead>':"";
  var bd='<tbody>'+b.baris.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join("")+'</tr>'}).join("")+'</tbody>';
  return '<div class="tabel-wrap"><table><colgroup>'+cg+'</colgroup>'+hd+bd+'</table></div>';
 }
 if(t==="form_resep"){
  var h='<thead><tr><th rowspan="2"></th><th colspan="4">RIGHT / KANAN</th><th colspan="4">LEFT / KIRI</th><th rowspan="2">PD (PUPIL DISTANCE)</th></tr><tr>'+["SPH","CYL","AX","VA","SPH","CYL","AX","VA"].map(function(x){return '<th>'+x+'</th>'}).join("")+'</tr></thead>';
  var rows=["Distance","Add"].map(function(n,i){return '<tr><th scope="row">'+n+'</th>'+b.nilai[i].map(function(x){return '<td>'+(x||"&nbsp;")+'</td>'}).join("")+'</tr>'}).join("");
  return '<figure class="form"><div class="tabel-wrap"><table class="form-resep">'+h+'<tbody>'+rows+'</tbody></table></div>'+(b.keterangan?'<figcaption>'+b.keterangan+'</figcaption>':'')+'</figure>';
 }
 if(t==="soal"){
  var op=b.opsi?'<ol type="A" class="opsi">'+b.opsi.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>':"";
  var cat=b.catatan?'<p class="kecil">'+esc(b.catatan)+'</p>':"";
  return '<details class="soal"><summary><span class="no">Soal '+b.id+'</span> <span class="lv '+b.level+'">'+b.level+'</span> '+esc(b.soal)+'</summary>'+cat+op+
   '<div class="jawab"><p><b>Jawaban:</b> '+esc(b.jawaban)+'</p><p><b>Cara:</b></p><ol>'+b.langkah.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol><p><b>Alasan:</b> '+esc(b.alasan)+'</p></div></details>';
 }
 return "";
}
function judulBab(c){return (c.nomor?("Bab "+c.nomor+". "):"")+c.judul}
function mount(el,url,opt){
 opt=opt||{};var base=opt.base||"";el.classList.add("om-modul");
 fetch(base+url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){
  el.innerHTML='<div class="layout"><nav class="toc" aria-label="Daftar isi"><div class="toc-judul">Daftar isi</div>'+
   d.bab.map(function(c){return '<a href="#'+c.id+'" data-id="'+c.id+'">'+esc(judulBab(c))+'</a>'}).join("")+
   '</nav><main class="isi"><header><h1>'+esc(d.judul)+'</h1><p class="sub">'+esc(d.subjudul)+'</p></header><div id="om-bab"></div></main></div>';
  var box=el.querySelector("#om-bab"),links=el.querySelectorAll(".toc a");
  function show(id){
   var i=0;d.bab.forEach(function(c,k){if(c.id===id)i=k});var c=d.bab[i];
   box.innerHTML='<section class="bab" id="'+c.id+'"><h2>'+esc(judulBab(c))+'</h2>'+c.blok.map(function(b){return blok(b,base)}).join("")+'</section>'+
    '<div class="nav-bab"><button data-go="'+(i>0?d.bab[i-1].id:"")+'" '+(i>0?"":"disabled")+'>Sebelumnya</button><button data-go="'+(i<d.bab.length-1?d.bab[i+1].id:"")+'" '+(i<d.bab.length-1?"":"disabled")+'>Berikutnya</button></div>';
   links.forEach(function(a){a.classList.toggle("aktif",a.dataset.id===c.id)});
   box.querySelectorAll("[data-go]").forEach(function(btn){btn.addEventListener("click",function(){if(btn.dataset.go){location.hash=btn.dataset.go;window.scrollTo(0,0)}})});
  }
  function route(){show((location.hash||"").replace("#","")||d.bab[0].id)}
  window.addEventListener("hashchange",route);route();
 }).catch(function(e){el.innerHTML='<p>Gagal memuat modul ('+esc(e.message)+'). Pastikan dibuka lewat server (bukan file://) atau pakai modul-faset-lengkap.html.</p>'});
}
g.OpticModul={mount:mount,renderBlok:blok};
})(window);
