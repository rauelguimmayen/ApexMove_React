import * as User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import { createAccessToken } from '../auth.js';

export const registerUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    await User.create({ email, password: hashedPassword });
    return res.status(201).send({ message: 'User registered successfully' });
  } catch (error) {
    if (error.code === '23505') return res.status(409).send({ message: 'Duplicate Email Exist' });
    return res.status(500).send({ error: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email)               return res.status(404).send({ message: 'No email found' });
  if (!email.includes('@')) return res.status(400).send({ message: 'Invalid email format' });

  try {
    const user = await User.findByEmail(email);
    if (!user) return res.status(404).send({ message: 'No email found' });

    const isPasswordCorrect = bcrypt.compareSync(password, user.password);
    if (!isPasswordCorrect) return res.status(401).send({ message: 'Incorrect email or password' });

    return res.status(200).send({
      success: true,
      message: 'User logged in successfully',
      access: createAccessToken(user),
    });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).send({ error: 'User not found' });
    const { password, ...safeUser } = user;
    return res.status(200).send({ user: safeUser });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};