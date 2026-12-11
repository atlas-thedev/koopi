# Deploying Koopi (`mykoopi.com`)

Production runs on the VPS behind **Cloudflare → Nginx → Next.js**.

| Piece | Detail |
| --- | --- |
| App directory | `/root/koopi` |
| Process manager | PM2 app `koopi-web` |
| Next.js server | `127.0.0.1:3104` |
| Nginx site | `/etc/nginx/sites-available/mykoopi` |
| Public URL | https://mykoopi.com |

## Redeploy after code changes

```bash
cd /root/koopi
git pull
npm ci
npm run build
pm2 restart koopi-web
```

## First-time / recovery setup

```bash
cd /root/koopi
npm ci
npm run build
pm2 start ecosystem.config.js
pm2 save
```

Nginx (already enabled):

```bash
ln -sf /etc/nginx/sites-available/mykoopi /etc/nginx/sites-enabled/mykoopi
nginx -t && systemctl reload nginx
```

## Notes

- Cloudflare proxies the domain (`Full` mode); Nginx terminates TLS on origin with the
  self-signed `mykoopi.com` certificate in `/etc/nginx/ssl/`.
- `pm2-root` is enabled in systemd, so the process list (including `koopi-web`) is
  restored after a reboot.
- `www.mykoopi.com` has no DNS record in Cloudflare yet. Add a proxied `CNAME www → mykoopi.com`
  (or an `A` record) to activate it.
