# High-Performance E-commerce Product API (Node.js)

Dokumen ini menjelaskan arsitektur dan fitur utama API produk yang dirancang untuk mempercepat respons pengambilan katalog produk menggunakan **Redis cache**.

## 🎯 Tujuan Utama
Mempercepat waktu respons pengambilan data produk (list & detail) dengan memanfaatkan caching Redis, sambil tetap menjaga konsistensi data melalui invalidasi cache saat terjadi perubahan di database.

---

## 🚀 Fitur Utama

### 1) Get Product List & Detail (Low Latency)
- Endpoint menyediakan:
  - **Daftar produk** (misalnya `/api/products`)
  - **Detail produk** berdasarkan `productId` (misalnya `/api/products/:id`)
- Respons dioptimalkan untuk **latensi rendah** dengan mengambil data dari Redis jika tersedia.

### 2) Automated Cache-Aside Pattern (Cache-aside)
- API mengikuti pola **Cache-Aside**:
  1. Cek Redis terlebih dahulu.
  2. Jika **cache hit**, kembalikan data dari Redis.
  3. Jika **cache miss**, ambil data dari database (misal MongoDB, PostgreSQL, dsb.).
  4. Simpan hasil ke Redis untuk request berikutnya.
- Tujuan: mengurangi beban database, sekaligus menjaga respons tetap cepat.

### 3) Cache Invalidation (Consistency)
- Saat ada update / delete produk di database, sistem melakukan **invalidasi cache otomatis** agar data tetap konsisten.
- Contoh skenario:
  - Update harga/stock -> hapus cache produk terkait.
  - Tambah/hapus produk -> hapus cache daftar produk.
- Dengan demikian, request selanjutnya akan memuat data terbaru dari database dan kembali menyimpan ke Redis.

---

## 🧩 Komponen Utama (Arsitektur)

1. **API Server (Node.js)**
   - Framework: Express / Fastify atau sejenis.
   - Route utama: `/api/products`, `/api/products/:id`.

2. **Database**
   - Menyimpan data produk (misalnya: PostgreSQL, MongoDB, MySQL).

3. **Redis Cache**
   - Menyimpan data list produk DAN detail produk.
   - Menggunakan key yang deskriptif seperti:
     - `products:list`
     - `products:detail:<productId>`

---

## ✅ Rekomendasi Implementasi

### Key Redis
- `products:list` → cache daftar produk.
- `products:detail:<id>` → cache detail produk individual.

### Expiration (TTL)
- Atur TTL (misal 60–300 detik) untuk mencegah cache staleness bila update tidak terdeteksi.

### Invalidasi Otomatis
- Setelah operasi `create/update/delete` di database:
  - `DEL products:list`
  - `DEL products:detail:<id>` (jika relevan)

---

## 📌 Catatan Tambahan
- Kunci dari performa adalah menjaga **kombinasi cache hit rate tinggi + invalidasi tepat waktu**.
- Pastikan operasi penulisan (update/delete) tidak hanya memodifikasi database, tetapi juga membersihkan cache yang relevan.

---

(📝 Dokumen ini dibuat sebagai panduan ringkas implementasi caching pada API produk dengan fokus pada performa, konsistensi, dan skala.)
