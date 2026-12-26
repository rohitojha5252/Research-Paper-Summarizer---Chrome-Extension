import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { rateLimiter } from './middleware/rate-limiter.js';
import { errorHandler } from './middleware/error-handler.js';

// Load environment variables
dotenv.config();

// Import routes
import summarizeRouter from './routes/summarize.js';
import chatRouter from './routes/chat.js';
import citationsRouter from './routes/citations.js';
import papersRouter from './routes/papers.js';

const app = express();
const port = process.env.PORT || 3001;

// CORS configuration - allow chrome extension requests
const allowedOrigins = process.env.CORS_ORIGIN || 'chrome-extension://*';
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or server-to-server)
    if (!origin) return callback(null, true);
    
    // Check if origin matches chrome-extension pattern
    if (origin.startsWith('chrome-extension://') || origin === 'null') {
      return callback(null, true);
    }
    
    // For local testing
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'), false);
  },
  credentials: true
}));

// Body parsers with large limit for handling full paper texts
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Apply rate limiter globally
app.use(rateLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/summarize', summarizeRouter);
app.use('/api/chat', chatRouter);
app.use('/api/citations', citationsRouter);
app.use('/api/papers', papersRouter);

// Global Error Handler
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`[Server] Research Paper Summarizer API running on port ${port}`);
});

export default app;
