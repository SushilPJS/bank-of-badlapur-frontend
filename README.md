# Bank of Badlapur — Frontend

React + Vite frontend for the Bank of Badlapur document portal. A public
marketing homepage, login/register, an authenticated dashboard for
uploading/managing documents, and an Admin Panel for managing users and
viewing every uploaded file. Pairs with the
[backend](https://github.com/SushilPJS/bank-of-badlapur-backend) (FastAPI +
PostgreSQL).

## Local development

Requires Node.js 18+ and the backend running locally (see the backend repo).

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api/*` to
`http://localhost:8000`, so the browser sees the frontend and API as the same
origin — no CORS configuration needed in dev, and cookie-based auth behaves
identically to production.

Register a new account from the homepage, or log in with an admin account
created via the backend's `create_admin.py`.

## Production build

```bash
npm run build      # outputs static files to dist/
```

Serve `dist/` with nginx, reverse-proxying `/api` to the backend on the
**same origin** — this is what makes the backend's `COOKIE_SECURE=true` +
SameSite cookies + CSRF double-submit pattern work without any cross-origin
CORS configuration:

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain-or-ec2-dns;

    ssl_certificate     /etc/letsencrypt/live/your-domain/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain/privkey.pem;

    client_max_body_size 20m;   # match MAX_UPLOAD_SIZE_MB in the backend's .env

    root /opt/bank-of-badlapur/frontend/dist;
    index index.html;

    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri /index.html;   # client-side routing (React Router)
    }
}
```

See the [backend README](https://github.com/SushilPJS/bank-of-badlapur-backend)
for provisioning the EC2 instance, PM2 process management, and the full
security notes for the API this frontend talks to.

## Structure

```
src/
├── api/client.js          axios instance (CSRF header injection, relative /api base)
├── components/            shared UI (header, footer, carousel, icons, etc.)
├── context/AuthContext.jsx  current-user state, login/register/logout
├── pages/                  HomePage, LoginPage, RegisterPage, DashboardPage, AdminPanelPage
└── styles/                 page-specific CSS (home.css, auth.css)
```

---

*This project was created for testing/audit purposes.*
