# FuDEFI - Fushuma DeFi Platform

A modern decentralized finance (DeFi) application built with Next.js 15, React 19, and the latest Web3 technologies for the Fushuma ecosystem.

## 🚀 Overview

FuDEFI is a comprehensive DeFi platform that provides swap, liquidity, farming, staking, and launchpad functionalities on the Fushuma network and other supported chains.

### Key Features

- ✅ **Token Swapping**: Efficient token swaps with optimal routing
- ✅ **Liquidity Provision**: Add and manage liquidity pools
- ✅ **Yield Farming**: Stake LP tokens to earn rewards
- ✅ **Staking**: Stake tokens for passive income
- ✅ **Launchpad**: Participate in token launches and IDOs
- ✅ **Multi-chain Support**: Fushuma, Callisto, Ethereum Classic, and BitTorrent Chain

### Security & Modernization

- ✅ **Critical Security Fixes**: Resolved 32+ security vulnerabilities including CVE-2024-48930
- ✅ **Next.js 15.5.3**: Latest version addressing CVE-2025-29927
- ✅ **Dependency Security**: All dependencies updated to latest secure versions
- ✅ **React 19**: Latest React with improved performance
- ✅ **TypeScript 5.9**: Enhanced type checking and modern JavaScript features
- ✅ **Wagmi 2.17**: Latest Web3 wallet integration with improved security

## 🛠 Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Next.js | 15.5.3 |
| Language | TypeScript | 5.9.2 |
| UI Library | React | 19.1.1 |
| Styling | Tailwind CSS | 3.4.17 |
| State Management | Zustand | 5.0.8 |
| Data Fetching | TanStack Query | 5.90.1 |
| Web3 Integration | wagmi | 2.17.2 |
| Blockchain Library | viem | 2.37.7 |
| Charting | Chart.js | 4.5.0 |
| Internationalization | next-intl | 4.3.9 |

## 🚦 Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm 8.0.0 or higher

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Fushuma/defi.git
cd defi
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run compile-contracts` - Compile smart contracts
- `npm run test-contracts` - Test smart contracts

## 🔒 Security Features

- **Secure Wallet Integration**: Updated wagmi and viem for latest security patches
- **Input Validation**: Comprehensive validation for all user inputs
- **CSRF Protection**: Built-in Next.js security features
- **Secure Headers**: Configured security headers for production
- **Dependency Scanning**: Regular security audits with npm audit

## 🌐 Supported Networks

- **Fushuma Network** (Primary) - Polygon CDK Network
- Callisto Network (CLO)
- Ethereum Classic (ETC)
- BitTorrent Chain (BTTC)

## 🎨 Features

- **Multi-language Support**: English, French, Ukrainian
- **Dark/Light Theme**: Automatic theme switching
- **Responsive Design**: Mobile-first approach
- **Real-time Data**: Live price feeds and transaction updates
- **Wallet Integration**: Support for MetaMask, WalletConnect, Trust Wallet, and Coinbase Wallet

## 📦 Project Structure

```
fudefi/
├── src/
│   ├── app/                    # Next.js App Router
│   │   └── [locale]/          # Internationalized routes
│   │       ├── farms/         # Farming functionality
│   │       ├── launchpads/    # Launchpad/IDO platform
│   │       ├── liquidity/     # Liquidity management
│   │       ├── migrate/       # Migration tools
│   │       ├── staking/       # Staking functionality
│   │       └── swap/          # Token swap
│   ├── components/            # Reusable UI components
│   ├── config/               # Configuration files
│   │   ├── abis/            # Smart contract ABIs
│   │   ├── chains/          # Chain configurations
│   │   ├── farms/           # Farm configurations
│   │   ├── launchpad/       # Launchpad configurations
│   │   └── token-lists/     # Token lists per chain
│   ├── hooks/                # Custom React hooks
│   ├── stores/               # State management
│   └── utils/                # Utility functions
├── contracts/                 # Smart contracts
└── public/                   # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [GitHub Repository](https://github.com/Fushuma/defi)
- [Fushuma Network](https://fushuma.com)

## 🛠 Deployment

### Ubuntu Server Deployment

1. Install dependencies:
```bash
npm install
```

2. Build the application:
```bash
npm run build
```

3. Start the production server:
```bash
npm start
```

For production deployment, consider using PM2 or similar process managers:

```bash
npm install -g pm2
pm2 start npm --name "fudefi" -- start
pm2 save
pm2 startup
```

## ⚠️ Notes

- Ensure all environment variables are properly configured before deployment
- Test all wallet connections and transactions thoroughly
- Keep dependencies updated for security patches
- Monitor application performance and errors in production

