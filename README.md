# High-Performance E-commerce Product API

## 1. Author Profile
**Nama:** Meilashinta Putri Yuliantoni  
**NIM:** 2311081024  
**Program Studi:** Teknologi Rekayasa Perangkat Lunak  
**Kampus:** Politeknik Negeri Padang

---

## 2. Project Overview
Proyek ini bertujuan membangun API produk e-commerce dengan fokus pada **pengambilan data produk yang cepat dan konsisten**. Sistem memanfaatkan **Redis caching** untuk mempercepat respons endpoint list dan detail produk, sembari menjaga konsistensi data melalui invalidasi cache saat terjadi perubahan di database.

Informasi lebih detail tentang fitur dan pola cache dapat dilihat di `docs/product.md`.

---

## 3. Technical Stack
- **Backend:** Node.js (JavaScript)
- **Cache Layer:** Redis (lapisan penyimpanan data sementara berkecepatan tinggi)
- **Primary Database:** PostgreSQL (RDBMS)
- **Infrastructure:** Docker (untuk konsistensi lingkungan pengembangan)

---

## 4. System Design & High Availability
### Load Balancer
Untuk skenario produksi, gunakan **load balancer** (misalnya NGINX, HAProxy, atau Azure/AWS load balancer) untuk mendistribusikan trafik ke beberapa instance Node.js dan mencegah kelebihan beban pada satu server.

### Database Replication (Master-Slave)
Implementasikan model **Master-Slave** (Primary-Replica):
- **Write** dilakukan ke master database.
- **Read** dapat dialihkan ke slave/replica untuk meningkatkan performa pembacaan data produk.

### Architecture Pattern
Struktur kode mengikuti pola:
- **Controller → Service → Repository → Model**

Pendekatan ini membuat kode terstruktur, mudah diuji, dan memisahkan dengan jelas tanggung jawab antar lapisan.

---

## 5. Agentic AI Workflow
Proyek ini dikembangkan menggunakan **Agentic AI Workflow**.

### Panduan bagi Pengembang Lain
- Patuhi aturan di `agent/agent-rules.md` untuk standar **clean code Node.js**, **async/await**, dan **error handling**.
- Gunakan folder `workflows/` sebagai referensi untuk panduan implementasi fitur baru secara konsisten.

---

## 6. DevOps & Automation
Untuk memastikan konsistensi antar lingkungan (development, staging, production) dan mengurangi risiko kesalahan manusia, proyek menggunakan:
- **Docker / Docker Compose** untuk menjalankan dependensi (PostgreSQL, Redis) secara konsisten.
- **Folder konfigurasi dan skrip otomatisasi** agar proses deployment dapat direplikasi di berbagai lingkungan.

---

## 7. Getting Started
1. Jalankan dependensi dengan Docker Compose:

```bash
docker compose up -d
```

2. Jalankan aplikasi Node.js:

```bash
npm install
npm start
```

3. Uji endpoint:
- `GET http://localhost:3000/api/products`
- `GET http://localhost:3000/api/products/1`
- `GET http://localhost:3000/health`
