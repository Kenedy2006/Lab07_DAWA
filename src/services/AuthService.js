import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/UserRepository.js';
import roleRepository from '../repositories/RoleRepository.js';
class AuthService {
async signUp({ email, password, name, lastName, phoneNumber, birthdate, url_profile, address, roles = ['user'] }) {
const existing = await userRepository.findByEmail(email);
if (existing) {
const err = new Error('El email ya se encuentra en uso');
err.status = 400;
throw err;
}
// Validaciones básicas
if (!lastName || !phoneNumber || !birthdate) {
	const err = new Error('lastName, phoneNumber y birthdate son requeridos');
	err.status = 400;
	throw err;
}
// Password policy: min 8 chars, 1 uppercase, 1 digit, 1 special (# $ % & * @)
const pwRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[#$%&*@]).{8,}$/;
if (!pwRegex.test(password)) {
	const err = new Error('La contrase\u00f1a debe tener al menos 8 caracteres, 1 may\u00fascula, 1 d\u00edgito y 1 caracter especial (# $ % & * @)');
	err.status = 400;
	throw err;
}
//lógica para encriptar el password
const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
const hashed = await bcrypt.hash(password, saltRounds);
// Asignar los role ids
const roleDocs = [];
for (const r of roles) {
let roleDoc = await roleRepository.findByName(r);
if (!roleDoc) roleDoc = await roleRepository.create({ name: r });
roleDocs.push(roleDoc._id);
}
const user = await userRepository.create({ email, password: hashed, name, lastName, phoneNumber, birthdate, url_profile, address, roles: roleDocs });
return {
id: user._id,
email: user.email,
name: user.name
};
}
async signIn({ email, password }) {
const user = await userRepository.findByEmail(email);
if (!user) {
const err = new Error('Credenciales inválidas');
err.status = 401;
throw err;
}
const ok = await bcrypt.compare(password, user.password);
if (!ok) {
const err = new Error('Credenciales inválidas');
err.status = 401;
throw err;
}
const token = jwt.sign({
sub: user._id,
roles: user.roles.map(r => r.name) },
process.env.JWT_SECRET,
{
expiresIn: process.env.JWT_EXPIRES_IN || '1h'
}
);
// console.log("Verify:", jwt.verify(token, process.env.JWT_SECRET));
return { token };
}
}
export default new AuthService();