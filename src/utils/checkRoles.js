import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Role from '../models/Role.js';

dotenv.config();

const uri = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/test';

async function main() {
  try {
    await mongoose.connect(uri, { autoIndex: true });
    const roles = await Role.find().lean();
    if (!roles || roles.length === 0) {
      console.log('No se encontraron roles en la base de datos.');
    } else {
      console.log('Roles en la base de datos:');
      roles.forEach(r => console.log(`- ${r.name} (id: ${r._id})`));
    }
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error al consultar roles:', err);
    process.exit(1);
  }
}

main();
