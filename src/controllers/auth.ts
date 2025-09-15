import { Request, Response } from 'express';
import { authService } from '../services/auth';

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await authService.register(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },

  async logout(req: Request, res: Response) {
    try {
      res.json({ message: 'Logged out successfully' });
    } catch (err: any) {
      res.status(500).json({ error: 'Something went wrong' });
    }
  },
};
