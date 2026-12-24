# Deployment

Static Astro site. The build output is in `dist/`.

## Nginx

```bash
pnpm install
pnpm build
rsync -av --delete dist/ user@server:/var/www/tailorlm/
```

Install [`nginx.conf`](nginx.conf) and enable the site:

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/tailorlm
sudo ln -s /etc/nginx/sites-available/tailorlm /etc/nginx/sites-enabled/tailorlm
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d tailorlm.mcocdaa.com
```

Point the domain's `A`/`AAAA` records at the server before requesting a certificate.

## Docker

```bash
pnpm build
docker build -t tailorlm-site .
docker run -d --name tailorlm-site -p 127.0.0.1:${SITE_PORT:-4321}:80 --restart unless-stopped tailorlm-site
```

Put a reverse proxy in front of `127.0.0.1:${SITE_PORT:-4321}` (default `127.0.0.1:4321`) and terminate TLS with Caddy or Nginx + certbot.

## Cloudflare Pages / Static CDN

- Build command: `pnpm build` (Node 22)
- Output directory: `dist`
- Security and cache headers are configured in [`public/_headers`](../public/_headers) and copied to `dist/_headers` during build.

## Checks

```bash
curl -I https://tailorlm.mcocdaa.com
curl -s https://tailorlm.mcocdaa.com | grep -o '<title>[^<]*'
```
