import { prisma } from '../../lib/prisma';

export default defineEventHandler(async (event) => {
  const user = event.context.user;
  const id = event.context.params?.id;
  const body = await readBody(event);

  const bug = await prisma.bug.update({
    where: { id },
    data: {
      title: body.title,
      description: body.description,
      priority: body.priority,
      status: body.status,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
      assignedTo: body.assignedToId
        ? { connect: { id: body.assignedToId } }
        : { disconnect: true },
      tags: body.tagIds?.length
        ? { set: body.tagIds.map((id: string) => ({ id })) }
        : undefined,
    },
  });

  return { bug };
});
