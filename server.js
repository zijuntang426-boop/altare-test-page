const http = require("http");
const port = process.env.PORT || 3000;
const started = new Date().toISOString();
http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true, started }));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Altare 测试页</title>
<style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#111;color:#f5f5f5}main{text-align:center}h1{font-size:2.2rem}p{color:#aaa}</style>
</head><body><main><h1>服务器跑起来了</h1>
<p>Altare 测试页 · 启动于 ${started}</p>
<p>Node ${process.version}</p></main></body></html>`);
}).listen(port, "0.0.0.0", () => console.log("listening on", port));
