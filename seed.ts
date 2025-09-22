import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@deepdollz.com' },
    update: {},
    create: {
      email: 'admin@deepdollz.com',
      name: 'Admin User',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  // Create demo creators
  const demoCreators = [
    {
      email: 'demo1@deepdollz.com',
      name: 'Luna Glow',
      displayName: 'Luna Glow',
      bio: 'Welcome to my exclusive world! Cosplay, gaming, and premium content 💜',
      price: 9.99,
      tags: ['cosplay', 'gaming', 'premium'],
    },
    {
      email: 'demo2@deepdollz.com',
      name: 'Velvet Shadow',
      displayName: 'Velvet Shadow',
      bio: 'Artistic boudoir and exclusive content creator ✨',
      price: 7.99,
      tags: ['artistic', 'boudoir', 'exclusive'],
    },
  ]

  for (const creatorData of demoCreators) {
    const user = await prisma.user.upsert({
      where: { email: creatorData.email },
      update: {},
      create: {
        email: creatorData.email,
        name: creatorData.name,
        role: 'CREATOR',
        emailVerified: new Date(),
      },
    })

    await prisma.creator.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        displayName: creatorData.displayName,
        bio: creatorData.bio,
        earningsSplit: 0.8,
        kycStatus: 'VERIFIED',
      },
    })
  }

  // Create demo AI models
  const demoAIModels = [
    {
      displayName: 'Synth Vixen AI',
      persona: 'A futuristic AI companion with cyberpunk aesthetics and advanced personality modeling',
      tags: ['ai', 'futuristic', 'cyberpunk'],
    },
    {
      displayName: 'Neon Dream AI',
      persona: 'An ethereal AI presence that creates stunning visual experiences',
      tags: ['ai', 'ethereal', 'visual-art'],
    },
  ]

  for (const aiModel of demoAIModels) {
    await prisma.modelAI.upsert({
      where: { displayName: aiModel.displayName },
      update: {},
      create: aiModel,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })