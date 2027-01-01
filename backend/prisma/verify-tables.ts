import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const tables: any[] = await prisma.$queryRaw`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    ORDER BY table_name
  `;
  console.log(`Tables in neondb (${tables.length}):`);
  tables.forEach((t: any) => console.log('  -', t.table_name));
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
