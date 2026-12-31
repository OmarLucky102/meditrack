import 'dotenv/config';
import { PasswordHasher } from '@nestjs/authentication';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { PrismaClient, Role } from '../src/generated/prisma/client.js';

async function main(): Promise<void> {
  const connectionString = process.env['DATABASE_URL'];
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is required');
  }

  const email = process.env['SEED_ADMIN_EMAIL'] ?? 'admin@meditrack.local';
  const password = process.env['SEED_ADMIN_PASSWORD'] ?? 'ChangeMe123!';
  const fullName = process.env['SEED_ADMIN_NAME'] ?? 'System Admin';

  const pool = new pg.Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    const hasher = new PasswordHasher();
    const passwordHash = await hasher.hash(password);

    const admin = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash,
        fullName,
        role: Role.ADMIN,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
      },
    });

    console.log(`Seeded admin user: ${admin.email} (${admin.role})`);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

await main();
