# Perpex Trading Platform — Frontend

The frontend for the **Perpex Perpetual Trading Platform**, built with **React 19**, **TypeScript**, **Vite**, and **TailwindCSS v4**.

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| TailwindCSS v4 | Utility-first styling |
| Zustand | Global state management |
| React Router v7 | Client-side routing |
| Axios | HTTP requests to backend |
| React Toastify | Toast notifications |
| Zod | Schema validation |

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- Backend server running (see `../backend/README.md`)

### Install Dependencies

```bash
npm install
```

### Run in Development Mode

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── AuthPage/         # Login & OAuth pages
│   ├── ChartDashboard/   # TradingView chart integration
│   ├── Home/             # Main trading dashboard
│   ├── MarketDataPanel/  # Orderbook & trade history
│   ├── Navbar/           # Top navigation bar
│   ├── OrderPanel/       # Place & manage orders
│   ├── AccountPanel/     # User account & positions
│   ├── Topbar/           # Asset selector & price ticker
│   └── ErrorPages/       # 404 & 500 error pages
├── lib/                  # API clients & helpers
├── assets/               # Static assets
├── App.tsx               # Root component & routing
├── main.tsx              # Entry point
└── index.css             # Global styles & design tokens
```

---

## 🌐 Environment

The frontend does **not** require a `.env` file. By default it communicates with the backend at `http://localhost:3000`.

---

## 🔐 Auth Flow

- Supports **Google OAuth** and **GitHub OAuth** via backend redirects
- JWT is stored in an **HTTP-only cookie** (managed by backend)
- Protected routes redirect unauthenticated users to `/auth`
