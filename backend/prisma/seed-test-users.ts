import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const testUsers = [
  {
    fullName: 'Admin User',
    email: 'admin@topsboundtutors.com',
    phone: '08000000001',
    password: 'Admin@123',
    role: 'ADMIN',
    portalId: 'TB/ADMIN/001',
    parentAccessCode: 'PAR-ADMIN-001',
    isActive: true,
    isApproved: true,
  },
  {
    fullName: 'Demo Student',
    email: 'student@topsboundtutors.com',
    phone: '08000000002',
    password: 'Student@123',
    role: 'STUDENT',
    portalId: 'TB/2026/0001',
    parentAccessCode: 'PAR-STU-0001',
    isActive: true,
    isApproved: true,
    programme: 'JAMB',
    examTypes: ['JAMB'],
    jambSubjects: ['English Language', 'General Mathematics', 'Physics', 'Chemistry'],
  },
  {
    fullName: 'Demo Teacher',
    email: 'teacher@topsboundtutors.com',
    phone: '08000000003',
    password: 'Teacher@123',
    role: 'TEACHER',
    portalId: 'TB/TEA/0001',
    parentAccessCode: 'PAR-TEA-0001',
    isActive: true,
    isApproved: true,
    examTypes: ['JAMB', 'WAEC', 'NECO'],
  },
  {
    fullName: 'Demo Tutor',
    email: 'tutor@topsboundtutors.com',
    phone: '08000000004',
    password: 'Tutor@123',
    role: 'TUTOR',
    portalId: 'TB/TUT/0001',
    parentAccessCode: 'PAR-TUT-0001',
    isActive: true,
    isApproved: true,
    examTypes: ['JAMB', 'POST_UTME'],
  },
];

async function main() {
  console.log('Creating/updating test users...\n');

  for (const u of testUsers) {
    const passwordHash = await bcrypt.hash(u.password, 12);
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {
        passwordHash,
        fullName: u.fullName,
        phone: u.phone,
        role: u.role,
        isActive: u.isActive,
        isApproved: u.isApproved,
        portalId: u.portalId,
        parentAccessCode: u.parentAccessCode,
        ...(u.programme ? { programme: u.programme } : {}),
        ...(u.examTypes ? { examTypes: u.examTypes } : {}),
        ...(u.jambSubjects ? { jambSubjects: u.jambSubjects } : {}),
      },
      create: {
        fullName: u.fullName,
        email: u.email,
        phone: u.phone,
        passwordHash,
        role: u.role,
        portalId: u.portalId,
        parentAccessCode: u.parentAccessCode,
        isActive: u.isActive,
        isApproved: u.isApproved,
        ...(u.programme ? { programme: u.programme } : {}),
        ...(u.examTypes ? { examTypes: u.examTypes } : {}),
        ...(u.jambSubjects ? { jambSubjects: u.jambSubjects } : {}),
      },
    });
    console.log(`  ${user.role.padEnd(8)} ${user.email} (${user.id.slice(0, 8)}...)`);
  }

  console.log('\n=== TEST LOGINS ===');
  console.log('ADMIN:   admin@topsboundtutors.com    / Admin@123');
  console.log('STUDENT: student@topsboundtutors.com  / Student@123');
  console.log('TEACHER: teacher@topsboundtutors.com  / Teacher@123');
  console.log('TUTOR:   tutor@topsboundtutors.com    / Tutor@123');
  console.log('\nParent login uses the student portal ID + parent access code:');
  console.log('  Portal ID:        TB/2026/0001');
  console.log('  Parent Access:    PAR-STU-0001');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
