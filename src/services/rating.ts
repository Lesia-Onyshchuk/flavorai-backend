import { prisma } from '../db/prisma';

export const ratingService = {
  async addRating(userId: number, recipeId: number, score: number) {
    if (score < 1 || score > 5)
      throw new Error('Score must be between 1 and 5');

    return prisma.rating.upsert({
      where: { userId_recipeId: { userId, recipeId } },
      update: { score },
      create: { userId, recipeId, score },
    });
  },
};
