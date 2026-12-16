# Crypto-Creed — Cryptocurrency Tracker

A React-based cryptocurrency tracker powered by the **CoinGecko API**, **Material UI**, **Chart.js**, and **Firebase** (Authentication & Firestore).

## Features
- Live market data for the top 100 cryptocurrencies (INR, USD, EUR, JPY, ZAR)
- Interactive historical price charts (24h, 30d, 3m, 1y)
- User authentication (Email/Password & Google Sign-In) with personal Firestore watchlist
- Role-Based Access Control (RBAC) for the Admin Dashboard (`/adminDashboard`)

## Tech Stack
- **Frontend:** React, React Router v5, Material UI, Chart.js, Axios
- **Backend / Auth:** Firebase Authentication & Cloud Firestore
- **CI/CD & Hosting:** GitHub Actions & Vercel

## Getting Started

1. **Clone & install dependencies:**
   ```bash
   git clone https://github.com/harsh-parakh22/cryptocurrency-tracker.git
   cd cryptocurrency-tracker
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Firebase credentials:
   ```bash
   cp .env.example .env
   ```

3. **Run locally:**
   ```bash
   npm start
   ```

4. **Run tests & production build:**
   ```bash
   npm test -- --watchAll=false
   npm run build
   ```

## Deployment (Vercel + GitHub Actions)
- **GitHub Actions** ([.github/workflows/ci-cd.yml](.github/workflows/ci-cd.yml)) runs tests and builds on every push to `dev` and `main`.
- **Automatic Live Deploy:** Add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` to your GitHub repository secrets (or connect the repo directly in the Vercel Dashboard) so every push to `main` deploys to production and every push to `dev` creates a preview deployment.
