import { prisma } from '../../lib/prisma';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);

  const where: any = {
    isDeleted: false,
  };

  if (typeof query.status === 'string' && query.status) {
    const statuses = query.status.split(',').filter(Boolean);
    where.status = { in: statuses };
  }

  if (typeof query.priority === 'string' && query.priority) {
    const priorities = query.priority.split(',').filter(Boolean);
    where.priority = { in: priorities };
  }

  if (query.reporterId && query.reporterId !== '') {
    where.reporterId = query.reporterId;
  }

  const bugs = await prisma.bug.findMany({
    where,
    include: {
      reporter: true,
      assignedTo: true,
      tags: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return { bugs };
});
