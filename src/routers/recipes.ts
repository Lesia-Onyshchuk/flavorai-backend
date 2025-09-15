import { Router } from 'express';
import { recipeController } from '../controllers/recipes';
import { authMiddleware } from '../middlewares/auth';
import { ratingController } from '../controllers/rating';
import { upload } from '../middlewares/upload';

const router = Router();

router.get('/', recipeController.getAll);
router.get('/:id', recipeController.getById);

router.post(
  '/',
  authMiddleware,
  upload.single('image'),
  recipeController.create,
);
router.post('/:id/rate', authMiddleware, ratingController.addRating);
router.get('/mine/list', authMiddleware, recipeController.getMine);

export default router;
