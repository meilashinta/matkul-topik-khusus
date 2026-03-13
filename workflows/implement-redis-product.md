# Workflow: Implement Redis Caching for Product Module

Dokumen ini menjelaskan langkah-langkah yang harus diikuti untuk menerapkan Redis sebagai cache pada modul produk.

## 1) Cache Key Naming (Konvensi Penamaan)
- Gunakan konvensi penamaan yang konsisten dan deskriptif untuk memudahkan debugging dan invalidasi.
- Contoh konvensi:
  - `product:list` → untuk cache daftar produk.
  - `product:id:{id}` → untuk cache detail produk dengan id tertentu.

## 2) Serialization
- Redis menyimpan data sebagai string, sehingga objek JavaScript harus di-serialize ke JSON saat menyimpan.
- **Simpan**: `JSON.stringify(data)`
- **Ambil**: `JSON.parse(value)`
- Pastikan menangani kasus nilai null/undefined (misal: cache miss) agar tidak menyebabkan error JSON parsing.

## 3) TTL Strategy (Time To Live)
- Tetapkan TTL yang optimal untuk menghindari data stale sambil tetap menjaga cache hit rate.
- Rekomendasi: gunakan TTL antara **60–300 detik** (1–5 menit) untuk data produk yang jarang berubah.
- TTL yang lebih pendek cocok untuk data yang sering diperbarui, sementara TTL lebih panjang cocok untuk data yang relatif stabil.

## 4) Logic Implementation (Service Layer)
- Tempatkan logika cache di **Service Layer** agar terpisah dari logika bisnis utama dan repository.
- Buat helper function atau class di service yang menangani:
  - Membuat cache key (mengikuti konvensi di atas).
  - Mencoba membaca dari Redis (cache hit).
  - Bila cache miss, memanggil repository untuk mengambil dari database.
  - Menulis hasil ke Redis dengan TTL.
  - Invalidasi cache saat ada perubahan data (update/delete).

### Contoh alur (read path)
1. Minta data produk di `ProductService.getProductById(id)`.
2. Buat key: `product:id:${id}`.
3. Cek Redis:
   - Jika ada: parse dan kembalikan.
   - Jika tidak ada:
     - Ambil dari `ProductRepository.findById(id)`.
     - Simpan ke Redis dengan `set(key, JSON.stringify(result), { EX: ttl })`.
     - Kembalikan data.

### Contoh alur (write path)
1. Saat update/delete produk, lakukan update di database melalui repository.
2. Hapus cache terkait:
   - `DEL product:id:${id}`
   - `DEL product:list` (jika perubahan memengaruhi daftar)

---

> 💡 Dengan memusatkan logika caching di Service Layer, kita menjaga kode tetap bersih, mudah diuji, dan sesuai dengan arsitektur yang ditetapkan di `docs/architecture.md`.
