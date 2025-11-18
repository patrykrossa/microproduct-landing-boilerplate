export const verifyEmail = async (email: string) => {
	const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!regex.test(email.toLowerCase())) {
		return { valid: false, reason: 'Invalid email.' };
	}
	return { valid: true };
};
