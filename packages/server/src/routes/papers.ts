import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/db.js';
import { validate } from '../middleware/validate.js';
import { AppError } from '../middleware/error-handler.js';

const router = Router();

// Validation schemas
const createPaperSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'title is required'),
    authors: z.array(z.string()),
    abstract: z.string(),
    fullText: z.string(),
    source: z.enum(['arxiv', 'ieee', 'acm', 'springer', 'elsevier', 'researchgate', 'pdf']),
    url: z.string().url('url must be valid'),
    doi: z.string().optional().nullable(),
    year: z.string().optional().nullable(),
    journal: z.string().optional().nullable(),
    summaryContent: z.object({
      tldr: z.string(),
      problem: z.string(),
      solution: z.string(),
      contributions: z.array(z.string()),
      results: z.array(z.string()),
      limitations: z.array(z.string()),
      futureWork: z.array(z.string()),
    }).optional(),
  }),
});

const addNoteSchema = z.object({
  body: z.object({
    content: z.string().min(1, 'content is required'),
  }),
});

const updateNoteSchema = z.object({
  body: z.object({
    content: z.string().min(1, 'content is required'),
  }),
});

const addMessageSchema = z.object({
  body: z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().min(1, 'content is required'),
    sources: z.array(
      z.object({
        text: z.string(),
        score: z.number(),
      })
    ).optional(),
  }),
});

// Endpoint: POST /api/papers
router.post(
  '/',
  validate(createPaperSchema),
  async (req, res, next) => {
    try {
      const { title, authors, abstract, fullText, source, url, doi, year, journal, summaryContent } = req.body;

      const paper = await prisma.paper.upsert({
        where: { url },
        update: {
          title,
          authors: JSON.stringify(authors),
          abstract,
          fullText,
          doi,
          year,
          journal,
          source,
        },
        create: {
          title,
          authors: JSON.stringify(authors),
          abstract,
          fullText,
          doi,
          year,
          journal,
          source,
          url,
        },
      });

      if (summaryContent) {
        await prisma.summary.create({
          data: {
            paperId: paper.id,
            type: 'full',
            content: JSON.stringify(summaryContent),
          },
        });
      }

      res.status(201).json({ success: true, data: paper });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: GET /api/papers
router.get('/', async (req, res, next) => {
  try {
    const papers = await prisma.paper.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        authors: true,
        source: true,
        url: true,
        year: true,
        journal: true,
        createdAt: true,
      },
    });

    const formattedPapers = papers.map((p) => ({
      ...p,
      authors: JSON.parse(p.authors) as string[],
    }));

    res.status(200).json({ success: true, data: formattedPapers });
  } catch (error) {
    next(error);
  }
});

// Endpoint: GET /api/papers/:id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const paper = await prisma.paper.findUnique({
      where: { id },
      include: {
        summaries: { orderBy: { createdAt: 'desc' } },
        notes: { orderBy: { createdAt: 'desc' } },
        messages: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!paper) {
      throw new AppError('Paper not found', 404);
    }

    const formattedPaper = {
      ...paper,
      authors: JSON.parse(paper.authors) as string[],
      summaries: paper.summaries.map((s) => ({ ...s, content: JSON.parse(s.content) })),
      messages: paper.messages.map((m) => ({
        ...m,
        sources: m.sources ? JSON.parse(m.sources) : null,
      })),
    };

    res.status(200).json({ success: true, data: formattedPaper });
  } catch (error) {
    next(error);
  }
});

// Endpoint: DELETE /api/papers/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.paper.delete({ where: { id } });
    res.status(200).json({ success: true, message: 'Paper deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

// Endpoint: POST /api/papers/:id/notes
router.post(
  '/:id/notes',
  validate(addNoteSchema),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { content } = req.body;

      const paperExists = await prisma.paper.findUnique({ where: { id } });
      if (!paperExists) {
        throw new AppError('Paper not found', 404);
      }

      const note = await prisma.note.create({
        data: {
          paperId: id,
          content,
        },
      });

      res.status(201).json({ success: true, data: note });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: PUT /api/papers/notes/:noteId
router.put(
  '/notes/:noteId',
  validate(updateNoteSchema),
  async (req, res, next) => {
    try {
      const { noteId } = req.params;
      const { content } = req.body;

      const updatedNote = await prisma.note.update({
        where: { id: noteId },
        data: { content },
      });

      res.status(200).json({ success: true, data: updatedNote });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: DELETE /api/papers/notes/:noteId
router.delete('/notes/:noteId', async (req, res, next) => {
  try {
    const { noteId } = req.params;
    await prisma.note.delete({ where: { id: noteId } });
    res.status(200).json({ success: true, message: 'Note deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

// Endpoint: POST /api/papers/:id/messages
router.post(
  '/:id/messages',
  validate(addMessageSchema),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { role, content, sources } = req.body;

      const paperExists = await prisma.paper.findUnique({ where: { id } });
      if (!paperExists) {
        throw new AppError('Paper not found', 404);
      }

      const message = await prisma.chatMessage.create({
        data: {
          paperId: id,
          role,
          content,
          sources: sources ? JSON.stringify(sources) : null,
        },
      });

      res.status(201).json({ success: true, data: message });
    } catch (error) {
      next(error);
    }
  }
);

// Endpoint: GET /api/papers/:id/messages
router.get('/:id/messages', async (req, res, next) => {
  try {
    const { id } = req.params;

    const paperExists = await prisma.paper.findUnique({ where: { id } });
    if (!paperExists) {
      throw new AppError('Paper not found', 404);
    }

    const messages = await prisma.chatMessage.findMany({
      where: { paperId: id },
      orderBy: { createdAt: 'asc' },
    });

    const formattedMessages = messages.map((m) => ({
      ...m,
      sources: m.sources ? JSON.parse(m.sources) : null,
    }));

    res.status(200).json({ success: true, data: formattedMessages });
  } catch (error) {
    next(error);
  }
});

export default router;