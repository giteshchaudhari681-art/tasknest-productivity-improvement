const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.task.deleteMany({});

  // Seed tasks
  await prisma.task.createMany({
    data: [
      { title: 'Finish assignment', completed: false, isImportant: true },
      {
        title: 'Review lecture notes',
        completed: true,
        completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
      {
        title: 'Complete coding challenge',
        completed: true,
        isImportant: true,
        completedAt: new Date(),
      },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
