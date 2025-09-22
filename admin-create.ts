import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@deepdollz.com'
  const password = process.env.ADMIN_PASSWORD || 'admin123'

  const hashedPassword = await bcrypt.hash(password, 10)

  const adminUser = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: 'Platform Admin',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  console.log('Admin user created/updated:')
  console.log(`Email: ${email}`)
  console.log(`Password: ${password}`)
  console.log(`User ID: ${adminUser.id}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })