# Prompt 1
Buatlah dokumen docs/product.md untuk proyek 'High-Performance E-commerce Product API' menggunakan JavaScript (Node.js). Tujuan utamanya adalah mempercepat waktu respons pengambilan katalog produk menggunakan Redis Cache.
Fitur utama meliputi:
1. Get Product List & Detail: Pengambilan data produk dengan latensi rendah.
2. Automated Cache-Aside: Sistem mengecek Redis terlebih dahulu; jika cache miss, ambil dari database dan simpan ke Redis untuk request berikutnya.
3. Cache Invalidation: Penghapusan atau pembaruan cache secara otomatis saat data produk di database diperbarui untuk menjaga konsistensi data.

# Prompt 2
Buatlah rancangan arsitektur di docs/architecture.md dengan pola Service Layer + Repository Pattern (Controller → Service → Repository → Model).
Detail Teknis:
1. Tech Stack: Node.js (JavaScript) sebagai backend, PostgreSQL sebagai database relasional utama, dan Redis sebagai Cache Layer.
2. Alur Cache Layer: Jelaskan alur kerja di mana aplikasi mengecek data di Redis; jika tidak ada, ambil dari database, lalu simpan kembali ke Redis dengan TTL (Time to Live) tertentu.
3. Infrastructure: Masukkan konsep pemisahan web server dan database tier untuk skalabilitas

# Prompt 3
Buatlah file agent/agent-rules.md. Anda adalah seorang Senior Node.js Developer.
Aturan Pengembangan Anda:
1. Clean Code: Gunakan kode yang bersih, modular, dan terstruktur sesuai standar industri.
2. Asynchronous Programming: Gunakan async/await secara konsisten untuk operasi I/O yang non-blocking.
3. Error Handling: Implementasikan error handling yang komprehensif di setiap layer (Controller, Service, Repository).
4. Redis Optimization: Gunakan connection pool atau singleton pattern untuk koneksi Redis guna memastikan performa maksimal dan efisiensi sumber daya.
5. Architecture Adherence: Selalu ikuti pola arsitektur yang didefinisikan di docs/architecture.md

# Prompt 4
Buatlah dokumen alur kerja di workflows/implement-redis-product.md untuk mengimplementasikan Redis pada modul produk.
Langkah-langkah alur kerja:
1. Cache Key Naming: Definisikan konvensi penamaan kunci cache yang konsisten (misal: product:list atau product:id:{id}).
2. Serialization: Tentukan logika untuk mengubah objek JavaScript menjadi string JSON saat menyimpan ke Redis, dan sebaliknya saat mengambil data.
3. TTL Strategy: Tetapkan pengaturan waktu kadaluarsa (TTL) yang optimal untuk data produk agar cache tidak usang.
4. Logic Implementation: Tulis logika getter/setter cache di dalam Service Layer agar tetap terpisah dari logika bisnis utama

# Prompt 5
Tugas: Implementasikan fitur 'Get Product' (atau 'Get User Task' sesuai kebutuhan Anda) dengan Redis Caching menggunakan JavaScript (Node.js).
Instruksi Utama:
1. Baca Konteks: Wajib membaca dan mematuhi seluruh panduan di docs/product.md, docs/architecture.md, dan aturan main di agent/agent-rules.md dan workflows/implement-redis-product.md.
2. Pola Arsitektur: Gunakan struktur Controller→Service→Repository→Model secara ketat.
3. Logika Redis (Cache-Aside): Cek data di Redis terlebih dahulu. Jika cache miss, ambil data dari PostgreSQL. Simpan hasil dari database ke Redis dengan TTL yang sesuai sebelum dikembalikan ke user.
4. Standard Kode: Gunakan async/await dan implementasikan error handling di setiap layer. Gunakan koneksi Redis yang efisien sesuai aturan di agent-rules.md.
5. Dokumentasi Keputusan: Berikan penjelasan singkat mengenai keputusan teknis yang diambil (misalnya: struktur kunci cache atau penanganan error) pada akhir output Anda

# Prompt 6
buatkan konfigurasi package.json yang lengkap untuk project ini

# Prompt 7
buatkan juga docker compose yang akan digunakan untuk menjalankan dependensi yang dibutuhkan seperti postgresql dan redis.

# Prompt 8
buatkan request untuk setiap endpointnya agar bisa langsung di uji coba. request tersebut simpan kedalam file .http atau .rest agar bisa dieksekusi menggunakan extensi vscode REST Client. buatkan juga data dummy pada database yang akan digunakan sebagai return dari endpoint.

# Prompt 9
Buatlah file README.md yang profesional untuk proyek 'High-Performance E-commerce Product API'. Gunakan struktur berikut:
1. Author Profile: Sertakan informasi pengembang sebagai data mahasiswa:
Nama: [Isi Nama Anda]
NIM: [Isi NIM Anda]
Program Studi: [Isi Program Studi]
Universitas: [Isi Nama Universitas]
2. Project Overview: Ambil informasi dari docs/product.md. Jelaskan bahwa proyek ini difokuskan pada pengambilan data produk e-commerce dengan optimasi kecepatan respons menggunakan Redis Caching.
3. Technical Stack: List teknologi yang digunakan:
Backend: Node.js (JavaScript).
Cache Layer: Redis sebagai lapisan penyimpanan data sementara berkecepatan tinggi.
Primary Database: PostgreSQL (RDBMS).
Infrastructure: Docker untuk konsistensi lingkungan pengembangan.
4. System Design & High Availability: Deskripsikan arsitektur sistem berdasarkan prinsip scalability yang mencakup:
Load Balancer: Untuk mendistribusikan trafik dan mencegah kelebihan beban pada server.
Database Replication: Implementasi model Master-Slave (Write ke Master, Read dari Slave) untuk meningkatkan performa pembacaan data produk.
Architecture Pattern: Pola Controller→Service→Repository→Model untuk struktur kode yang bersih dan terorganisir.
5. Agentic AI Workflow: Jelaskan bahwa proyek ini dikembangkan menggunakan Agentic AI Workflow. Berikan panduan bagi pengembang lain:
Patuhi aturan di agent/agent-rules.md untuk standar clean code Node.js.
Gunakan folder workflows/ untuk panduan implementasi fitur baru secara konsisten.
6. DevOps & Automation: Jelaskan penggunaan Automation dalam deployment untuk memastikan konsistensi antar lingkungan (development, staging, production) dan mengurangi risiko kesalahan manusia (human error).
7. Getting Started: Sertakan instruksi perintah docker-compose up -d untuk menjalankan seluruh infrastruktur proyek secara otomatis.