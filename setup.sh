#!/bin/bash

echo "🚀 DeepDollz Platform Setup Script"
echo "=================================="

# Create .env file
echo "Creating .env file..."
cp .env.example .env

echo "Please edit .env file with your actual values:"
echo "- Database credentials"
echo "- Redis URL"
echo "- S3 credentials"
echo "- CCBill payment details"
echo "- Email SMTP settings"

# Install dependencies
echo "Installing dependencies..."
npm install

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate

# Run database migrations
echo "Running database migrations..."
npx prisma migrate dev --name init

# Seed database
echo "Seeding database with demo data..."
npm run db:seed

# Create admin user
echo "Creating admin user..."
ADMIN_EMAIL="admin@deepdollz.com" ADMIN_PASSWORD="admin123" npm run admin:create

echo "✅ Setup complete!"
echo ""
echo "Admin credentials:"
echo "Email: admin@deepdollz.com"
echo "Password: admin123"
echo ""
echo "Next steps:"
echo "1. Edit .env file with production values"
echo "2. Run: npm run dev (for development)"
echo "3. Deploy to CapRover: caprover deploy"