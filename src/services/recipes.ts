import { prisma } from '../db/prisma';

export const recipeService = {
  async getAll() {
    return prisma.recipe.findMany({
      include: { user: { select: { id: true, email: true } } },
    });
  },

  async getById(id: number) {
    return prisma.recipe.findUnique({
      where: { id },
      include: { user: { select: { id: true, email: true } } },
    });
  },

  async create(data: {
    title: string;
    description: string;
    ingredients: string;
    instructions: string;
    userId: number;
    imageUrl?: string | null;
  }) {
    return prisma.recipe.create({ data });
  },

  async getMine(userId: number) {
    return prisma.recipe.findMany({
      where: { userId },
    });
  },
};
