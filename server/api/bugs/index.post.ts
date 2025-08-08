// import { prisma } from '../../lib/prisma';

// export default defineEventHandler(async (event) => {
//   const user = event.context.user;
//   const body = await readBody(event);

//   const bug = await prisma.bug.create({
//     data: {
//       title: body.title,
//       description: body.description,
//       priority: body.priority,
//       status: body.status,
//       dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
//       reporter: {
//         connect: { id: user.id }
//       },
//       assignedTo: body.assignedToId
//         ? { connect: { id: body.assignedToId } }
//         : undefined,
//       tags: body.tagIds?.length
//         ? { connect: body.tagIds.map((id: string) => ({ id })) }
//         : undefined,
//     },
//   });

//   return { bug };
// });


import { getUserFromSession } from '../../utils/auth';
import { prisma } from '../../lib/prisma';


export default defineEventHandler(async (event) => {
  const user = await getUserFromSession(event)
  if (!user) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  const body = await readBody(event)

  const bug = await prisma.bug.create({
    data: {
      title: body.title,
      description: body.description,
      priority: body.priority,
      status: body.status,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
      reporter: { connect: { id: user.id } },
      assignedTo: body.assignedToId
        ? { connect: { id: body.assignedToId } }
        : undefined,
      tags: body.tagIds?.length
        ? { connect: body.tagIds.map((id) => ({ id })) }
        : undefined
    },
  })

  return { bug }
})
