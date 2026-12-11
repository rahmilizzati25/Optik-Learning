/* Menyisipkan menu atas di setiap halaman. Jalur dihitung dari lokasi file ini, jadi aman di Live Server maupun Netlify. */
(function(){
var src=document.currentScript.src,root=src.replace(/assets\/js\/nav\.js.*$/,"");
var items=[["Beranda",""],["Modul","modul/"],["Latihan","latihan/"],["Simulasi","simulasi/"],["Admin","admin/importer-katalog.html"]];
var here=location.pathname;
var nav=document.createElement("nav");nav.className="site-nav";
nav.innerHTML='<a class="brand" href="'+root+'">Optic Learning Center</a>'+items.map(function(i){var h=root+i[1];var on=i[1]&&here.indexOf("/"+i[1].split("/")[0])>=0;return '<a href="'+h+'"'+(on?' class="on"':'')+'>'+i[0]+'</a>'}).join("");
var l=document.createElement("link");l.rel="stylesheet";l.href=root+"assets/css/site.css";document.head.appendChild(l);
document.body.insertBefore(nav,document.body.firstChild);
})();
