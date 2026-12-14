import { Router } from 'express';
import { createLetter, getLetterBySlug, listLetters } from '../controllers/letterController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', requireAuth, listLetters);
router.post('/', requireAuth, createLetter);
router.get('/:slug', getLetterBySlug);

export default router;
