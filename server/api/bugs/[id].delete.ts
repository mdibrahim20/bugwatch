import { prisma } from '../../lib/prisma';

export default defineEventHandler(async (event) => {
  const user = event.context.user;
  const id = event.context.params?.id;

  const bug = await prisma.bug.update({
    where: { id },
    data: {
      isDeleted: true
    }
  });

  return { message: 'Bug soft deleted', bug };
});
