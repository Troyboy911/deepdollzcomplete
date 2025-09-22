# DeepDollz Deployment Runbook

## Quick Start

### 1. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit with your values
nano .env
```

### 2. Database Setup
```bash
# Run migrations
npm run db:migrate

# Seed demo data
npm run db:seed

# Create admin user
npm run admin:create
```

### 3. Local Development
```bash
# Start all services
docker-compose up -d

# Start web app
npm run dev --workspace=@deepdollz/web

# Start worker
npm run dev --workspace=@deepdollz/worker
```

### 4. Production Deployment

#### CapRover Setup
1. Install CapRover on DigitalOcean droplet
2. Create apps:
   - `deepdollz-web` (main app)
   - `deepdollz-worker` (background jobs)
   - `deepdollz-db` (PostgreSQL)
   - `deepdollz-redis` (Redis)
   - `deepdollz-search` (Meilisearch)

#### Deploy Commands
```bash
# Build and push
npm run build

# Deploy to CapRover
caprover deploy -a deepdollz-web
caprover deploy -a deepdollz-worker
```

## Daily Operations

### Automated Jobs
- **Compliance Scan**: Daily at 2 AM UTC
- **Content Audit**: Daily at 3 AM UTC
- **Price Optimization**: Weekly on Sundays at 1 AM UTC
- **SEO Sitemap**: Daily at 4 AM UTC

### Manual Operations
Access admin panel at `/admin` with credentials:
- Username: admin@deepdollz.com
- Password: (see admin-create script output)

### Monitoring
- Health check: `/api/health`
- Metrics: `/api/metrics`
- Logs: `docker-compose logs -f`

## Troubleshooting

### Common Issues

#### Payment Webhooks Not Working
1. Check CCBill webhook URL in settings
2. Verify webhook secret matches
3. Check nginx logs for webhook requests

#### Scene Rendering Stuck
1. Check worker logs: `docker-compose logs worker`
2. Verify Redis connection
3. Check S3 credentials and bucket permissions

#### Database Connection Issues
1. Verify DATABASE_URL in environment
2. Check PostgreSQL service status
3. Run `prisma db pull` to verify schema

#### Performance Issues
1. Check Redis cache hit rates
2. Analyze slow queries in PostgreSQL
3. Review CDN settings for media files

## Adding New Features

### New AI Models
1. Add model to `ModelAI` table
2. Upload training data to S3
3. Configure pricing in admin panel
4. Update search index

### New Creators
1. Complete KYC verification
2. Set up payment details
3. Configure subscription tiers
4. Upload initial content

### New Compliance Rules
1. Update `compliance/policies.json`
2. Run compliance scan
3. Update admin UI if needed
4. Test with sample content

## Security Checklist

### Regular Tasks
- [ ] Rotate API keys monthly
- [ ] Review access logs weekly
- [ ] Update dependencies monthly
- [ ] Run security scans quarterly
- [ ] Review compliance policies quarterly

### Incident Response
1. Identify affected systems
2. Contain the issue
3. Notify users if data breach
4. Document lessons learned
5. Update security measures

## Support Contacts

- Technical: tech@deepdollz.com
- Compliance: legal@deepdollz.com
- Business: business@deepdollz.com