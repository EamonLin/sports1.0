## 健身小助手 1.0（静态站点）

本项目是纯静态前端：`index.html + style.css + app.js`。部署的最简单方式就是用 Nginx 托管静态文件。

### 服务器部署（Ubuntu）

1. 安装 Nginx 和 Git

```bash
sudo apt update
sudo apt install -y nginx git
```

2. 拉取代码到网站目录

```bash
sudo mkdir -p /var/www/fitness-helper
sudo chown -R $USER:$USER /var/www/fitness-helper
git clone https://github.com/<你的用户名>/<你的仓库名>.git /var/www/fitness-helper
```

3. 配置 Nginx（IP 访问也能直接生效）

```bash
sudo nano /etc/nginx/sites-available/fitness-helper
```

粘贴以下配置（把 `root` 路径保持为 `/var/www/fitness-helper`）：

```nginx
server {
    listen 80 default_server;
    server_name _;

    root /var/www/fitness-helper;
    index index.html;

    location = /healthz {
        add_header Content-Type text/plain;
        return 200 "ok\n";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

启用站点并禁用默认站点：

```bash
sudo ln -sf /etc/nginx/sites-available/fitness-helper /etc/nginx/sites-enabled/fitness-helper
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

4. 访问验证

- 主页：`http://<你的服务器IP>/`
- 健康检查：`http://<你的服务器IP>/healthz`

### 更新代码（最省事）

本地推送到 GitHub 后，在服务器执行：

```bash
cd /var/www/fitness-helper
git pull
```

如果你更新后浏览器看起来“没变化”，可能是缓存导致的，建议强刷（Windows: Ctrl+F5 / Mac: Cmd+Shift+R）。

### 常见问题：访问出现 502

`502 Bad Gateway` 通常表示：Nginx 正在把请求反向代理到某个上游服务（`proxy_pass`），但上游没跑起来/连不上。这个项目是静态站点，正常不需要 `proxy_pass`。

排查命令：

```bash
sudo grep -R "proxy_pass" -n /etc/nginx | head -n 50
sudo nginx -T 2>&1 | grep -nE "listen|server_name|root|proxy_pass" | head -n 120
sudo tail -n 80 /var/log/nginx/error.log
```

如果你的目标是让“IP 访问”显示静态页面，请确保你的站点是 `default_server` 且禁用了 `/etc/nginx/sites-enabled/default`。

