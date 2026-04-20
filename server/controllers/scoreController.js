const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { calculateProductivitySummary } = require('../utils/scoreHelper');

const getScore = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' }
    });

    res.json(calculateProductivitySummary(tasks));

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch score' });
  }
};

module.exports = {
  getScore
};
