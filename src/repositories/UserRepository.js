import User from '../models/User.js';
class UserRepository {
async create(userData) {
const user = new User(userData);
return user.save();
}
async findByEmail(email) {
return User.findOne({ email }).populate('roles').exec();
}
async findById(id) {
return User.findById(id).populate('roles').exec();
}
async updatePassword(id, hashedPassword) {
return User.findByIdAndUpdate(id, { password: hashedPassword }, { new: true }).exec();
}
async getAll() {
return User.find().populate('roles').exec();
}
async updateProfile(id, data) {
	// Evitar cambios de password por aquí
	const allowed = ['name', 'lastName', 'phoneNumber', 'birthdate', 'url_profile', 'address', 'email'];
	const payload = {};
	for (const k of allowed) if (k in data) payload[k] = data[k];
	return User.findByIdAndUpdate(id, payload, { new: true }).populate('roles').exec();
}
}
export default new UserRepository();