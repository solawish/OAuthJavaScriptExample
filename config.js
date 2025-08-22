// ======== OAuth Configuration ========
// 統一的 OAuth 配置管理檔案

const OAUTH_CONFIG = {
  // 基本配置
  clientId: 'exampleClientId',
  server: 'https://example.com',
  redirectUri: 'http://localhost:3600/callback.html',
  
  // 授權範圍
  scope: 'openid example_scope offline_access',
  
  // 其他配置
  codeChallengeMethod: 'S256',
  responseType: 'code',
  grantType: 'authorization_code',
  
  // 端點路徑（相對路徑）
  endpoints: {
    authorize: '/connect/authorize',
    token: '/connect/token'
  },
  
  // 動態生成端點 URL 的方法
  getAuthEndpoint() {
    return this.server + this.endpoints.authorize;
  },
  
  getTokenEndpoint() {
    return this.server + this.endpoints.token;
  }
};

// 導出配置（支援 ES6 模組和傳統 script 標籤）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = OAUTH_CONFIG;
} else {
  // 在瀏覽器環境中，將配置掛載到全域變數
  window.OAUTH_CONFIG = OAUTH_CONFIG;
}
