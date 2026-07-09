import { defineConfig } from "vite";

// 开发时 Vite 跑在 5173，API/WS 代理到 FastAPI 的 8000 端口
// 构建时产物输出到 ../web/static，由 FastAPI 的 StaticFiles 提供服务
export default defineConfig({
  // 让构建产物中的资源引用以 /static/ 开头，匹配后端 app.mount("/static", ...)
  base: "/static/",
  build: {
    outDir: "../web/static",
    emptyOutDir: true,
    sourcemap: true,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
        // WebSocket 代理
        ws: true,
      },
    },
  },
});
