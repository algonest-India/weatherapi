import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// View engine configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Static files middleware
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
import weatherRoutes from './routes/weather.js';
app.use('/', weatherRoutes);

// Error handling middleware (must be after routes)
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // If response was already sent, delegate to default error handler
  if (res.headersSent) {
    return next(err);
  }
  
  // Determine status code
  const statusCode = err.statusCode || 500;
  
  // Render error page
  res.status(statusCode).render('error', { 
    message: err.message || 'Something went wrong!',
    error: NODE_ENV === 'development' ? err : {} 
  });
});

// 404 handler (must be last, after all routes and error handlers)
app.use((req, res) => {
  res.status(404).render('404', { url: req.url });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${NODE_ENV}`);
  console.log(`⏰ Started at: ${new Date().toISOString()}\n`);
});
