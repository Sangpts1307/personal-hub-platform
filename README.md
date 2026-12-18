# Personal Hub — Modular MVC + OracleDB + Kafka + Go

Hệ thống quản lý cá nhân theo mô hình **App Launcher + Modular MVC**:
- **Màn hình chính (`/`)**: Danh sách tất cả ứng dụng (lọc theo nhóm, tìm kiếm nhanh), bấm vào app nào mở app đó.
- **Backend (`backend/`)**: Java 21 + Spring Boot 3.4 (MVC theo module: `finance`, `study`, `schedule`, `system`), hỗ trợ 2 chế độ:
  - `default`: SQLite (`backend/data/personal.db`, chạy ngay không cần Docker).
  - `oracle`: OracleDB Free + Apache Kafka Producer (`AFTER_COMMIT` event).
- **Worker (`go-worker/`)**: Go 1.23 microservice đọc event từ Kafka topic `personal.finance.created` với idempotency check và health endpoint `:8081/health`.
- **Frontend (`frontend/`)**: React + Vite + Tailwind CSS.
- **Mobile (`mobile/`)**: Flutter (Android / macOS / Web) với cùng App Launcher & danh sách app như bản Web.

## Chạy nhanh (Local SQLite, không cần Docker)

```bash
# Terminal 1: Backend (cổng 8080)
cd backend && mvn spring-boot:run

# Terminal 2: Frontend (cổng 5173)
cd frontend && npm run dev

# Terminal 3 (tùy chọn): Mobile Flutter
cd mobile && flutter run
```

> Lưu ý: Nếu muốn thêm target iOS cho `mobile/`, chạy `cd mobile && flutter create --platforms=ios .` và chọn chứng chỉ Apple Development của bạn. Với Android emulator, app tự trỏ tới `http://10.0.2.2:8080/api`.

## Chạy full combo Java + OracleDB + Kafka + Go Worker

```bash
# 1. Bật OracleDB Free & Apache Kafka
docker compose up -d

# 2. Chạy Backend với profile oracle (tự bật Kafka producer)
cd backend && mvn spring-boot:run -Dspring-boot.run.profiles=oracle

# 3. Chạy Go Worker (nếu máy có Go hoặc build bằng Docker)
cd go-worker && go run .
```

## Cách thêm 1 App mới vào hệ thống

1. **Backend**: Tạo package `backend/src/main/java/com/sangrich/personal/modules/<ten>/` gồm 4 file MVC: Entity (kế thừa `BaseEntity`), Repository, Service, Controller (`/api/<ten>`).
2. **Frontend**: Tạo `<Ten>Page.jsx` trong `frontend/src/modules/<ten>/` và thêm 1 object vào mảng `APPS` trong `frontend/src/config/modules.jsx` — App Launcher và Router sẽ tự động hiển thị app mới.
