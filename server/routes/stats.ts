import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalRequests = await prisma.helpRequest.count();
    const openRequests = await prisma.helpRequest.count({ where: { status: 'open' } });
    const inProgressRequests = await prisma.helpRequest.count({ where: { status: 'in-progress' } });
    const completedRequests = await prisma.helpRequest.count({ where: { status: 'completed' } });
    const totalResponses = await prisma.response.count();

    // Category breakdown
    const requests = await prisma.helpRequest.findMany({
      select: { category: true }
    });
    
    const categoryMap: Record<string, number> = {};
    requests.forEach(req => {
      categoryMap[req.category] = (categoryMap[req.category] || 0) + 1;
    });

    const categoryBreakdown = Object.entries(categoryMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    res.json({
      totalUsers,
      totalRequests,
      openRequests,
      inProgressRequests,
      completedRequests,
      totalResponses,
      categoryBreakdown
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
