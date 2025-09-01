import jwt from 'jsonwebtoken';

// const generateToken = (user) => {
//   return jwt.sign(
//     { sub: user.id, email: user.email, roleId: user.role_id ?? null },
//     process.env.JWT_SECRET,
//     { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
//   );
// };

// export { generateToken };


export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      role_id: user.role_id, // for DB reference
      role: user.role_name || "user" // optional: for role-based checks
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};
