import userRepository from '../repositories/UserRepository.js';
class UserService {
async getAll() {
return userRepository.getAll();
}
async getById(id) {
const user = await userRepository.findById(id);
if (!user) {
const err = new Error('Usuario no encontrado');
err.status = 404;
throw err;
}
return {
id: user._id,
email: user.email,
name: user.name,
roles: user.roles.map(r => r.name)
};
}
async updateProfile(id, data) {
	const user = await userRepository.updateProfile(id, data);
	if (!user) {
		const err = new Error('Usuario no encontrado');
		err.status = 404;
		throw err;
	}
	return {
		id: user._id,
		email: user.email,
		name: user.name,
		lastName: user.lastName,
		phoneNumber: user.phoneNumber,
		birthdate: user.birthdate,
		url_profile: user.url_profile,
		address: user.address,
		roles: user.roles.map(r => r.name),
		createdAt: user.createdAt
	};
}
}
export default new UserService();