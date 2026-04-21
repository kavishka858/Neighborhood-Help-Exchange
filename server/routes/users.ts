import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        userType: true,
        skills: true,
        createdAt: true
      }
    });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single user stats and activity
router.get('/:id/stats', async (req, res) => {
  try {
    const userId = req.params.id;
    const requestsCreated = await prisma.helpRequest.count({ where: { userId } });
    const responsesGiven = await prisma.response.count({ where: { userId } });
    const completedTasks = await prisma.helpRequest.count({ 
      where: { userId, status: 'completed' } 
    });

    res.json({
      requestsCreated,
      responsesGiven,
      completedTasks
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
