
FROM nginx:alpine

# 移除預設 index 檔案
RUN rm -rf /usr/share/nginx/html/*

# 複製 HTML 文件和 .well-known 資料夾
COPY index.html /usr/share/nginx/html/
COPY callback.html /usr/share/nginx/html/
COPY config.js /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
