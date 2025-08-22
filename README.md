# Vanilla JavaScript OAuth 範例專案

這是一個使用 PKCE (Proof Key for Code Exchange) 流程的 OAuth 2.0 登入範例專案。專案使用純 JavaScript 實作，並提供了一個簡單的網頁介面來展示 OAuth 登入流程。

## 功能特點

- 使用 PKCE 流程進行 OAuth 2.0 認證
- 支援 Access Token 和 Refresh Token
- 提供登入和登出功能
- 顯示認證 Token 資訊
- 使用 Docker 容器化部署

## 系統需求

- Docker
- Docker Compose

## 快速開始

1. 確保您的系統已安裝 Docker 和 Docker Compose

2. 在專案根目錄執行以下命令啟動服務：
   ```bash
   docker-compose up -d
   ```

3. 開啟瀏覽器訪問：
   ```
   http://localhost:3600
   ```

## 專案結構

```
JavaScriptExample/
├── index.html          # 主頁面，包含登入介面
├── callback.html       # OAuth 回調處理頁面
├── config.js           # OAuth 配置檔案
├── Dockerfile         # Docker 映像檔配置
├── docker-compose.yml # Docker Compose 配置
└── README.md          # 專案說明文件
```

## 開發說明

- 主頁面 (`index.html`) 包含登入按鈕和 Token 顯示區域
- 回調頁面 (`callback.html`) 處理 OAuth 認證後的回調
- 使用 Docker 容器提供靜態檔案服務
- 預設服務端口為 3600

## 注意事項

- 請確保 OAuth 服務器端點配置正確
- 本範例使用 `http://localhost:3600` 作為回調地址
- 請勿在生產環境中使用此範例，僅供開發測試使用

## 停止服務

要停止服務，請執行：
```bash
docker-compose down
``` 