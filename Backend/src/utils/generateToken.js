import jwt from 'jsonwebtoken';

const generateToken = (user) => {
  return jwt.sign(
    { sub: user.id, email: user.email, roleId: user.role_id ?? null },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

export { generateToken };
