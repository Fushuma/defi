# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-26

### 🎉 FuDEFI Launch - Complete Rebrand

#### Branding Updates
- **REBRANDED**: Complete transition from Soy Finance to FuDEFI
  - Updated all UI text, labels, and messaging
  - Updated metadata and page titles
  - Updated documentation (README, DEPLOYMENT, CONTRIBUTING)
  - Updated message files for all supported languages (EN, FR, UK)
  - Updated icon references and branding elements

#### 🌐 Fushuma Network Integration
- **NEW**: Full support for Fushuma network (Chain ID: 121224)
  - Added Fushuma chain configuration with RPC (https://rpc.fushuma.com)
  - Added FumaScan explorer integration (https://fumascan.com)
  - Set Fushuma as the primary/default network
  - Added Fushuma network logo and branding assets
  - Updated wagmi config to prioritize Fushuma
  - Updated network selection UI to feature Fushuma first

#### 📚 Documentation Enhancements
- **NEW**: Comprehensive DEPLOYMENT.md guide
  - Ubuntu server deployment instructions
  - PM2 process management setup
  - Nginx reverse proxy configuration
  - SSL/TLS setup with Let's Encrypt
  - Monitoring and maintenance procedures
  - Troubleshooting guide
- **NEW**: CONTRIBUTING.md guidelines
  - Code of conduct
  - Development setup instructions
  - Coding standards and best practices
  - Pull request guidelines
  - Testing requirements
- **UPDATED**: README.md with FuDEFI branding
  - Updated project description and features
  - Added Fushuma network information
  - Enhanced deployment instructions
  - Updated technology stack documentation

#### 🔧 Configuration Improvements
- **NEW**: .env.example template for environment variables
- **UPDATED**: .gitignore with contract artifacts and temp files
- **ADDED**: Fushuma chain logo (SVG)
- **UPDATED**: Type definitions to include Fushuma chain ID (121224)

#### 🌍 Multi-chain Support
- Fushuma Network (Primary) - Polygon CDK
- Callisto Network (CLO)
- Ethereum Classic (ETC)
- BitTorrent Chain (BTTC)

### 📦 Project Metadata
- **Package Name**: fudefi-app (was: soy-finance-app-v3)
- **Version**: 1.0.0 (was: 0.3.0)
- **Repository**: https://github.com/Fushuma/defi

## [0.2.0] - 2025-09-22

### 🔒 Security Updates

#### Critical Fixes
- **FIXED**: CVE-2024-48930 - secp256k1 private key extraction vulnerability
  - Updated secp256k1 from vulnerable version to latest secure version
  - Prevents private key extraction over ECDH sessions
- **FIXED**: CVE-2025-29927 - Next.js authorization bypass vulnerability
  - Updated Next.js from 14.0.4 to 15.5.3
  - Resolves middleware authorization bypass issues
- **FIXED**: 32+ security vulnerabilities identified by npm audit
  - All dependencies updated to latest secure versions
  - Zero vulnerabilities remaining after updates

#### Dependency Security Updates
- Updated `ws` package to resolve DoS vulnerabilities
- Fixed `sha.js` hash rewind vulnerability
- Resolved `on-headers` HTTP response manipulation issues
- Updated `send/serve-static` to prevent XSS vulnerabilities

### 🚀 Framework Modernization

#### Major Version Updates
- **Next.js**: 14.0.4 → 15.5.3
  - New App Router improvements
  - Enhanced performance optimizations
  - Better TypeScript support
- **React**: 18.2.0 → 19.1.1
  - Latest React features and performance improvements
  - Enhanced concurrent rendering
  - Improved error boundaries
- **TypeScript**: 5.3.3 → 5.9.2
  - Enhanced type checking
  - Better ES2022 support
  - Improved module resolution

#### Web3 Stack Updates
- **wagmi**: 2.2.1 → 2.17.2
  - Latest wallet integration features
  - Enhanced security for Web3 connections
  - Better error handling
- **viem**: 2.1.1 → 2.37.7
  - Improved blockchain interaction performance
  - Enhanced type safety
  - Latest Ethereum standards support

### 📦 Dependency Updates

#### Production Dependencies
- `@floating-ui/react`: 0.26.4 → 0.27.16
- `@formatjs/intl-localematcher`: 0.5.2 → 0.6.1
- `@tanstack/react-query`: 5.17.12 → 5.90.1
- `chart.js`: 4.4.1 → 4.5.0
- `clsx`: 2.0.0 → 2.1.1
- `date-fns`: 3.0.6 → 4.1.0
- `graphql-request`: 6.1.0 → 7.2.0
- `negotiator`: 0.6.3 → 1.0.0
- `next-intl`: 3.3.2 → 4.3.9
- `next-themes`: 0.2.1 → 0.4.6
- `react-chartjs-2`: 5.2.0 → 5.3.0
- `react-number-format`: 5.3.1 → 5.4.4
- `react-responsive`: 9.0.2 → 10.0.1
- `simplebar-react`: 3.2.4 → 3.3.2
- `sonner`: 1.3.1 → 2.0.7
- `zustand`: 4.4.7 → 5.0.8

#### Development Dependencies
- `@types/node`: 20.x → 24.5.2
- `@types/react`: 18.x → 19.1.13
- `@types/react-dom`: 18.x → 19.1.9
- `autoprefixer`: 10.0.1 → 10.4.21
- `eslint`: 8.x → 9.36.0
- `eslint-config-next`: 14.0.4 → 15.5.3
- `postcss`: 8.x → 8.5.6
- `tailwindcss`: 3.3.0 → 3.4.17

### ⚙️ Configuration Updates

#### Next.js Configuration
- Added `optimizePackageImports` for better bundle optimization
- Configured modern image formats (WebP, AVIF)
- Enhanced webpack externals configuration

#### TypeScript Configuration
- Updated target to ES2022 for better performance
- Added `verbatimModuleSyntax` for improved module handling
- Enhanced compiler options for Next.js 15

#### ESLint Configuration
- Updated for ESLint 9 compatibility
- Added TypeScript-specific rules
- Configured React hooks exhaustive deps checking

### 🏗️ Project Structure Updates

#### File Organization
- Moved `i18n.ts` to `src/i18n/request.ts` for Next.js 15 compatibility
- Updated import paths for internationalization
- Enhanced project structure documentation

#### Documentation
- **NEW**: Comprehensive README.md with technology stack overview
- **NEW**: CHANGELOG.md for tracking all changes
- **UPDATED**: Enhanced .gitignore with modern exclusions
- **ADDED**: Migration notes and upgrade instructions

### 🔧 Build & Development

#### Scripts
- **NEW**: `type-check` script for TypeScript validation
- **UPDATED**: All existing scripts work with new versions
- **ENHANCED**: Better error reporting and debugging

#### Performance
- Optimized package imports for smaller bundle sizes
- Enhanced tree-shaking with modern ES modules
- Improved build performance with Next.js 15

### 🐛 Bug Fixes

#### Compatibility Issues
- Fixed Next.js 15 async params compatibility in layout components
- Resolved internationalization configuration for next-intl 4.x
- Fixed TypeScript compilation errors with new versions

#### Code Quality
- Addressed ESLint warnings and errors
- Improved type safety across the codebase
- Fixed deprecated package usage

### 🚧 Known Issues

#### Build Warnings
- Some TypeScript warnings remain due to third-party library types
- ESLint warnings for unused variables in legacy code (non-breaking)
- Build process may take longer due to enhanced optimizations

#### Migration Notes
- Some components may need updates for React 19 compatibility
- Environment variables should be reviewed for any changes
- Thorough testing recommended for all wallet interactions

### 📋 Breaking Changes

#### React 19 Updates
- Some React APIs have changed behavior
- Component lifecycle methods may need updates
- Error boundary behavior has been enhanced

#### Next.js 15 Changes
- App Router has new requirements for async components
- Middleware configuration has been updated
- Image optimization has new default formats

#### TypeScript Updates
- Stricter type checking may reveal previously hidden issues
- Some third-party library types may need updates
- ES2022 target may affect older browser support

### 🔮 Future Improvements

#### Planned Updates
- Complete migration to React 19 patterns
- Enhanced error handling and user feedback
- Performance optimizations based on new framework features
- Additional security hardening measures

#### Recommendations
- Regular security audits with updated tools
- Continuous dependency updates
- Performance monitoring and optimization
- Enhanced testing coverage

---

For detailed migration instructions, see [README.md](README.md).
For security vulnerability details, see the security analysis documentation.
