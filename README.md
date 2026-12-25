# Portal Kejohanan Olahraga

Web app statik (HTML, CSS, JavaScript biasa) untuk memaparkan jadual acara, keputusan, kutipan pingat pasukan dan rekod kejohanan. Tiada rangka kerja atau pemasangan diperlukan.

## Struktur fail

| Fail | Fungsi |
|---|---|
| `index.html` | Susun atur halaman dan tab navigasi |
| `styles.css` | Reka bentuk dan responsif |
| `app.js` | Logik: kiraan detik, tab, carian jadual/keputusan, susunan pingat |
| `data.js` | Data kejohanan (gantikan dengan data sebenar) |

## Cara menjalankan

Buka `index.html` terus dalam pelayar, atau jalankan pelayan tempatan:

```powershell
cd D:\Claude-Workspace\olahraga-app
python -m http.server 8000
```

Kemudian buka http://127.0.0.1:8000 dalam pelayar.

## Menyesuaikan data

Edit `data.js`. Setiap bahagian (`acara`, `keputusan`, `pasukan`, `rekod`, `pengumuman`) ialah tatasusunan objek biasa. Untuk data yang kerap berubah, pertimbangkan untuk menyimpan data dalam Google Sheets atau pangkalan data dan memuat turunnya melalui `fetch()`.

## Langkah seterusnya yang disyorkan

- Sambungkan data kepada sumber sebenar (Google Sheets, API, atau pangkalan data).
- Tambah borang pendaftaran peserta dengan pengesahan pada bahagian pelayan.
- Tambah mod gelap atau sokongan dwibahasa jika diperlukan.
