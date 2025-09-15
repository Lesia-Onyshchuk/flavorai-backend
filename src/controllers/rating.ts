import { Request, Response } from 'express';
import { ratingService } from '../services/rating';

export const ratingController = {
  async addRating(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const recipeId = Number(req.params.id);
      const { score } = req.body;

      const rating = await ratingService.addRating(userId, recipeId, score);
      res.json(rating);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },
};
