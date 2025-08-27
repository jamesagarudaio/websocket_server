```markdown:README.md
# Demo Server

一個簡單的 Node.js 後端伺服器，使用 Express.js 框架，支援 REST API 和 WebSocket 即時通訊。

## 🚀 快速開始

### 使用 Makefile (推薦)

```bash
# 查看所有可用指令
make help

# 快速啟動 (安裝依賴 + 建置 + 啟動)
make quick

# 或者分步驟執行
make install    # 安裝依賴
make build      # 建置 Docker 映像檔
make up         # 啟動服務
```

### 手動執行

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 或者啟動生產伺服器
npm start
```

## Docker 指令

```bash
# 啟動所有服務
docker-compose up -d

# 查看服務狀態
docker-compose ps

# 查看日誌
docker-compose logs -f

# 停止服務
docker-compose down

# 重新建置並啟動
docker-compose up --build -d
```

## 📡 API 端點

### REST API

- `GET /` - 歡迎訊息和伺服器狀態
- `GET /health` - 健康檢查

### WebSocket

伺服器支援 WebSocket 連線，提供即時雙向通訊功能。

**連線端點**: `ws://localhost:3000`

### 範例請求

```bash
# 取得伺服器狀態
curl http://localhost:3000/

# 健康檢查
curl http://localhost:3000/health
```

### WebSocket 測試

使用瀏覽器開發者工具或 WebSocket 客戶端工具：

```javascript
// 建立 WebSocket 連線
const ws = new WebSocket('ws://localhost:3000');

// 監聽連線開啟
ws.onopen = function() {
  console.log('WebSocket 連線已建立');
};

// 監聽訊息
ws.onmessage = function(event) {
  const data = JSON.parse(event.data);
  console.log('收到訊息:', data);
};

// 發送訊息
ws.send(JSON.stringify({
  value: 'Hello Server!'
}));
```

## WebSocket 功能

### 連線事件
- **連線建立**: 伺服器會自動發送歡迎訊息
- **訊息處理**: 伺服器會回顯收到的訊息
- **連線關閉**: 記錄客戶端斷線事件

### 訊息格式

**發送到客戶端**:
```json
{
  "type": "welcome|echo",
  "message": "訊息內容"
}
```

**從客戶端接收**:
```json
{
  "value": "客戶端訊息"
}
```

## 🛠️ 開發

```bash
# 啟動開發模式 (使用 nodemon)
make dev

# 執行測試
make test

# 查看容器狀態
make status

# 健康檢查
make health
```

## 🧹 清理

```bash
# 停止並清理所有容器、映像檔和卷
make clean

# 或者只停止服務
make down
```

## 📁 專案結構

```
demo_server/
├── server.js          # 主要伺服器檔案 (Express + WebSocket)
├── package.json       # 專案依賴
├── Dockerfile         # Docker 映像檔配置
├── docker-compose.yml # Docker Compose 配置
├── Makefile          # 快速指令
├── .dockerignore     # Docker 忽略檔案
├── .gitignore        # Git 忽略檔案
└── README.md         # 專案說明
```

## 🔧 環境變數

- `PORT` - 伺服器埠號 (預設: 3000)
- `NODE_ENV` - 環境模式 (development/production)

## 📝 依賴套件

### 主要依賴
- **express** - Web 框架
- **cors** - 跨域資源共享
- **helmet** - 安全性中間件
- **morgan** - HTTP 請求日誌
- **ws** - WebSocket 伺服器

### 開發依賴
- **nodemon** - 開發時自動重啟

## 部署

專案已經配置好 Docker，可以直接部署到任何支援 Docker 的環境：

```bash
# 建置映像檔
docker build -t demo-server .

# 執行容器
docker run -p 3000:3000 demo-server
```

## 🔒 安全性

伺服器已配置以下安全措施：
- **Helmet**: 設定安全 HTTP 標頭
- **CORS**: 跨域資源共享控制
- **錯誤處理**: 統一的錯誤處理中間件
- **404 處理**: 自定義 404 回應

## 📞 支援

如有問題，請檢查：
1. Docker 是否正在執行
2. 埠號 3000 是否被佔用
3. 查看容器日誌：`make logs`
4. 檢查 WebSocket 連線狀態

## 功能特色

- ✅ REST API 端點
- ✅ WebSocket 即時通訊
- ✅ 健康檢查
- ✅ 安全性中間件
- ✅ Docker 支援
- ✅ 開發模式熱重載
- ✅ 完整的錯誤處理
```