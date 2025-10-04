import userRepository from '../repositories/UserRepository.js';
import roleRepository from '../repositories/RoleRepository.js';
import bcrypt from 'bcrypt';

export default async function seedUsers() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const existing = await userRepository.findByEmail(adminEmail);
    if (existing) {
      console.log('Admin user already exists:', adminEmail);
      return;
    }
    const adminRole = await roleRepository.findByName('admin') || await roleRepository.create({ name: 'admin' });
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123#', saltRounds);
    const user = await userRepository.create({
      email: adminEmail,
      password: hashed,
      name: 'Admin',
      lastName: 'User',
      phoneNumber: '+000000000',
      birthdate: new Date('1990-01-01'),
      roles: [adminRole._id]
    });
    console.log('Seeded admin user:', user.email);
  } catch (err) {
    console.error('Error seeding admin user', err);
  }
}
