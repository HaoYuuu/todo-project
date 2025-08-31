# **Todo Project**

這是一個簡單的 Todo List 專案，包含 **前端 (Next.js)**、**後端 (NestJS + TypeScript)** 以及 **資料庫 (PostgreSQL)**。

- **GitHub 專案連結**: https://github.com/HaoYuuu/todo-project
- 可以用 **Docker** 一次啟動整個專案，完全不用安裝 Node.js 或資料庫。

---

## **專案結構**

```
project-root/
├─ docker-compose.yml       # 同時啟動前端、後端、資料庫
├─ README.md
├─ backend/                 # 後端程式碼
├─ frontend/                # 前端程式碼

```

---

## **快速開始**

### 1. 下載專案原始碼

```bash
git clone https://github.com/HaoYuuu/todo-project.git
cd todo-project

```

### 2. 啟動專案

```bash
docker-compose up

```

- Docker 會自動拉取前端、後端映像，並啟動 PostgreSQL
- 前端預設在 [http://localhost:3000](http://localhost:3000/)
- 後端 API 預設在 [http://localhost:3001](http://localhost:3001/)

### 3. 關閉專案

```bash
docker-compose down

```

---

## **專案說明**

- **frontend/**: 網頁介面，使用 Next.js。
    - `/pages/index.tsx`：Todo List 主頁
- **backend/**: 後端 API，使用 NestJS + TypeScript
    - `/src/todos/`：Todo 的資料模型、服務、控制器
    - `/src/todos/dto/`：新增/修改 Todo 的資料格式
- **db (PostgreSQL)**：儲存 Todo 資料

前端會透過後端 API 讀寫資料，後端再透過 PostgreSQL 儲存。

---

## **分享方式**

- **Docker Hub**: 已經將前端與後端映像上傳
    - `haoyuuuu/todo-backend:latest`
    - `haoyuuuu/todo-frontend:latest`
- **GitHub**: [HaoYuuu/todo-project](https://github.com/HaoYuuu/todo-project)

只要拿到專案原始碼與 docker-compose.yml，就可以完整啟動。

---

## **注意事項**

1. 瀏覽器打開 [http://localhost:3000](http://localhost:3000/)
2. 若第一次啟動會自動下載映像，可能需要幾分鐘
3. 資料會保存在 `db-data` volume 中，下次啟動仍可使用