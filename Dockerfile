# ==============================
# 阶段 1：构建阶段（打包 React）
# ==============================
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制依赖文件（利用缓存）
COPY package*.json ./

# 安装依赖
RUN npm install

# 复制所有代码
COPY . .

# 打包项目（生成 dist）
RUN npm run build

# ==============================
# 阶段 2：运行阶段（Nginx 部署）
# ==============================
FROM nginx:alpine

# 从构建阶段复制 dist 到 Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 Nginx 配置（路由+跨域）
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80