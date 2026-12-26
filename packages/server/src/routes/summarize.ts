import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { summarizerService } from '../services/summarizer.js';

const router = Router();

// Validation schemas
const fullSummarySchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    abstract: z.string().min(1, 'Abstract is required'),
    fullText: z.string().min(1, 'Full text is required'),
  }),
});

// const sectionSummarySchema = z.object({
//   body: z.object({
//     sections: z.array(
//       z.object({
//         heading: z.string().min(1, 'Heading is required'),
      
//     ).min(1, 'At   content: z.string().min(1, 'Content is required'),
//       })least one section must be provided'),
// });
const sectionSummarySchema = z.object({
  body: z.object({
    sections: z.array(
      z.object({
        heading: z.string().min(1, 'Heading is required'),
        content: z.string().min(1, 'Content is required'),
      })
    ).min(1, 'At least one section must be provided'),
  }),
});

// Endpoint: POST /api/summarize
router.post(
  '/',
  validate(fullSummarySchema),
  async (req, res, next) => {
    try {
      const { title, abstract, fullText } = req.body;

      const summary = await summarizerService.generateFullSummary(
        title,
        abstract,
        fullText
      );

      res.status(200).json({ success: true, data: summary });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: POST /api/summarize/sections
router.post(
  '/sections',
  validate(sectionSummarySchema),
  async (req, res, next) => {
    try {
      const { sections } = req.body;

      const summaries =
        await summarizerService.generateSectionSummaries(sections);

      res.status(200).json({ success: true, data: summaries });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: POST /api/summarize/insights
router.post(
  '/insights',
  validate(fullSummarySchema),
  async (req, res, next) => {
    try {
      const { title, abstract, fullText } = req.body;

      const insights = await summarizerService.generateInsights(
        title,
        abstract,
        fullText
      );

      res.status(200).json({ success: true, data: insights });
    } catch (error) {
      next(error);
    }
  }
);

export default router;