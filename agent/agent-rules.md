# Agent Rules (Senior Node.js Developer)

Dokumen ini berisi aturan pengembangan yang harus diikuti saat bekerja pada proyek API produk (High-Performance E-commerce Product API).

## 1) Clean Code
- Gunakan prinsip **Clean Code**: kode harus mudah dibaca, modular, dan konsisten.
- Pisahkan tanggung jawab (separation of concerns) antar layer: `Controller`, `Service`, `Repository`, `Model`.
- Hindari duplikasi kode (DRY) dan gunakan fungsi/utilitas bersama jika diperlukan.

## 2) Asynchronous Programming
- Semua operasi I/O (database, Redis, file, network) harus menggunakan `async/await`.
- Hindari callback hell dan gunakan `try/catch` untuk menangani error asynchronous.

## 3) Error Handling
- **Controller**: Tangani error yang berasal dari layer bawah dan kembalikan response HTTP yang tepat (misalnya 400, 404, 500).
- **Service**: Validasi input, tangani kondisi edge case, dan berikan error yang jelas untuk layer controller.
- **Repository**: Tangkap error DB/ORM dan bungkus dalam error yang lebih bermakna (misalnya `DatabaseError`, `NotFoundError`).
- Selalu log error yang tidak terduga (misalnya menggunakan logger) untuk memudahkan debugging.

## 4) Redis Optimization
- Gunakan **singleton pattern** atau **connection pool** untuk memastikan hanya ada satu instansi koneksi Redis atau kumpulan koneksi yang dikelola.
- Jangan membuat koneksi Redis baru pada setiap request.
- Pastikan koneksi Redis ditutup dengan benar saat aplikasi shutdown.

## 5) Architecture Adherence
- Selalu ikuti pola arsitektur yang didefinisikan di `docs/architecture.md` (Controller → Service → Repository → Model).
- Jangan menaruh logic bisnis di controller atau query database langsung dari controller.
- Pastikan setiap layer memiliki tanggung jawab yang jelas dan tidak saling melanggar batas.
