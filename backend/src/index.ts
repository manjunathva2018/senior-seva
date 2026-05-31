import express, { Express } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import http from 'http';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/authRoutes';
import medicineRoutes from './routes/medicineRoutes';
import emergencyRoutes from './routes/emergencyRoutes';
import videoCallRoutes from './routes/videoCallRoutes';
import assistanceRoutes from './routes/assistanceRoutes';
import guideRoutes from './routes/guideRoutes';
import notificationRoutes from './routes/notificationRoutes';

const app: Express = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Database connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/elderly-support';
mongoose
  .connect(mongoUri)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/calls', videoCallRoutes);
app.use('/api/assistance', assistanceRoutes);
app.use('/api/guides', guideRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// Socket.IO for real-time communication
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join user room
  socket.on('join', (userId: string) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined`);
  });

  // Video call signaling
  socket.on('call-offer', (data: any) => {
    io.to(`user_${data.recipientId}`).emit('call-offer', {
      offer: data.offer,
      callerId: data.callerId,
    });
  });

  socket.on('call-answer', (data: any) => {
    io.to(`user_${data.callerId}`).emit('call-answer', {
      answer: data.answer,
    });
  });

  socket.on('ice-candidate', (data: any) => {
    io.to(`user_${data.recipientId}`).emit('ice-candidate', {
      candidate: data.candidate,
    });
  });

  // Real-time notifications
  socket.on('send-notification', (data: any) => {
    io.to(`user_${data.userId}`).emit('notification', data);
  });

  // Typing indicator
  socket.on('typing', (data: any) => {
    io.to(`user_${data.recipientId}`).emit('user-typing', {
      userId: data.userId,
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { io };
