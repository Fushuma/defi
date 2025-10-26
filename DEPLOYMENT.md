# FuDEFI Deployment Guide

This guide provides instructions for deploying the FuDEFI application to an Ubuntu server.

## Prerequisites

- Ubuntu Server 20.04 or higher
- Node.js 18.0.0 or higher
- npm 8.0.0 or higher
- Git
- PM2 (for process management)
- Nginx (for reverse proxy)

## Installation Steps

### 1. Server Setup

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 globally
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
```

### 2. Clone Repository

```bash
# Clone the repository
cd /var/www
sudo git clone https://github.com/Fushuma/defi.git fudefi
cd fudefi

# Set proper permissions
sudo chown -R $USER:$USER /var/www/fudefi
```

### 3. Configure Environment

```bash
# Copy environment template
cp .env.example .env.local

# Edit environment variables
nano .env.local
```

**Important Environment Variables:**

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_DEFAULT_CHAIN_ID=121224
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 4. Install Dependencies and Build

```bash
# Install dependencies
npm install

# Build the application
npm run build
```

### 5. Configure PM2

Create a PM2 ecosystem file:

```bash
nano ecosystem.config.js
```

Add the following content:

```javascript
module.exports = {
  apps: [{
    name: 'fudefi',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/fudefi',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

Start the application:

```bash
# Start with PM2
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### 6. Configure Nginx

Create Nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/fudefi
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site:

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/fudefi /etc/nginx/sites-enabled/

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### 7. Setup SSL with Let's Encrypt (Recommended)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal is configured automatically
```

## Monitoring and Maintenance

### View Application Logs

```bash
# View PM2 logs
pm2 logs fudefi

# View specific log file
pm2 logs fudefi --lines 100
```

### Restart Application

```bash
# Restart the application
pm2 restart fudefi

# Reload without downtime
pm2 reload fudefi
```

### Update Application

```bash
cd /var/www/fudefi

# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Rebuild application
npm run build

# Restart with PM2
pm2 restart fudefi
```

### Monitor Application

```bash
# Monitor with PM2
pm2 monit

# View status
pm2 status

# View detailed info
pm2 info fudefi
```

## Security Considerations

1. **Environment Variables**: Never commit `.env` or `.env.local` files to the repository
2. **Firewall**: Configure UFW to allow only necessary ports
   ```bash
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```
3. **Regular Updates**: Keep system packages and dependencies updated
4. **Monitoring**: Set up monitoring and alerting for the application
5. **Backups**: Implement regular backup strategy

## Troubleshooting

### Application Won't Start

```bash
# Check PM2 logs
pm2 logs fudefi --err

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart PM2
pm2 restart fudefi
```

### Nginx Issues

```bash
# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## Performance Optimization

1. **Enable Gzip Compression** in Nginx
2. **Configure Caching** for static assets
3. **Use CDN** for static assets if needed
4. **Monitor Memory Usage** and adjust PM2 instances accordingly

## Support

For issues and questions:
- GitHub Issues: https://github.com/Fushuma/defi/issues
- Documentation: See README.md

