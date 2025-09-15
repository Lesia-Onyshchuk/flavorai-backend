import { Request, Response } from 'express';
import { recipeService } from '../services/recipes';

export const recipeController = {
  async getAll(req: Request, res: Response) {
    const recipes = await recipeService.getAll();
    res.json(recipes);
  },

  async getById(req: Request, res: Response) {
    const id = Number(req.params.id);
    const recipe = await recipeService.getById(id);
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
    res.json(recipe);
  },

  async create(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { title, description, ingredients, instructions } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const recipe = await recipeService.create({
      title,
      description,
      ingredients,
      instructions,
      imageUrl,
      userId,
    });
    res.status(201).json(recipe);
  },

  async getMine(req: Request, res: Response) {
    const userId = (req as any).userId;
    const recipes = await recipeService.getMine(userId);
    res.json(recipes);
  },
};
