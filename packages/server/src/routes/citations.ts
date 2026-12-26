import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { citationService } from '../services/citation.js';

const router = Router();

const generateCitationSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'title is required'),
    authors: z.array(z.string()).min(1, 'At least one author is required'),
    year: z.string().optional(),
    journal: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().optional(),
  }),
});

// Endpoint: POST /api/citations
router.post(
  '/',
  validate(generateCitationSchema),
  async (req, res, next) => {
    try {
      const citations = citationService.generateCitations(req.body);
      res.status(200).json({ success: true, data: citations });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
