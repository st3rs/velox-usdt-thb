<div align="center">
  <img src="https://img.icons8.com/color/96/000000/tether--v2.png" alt="USDT Logo" width="80" height="80" />
  <h1>🪙 USDT-THB Exchange Platform</h1>
  
  <p>A beautifully crafted, modern Institutional Exchange Platform prioritizing security, global compliance, and a seamless trading experience.</p>

  <p>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-19.0-blue.svg?style=flat&logo=react" alt="React" /></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6.0-646CFF.svg?style=flat&logo=vite&logoColor=white" alt="Vite" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC.svg?style=flat&logo=tailwind-css" alt="Tailwind" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?style=flat&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-success.svg?style=flat" alt="License"/></a>
  </p>
</div>

<br />

---

## 🌟 Overview

**USDT-THB Exchange** is an industry-level frontend prototype tailored for the most discerning pro traders. It brings robust asset management tools, institutional-level admin controls, detailed security parameters, and rich, dynamic UI components together in one unified package.

Designed with a sleek, intuitive aesthetic, it emphasizes ease-of-use while managing high-stake crypto operations (Deposits & Withdrawals on TRC20/ERC20 networks) seamlessly.

## ✨ Core Features

### 💱 Trading & Exchange
- **Live Trading Interface:** Real-time pairing information and market depth visualization.
- **Trade History:** Filter, search, and export CSV logs of all your historic trades with clear visual status indicators.
- **USDT to THB Swaps:** Optimized exchange UI flows to maximize clarity and minimize slippage errors.

### 🏦 Intelligent Wallet & Assets Management
- **Integrated Balances Summary:** Quickly visualize Total Balance, Available Funds, and In Order metrics.
- **Dynamic Deposit Routing:** Network-aware deposit endpoints (TRC20 `Tron` / ERC20 `Ethereum`) featuring dynamic QR Code generation and 1-click clipboard actions.
- **Secure Withdrawals:** Hardened confirmation dialogs requiring explicit user validation prior to fund dispatch.

### 🛡 Security & IAM (Identity Access Management)
- **2FA Configurations:** Integrations ready for Authenticator apps (Google Authenticator, Authy).
- **Session Tracking:** Monitoring of connected IPs, locations, and device types.
- **Email Verification Limits:** Layered verification models corresponding to risk-appetite and transaction limits.

### 👑 Institutional Admin Controls (Admin Ops)
- **Fee Configuration Matrix:** Set base swap fees, volume-based dynamically reduced fees, and whitelist institutions.
- **Revenue Impact Projections:** Simulate net-revenue changes based on adjusted maker/taker configurations.
- **Member Directory:** Full administrative oversight of users, join dates, referral origins, and statuses.

---

## 🖼 Product Screenshots

> **Note:** Here you can place actual screenshots of the application. Add screenshots to the `./public` directory and reference them below.

<div align="center">
  <img src="https://placehold.co/800x400/1e2330/53fca3?text=Trading+Dashboard" alt="Trading Dashboard" width="48%">
  <img src="https://placehold.co/800x400/1e2330/53fca3?text=Admin+Ops+Console" alt="Admin Configuration" width="48%">
  <br>
  <i>(Left: Pro Trading Dashboard | Right: Institutional Admin Panel)</i>
</div>

---

## 🛠 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Date/Time & Charts:** Native UI formatting & `recharts`
- **QR Codes:** `qrcode.react`

## 🚀 Getting Started

Follow these steps to run the platform locally on your machine.

### Prerequisites

Ensure you have Node.js (v18 or higher) and npm installed:

```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/usdt-thb-exchange.git
   cd usdt-thb-exchange
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```text
src/
├── components/          // Reusable UI components & layouts
│   ├── layout/          // Top navigation, Side navigation, Layout wrappers
│   └── USDTLogo.tsx     // Custom SVG assets
├── contexts/            // React Context providers (Wallet, App state)
├── pages/               // Application views
│   ├── Landing.tsx        // Home marketing / login page
│   ├── Dashboard.tsx      // Market overview
│   ├── Trade.tsx          // Buy/Sell UI
│   ├── Wallets.tsx        // Deposits/withdrawals with TRC20/ERC20
│   ├── TradeHistory.tsx   // Paged tables & sorting
│   ├── Security.tsx       // Authentication controls
│   ├── Settings.tsx       // API key management
│   └── AdminDashboard.tsx // Fee structures & user controls
├── App.tsx              // Main routing and view management
├── main.tsx             // Entry point
└── index.css            // Tailwind imports & customized CSS variables (themes)
```

---

## 🤝 Contributing

We welcome contributions from the community! If you have suggestions or want to report a bug, please open an Issue before submitting a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
<div align="center">
  <i>Crafted with precision & focus on user experience.</i>
</div>
