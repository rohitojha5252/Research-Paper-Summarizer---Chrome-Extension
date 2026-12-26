import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { ragService } from '../services/rag.js';

const router = Router();

// Validation schemas
const initChatSchema = z.object({
  body: z.object({
    paperId: z.string().min(1, 'paperId is required'),
    fullText: z.string().min(1, 'fullText is required'),
  }),
});

const queryChatSchema = z.object({
  body: z.object({
    paperId: z.string().min(1, 'paperId is required'),
    question: z.string().min(1, 'question is required'),
    fullText: z.string().optional(),
  }),
});

// Endpoint: POST /api/chat/init
router.post(
  '/init',
  validate(initChatSchema),
  async (req, res, next) => {
    try {
      const { paperId, fullText } = req.body;
      const totalChunks = await ragService.indexPaper(paperId, fullText);
      res.status(200).json({
        success: true,
        message: totalChunks > 0 ? `Indexed paper with ${totalChunks} chunks.` : 'Paper already indexed.',
      });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: POST /api/chat/query
router.post(
  '/query',
  validate(queryChatSchema),
  async (req, res, next) => {
    try {
      const { paperId, question, fullText } = req.body;
      const result = await ragService.queryPaper(paperId, question, fullText);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
