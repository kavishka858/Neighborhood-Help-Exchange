import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all requests
router.get('/', async (req, res) => {
  try {
    const { category, search, type, userId, status } = req.query;
    
    let where: any = {};
    if (category) where.category = String(category);
    if (type) where.type = String(type);
    if (userId) where.userId = String(userId);
    if (status) where.status = String(status);
    if (search) {
      where.OR = [
        { title: { contains: String(search) } },
        { description: { contains: String(search) } }
      ];
    }

    const requests = await prisma.helpRequest.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, avatar: true, userType: true }
        },
        responses: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(requests);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single request
router.get('/:id', async (req, res) => {
  try {
    const request = await prisma.helpRequest.findUnique({
      where: { id: req.params.id },
      include: {
        user: {
          select: { id: true, name: true, email: true, avatar: true, userType: true }
        },
        responses: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true }
            }
          },
          orderBy: { createdAt: 'asc' }
        }
      }
    });

    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create request
router.post('/', async (req, res) => {
  try {
    const { title, description, category, location, userId, type } = req.body;
    const request = await prisma.helpRequest.create({
      data: {
        title,
        description,
        category,
        location,
        userId,
        type: type || 'NEED'
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true }
        }
      }
    });
    res.status(201).json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Add response to request
router.post('/:id/responses', async (req, res) => {
  try {
    const { userId, message } = req.body;
    const response = await prisma.response.create({
      data: {
        message,
        requestId: req.params.id,
        userId
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true }
        }
      }
    });
    res.status(201).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update request status or details
router.patch('/:id', async (req, res) => {
  try {
    const { status, acceptedResponseId } = req.body;
    const request = await prisma.helpRequest.update({
      where: { id: req.params.id },
      data: {
        status,
        acceptedResponseId
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true }
        }
      }
    });
    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
