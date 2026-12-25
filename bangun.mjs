/* Membuka cdid-roleplay.zip lalu menyusun website. Berkas ini tidak perlu diubah saat memperbarui website. */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'; import { inflateRawSync } from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const ZIP = 'cdid-roleplay.zip', kerja = path.resolve('.kerja');
const z = await readFile(ZIP).catch(() => { console.error(`${ZIP} tidak ada di repo. Unggah berkas itu ke halaman depan repo, jangan diekstrak.`); process.exit(1); });
let e = z.length - 22; while (e >= 0 && z.readUInt32LE(e) !== 0x06054b50) e--;
if (e < 0) { console.error(`${ZIP} rusak. Unggah ulang.`); process.exit(1); }
await rm(kerja, { recursive: true, force: true });
for (let i = 0, p = z.readUInt32LE(e + 16); i < z.readUInt16LE(e + 10); i++) {
  const cara = z.readUInt16LE(p + 10), n = z.readUInt32LE(p + 20), pn = z.readUInt16LE(p + 28), awal = z.readUInt32LE(p + 42), nama = z.toString('utf8', p + 46, p + 46 + pn); p += 46 + pn + z.readUInt16LE(p + 30) + z.readUInt16LE(p + 32);
  const ke = path.join(kerja, nama); if (nama.endsWith('/')) continue; if (!ke.startsWith(kerja + path.sep)) throw new Error('Nama berkas tidak wajar: ' + nama);
  const m = awal + 30 + z.readUInt16LE(awal + 26) + z.readUInt16LE(awal + 28), isi = z.subarray(m, m + n); await mkdir(path.dirname(ke), { recursive: true }); await writeFile(ke, cara === 8 ? inflateRawSync(isi) : isi);
}
await (await import(pathToFileURL(path.join(kerja, 'cdid-roleplay/vercel/rakit.mjs')))).rakit(process.cwd());
await rm(kerja, { recursive: true, force: true }); console.log('Website selesai disusun.');
