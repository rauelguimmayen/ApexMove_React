const validateUser = (req, res, next) => {
  const { email, password } = req.body;

  if (email && !email.includes('@')) {
    return res.status(400).json({ message: 'Invalid email format' });
  }
  if (password && password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters long' });
  }

  next();
};

export default validateUser;