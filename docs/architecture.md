# Arsitektur High-Performance E-commerce Product API

Dokumen ini merinci desain arsitektur untuk sistem API produk yang menggunakan pola **Service Layer + Repository Pattern** (`Controller → Service → Repository → Model`) dengan fokus pada performa, skalabilitas, dan konsistensi data.

---

## 🧱 1) Tech Stack

- **Backend**: Node.js (JavaScript)
- **Database Relasional**: PostgreSQL (sebagai sumber data utama)
- **Cache Layer**: Redis (menyediakan akses cepat untuk pembacaan data)

---

## 🔁 2) Alur Cache Layer (Cache-Aside)

### 📌 Konsep Umum
1. **Klien** melakukan request ke endpoint (misalnya `/api/products` atau `/api/products/:id`).
2. **Controller** menerima request lalu memanggil logic bisnis di **Service**.
3. **Service** menerapkan pola **Cache-Aside**:
   - Cek apakah data tersedia di **Redis**.
   - Jika **cache hit** → kembalikan data dari Redis.
   - Jika **cache miss** → minta data ke **Repository** (database), lalu simpan hasilnya ke Redis untuk permintaan berikutnya.

### 🔄 Alur Kerja Detil (Read Flow)
1. **Controller** menerima request.
2. **Service** membentuk `cacheKey` (misal: `products:list` atau `products:detail:<id>`).
3. **Service** meminta data dari **Redis**:
   - Jika ada: parse/deserialize, lalu kembalikan ke controller.
   - Jika tidak ada:
     - Memanggil **Repository** untuk query PostgreSQL.
     - Menyimpan hasil ke Redis (serialized JSON) dengan TTL (misal 60-300 detik).
     - Kembalikan data ke controller.

> 🎯 Tujuan: Menurunkan jumlah query ke PostgreSQL dan mempercepat respons dengan memanfaatkan cache memori yang cepat.

### 🧹 Cache Invalidation (Write Flow)
Saat ada perubahan pada data produk (create/update/delete), **Service** melakukan:
1. Update data di **Repository** (PostgreSQL).
2. Hapus (invalidate) cache terkait di **Redis**:
   - `DEL products:list` (agar daftar produk memuat data terbaru)
   - `DEL products:detail:<id>` (agar detail produk ter-refresh saat permintaan berikutnya)

> ⚠️ Penting: invalidasi cache harus dilakukan setiap kali ada perubahan yang mempengaruhi data yang dicache.

---

## 🧩 3) Lapisan Arsitektur (Service Layer + Repository Pattern)

```text
Client → Controller → Service → Repository → Model → PostgreSQL
                                ↳ Redis Cache
```

### ✅ Controller
- Bertugas menerima request HTTP, mem-validasi input, dan mengembalikan response.
- Tidak berisi logic bisnis yang kompleks.

### ✅ Service (Business Logic)
- Menangani alur cache dan logika aplikasi.
- Memanggil Repository untuk operasi database.
- Menjalankan invalidasi cache setelah operasi penulisan.

### ✅ Repository (Data Access Layer)
- Bertanggung jawab melakukan query ke PostgreSQL.
- Mengelola query SQL/ORM (misal: `knex`, `pg`, `sequelize`.
- Mengabstraksi detail database dari service.

### ✅ Model
- Menyediakan tipe/struktur data (DTO) yang mewakili entitas produk.
- Bisa berupa class/JS object yang mempermudah validasi dan normalisasi.

---

## 🌐 4) Infrastruktur & Skala (Web Server vs Database Tier)

### 🏗️ Pemisahan Web Server dan Database Tier
- **Web Server (Node.js)** berdiri sendiri, di-deploy di beberapa instance (horizontal scaling).
- **Database (PostgreSQL)** dijalankan pada cluster/instance yang terpisah (dengan replikasi/HA).
- **Redis Cache** biasanya ditempatkan di tier terpisah (Cluster/Managed Redis) dan dapat diakses oleh semua instance web.

### 📈 Skalabilitas
- **Horizontal scale (stateless web layer)**: Tambah/mengurangi jumlah server Node.js tanpa memengaruhi state karena semua state baca/tulis berada di PostgreSQL + Redis.
- **Skalabilitas database**:
  - PostgreSQL: skalasi vertikal / read-replica / sharding.
  - Redis: cluster mode / read replicas.

### 🔐 Jaringan & Keamanan
- Pisahkan jaringan (VPC/Subnet) antara web tier dan database tier.
- Gunakan koneksi terenkripsi (TLS) antara Node.js ⇄ PostgreSQL dan Node.js ⇄ Redis.

---

## 📌 Ringkasan
- Topologi: `Client → Node.js API → (Redis cache ↔ PostgreSQL)`
- Pattern utama: **Service Layer + Repository Pattern**.
- Tujuan utama: **mengurangi latensi read** dengan cache, sambil menjaga **konsistensi** melalui invalidasi.

(📄 Dokumen ini dapat dijadikan referensi arsitektur untuk tim pengembang/DevOps saat membangun dan mengoperasikan API produk.)
