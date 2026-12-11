// Membuat data/modul/manifest.json dengan memindai data/modul/*/modul.json
// Jalankan dari folder proyek:  node tools/buat-manifest.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "modul");
const daftar = [], galat = [];
for (const nama of readdirSync(root)) {
  const dir = join(root, nama);
  if (!statSync(dir).isDirectory()) continue;
  const f = join(dir, "modul.json");
  if (!existsSync(f)) { galat.push(`${nama}: modul.json tidak ada`); continue; }
  const d = JSON.parse(readFileSync(f, "utf8"));
  const ids = new Set();
  for (const b of d.bab || []) {
    if (ids.has(b.id)) galat.push(`${nama}: id bab ganda "${b.id}"`); ids.add(b.id);
    for (const k of b.blok || []) if (k.type === "gambar" && !existsSync(join(dir, k.src))) galat.push(`${nama}/${b.id}: gambar tidak ada ${k.src}`);
  }
  daftar.push({ id: nama, judul: d.judul, deskripsi: d.subjudul || "", jumlah_bab: (d.bab || []).length });
}
if (galat.length) { console.error("KESALAHAN:\n- " + galat.join("\n- ")); process.exit(1); }
writeFileSync(join(root, "manifest.json"), JSON.stringify({ modul: daftar }, null, 1));
console.log(`manifest.json dibuat: ${daftar.length} modul`);
