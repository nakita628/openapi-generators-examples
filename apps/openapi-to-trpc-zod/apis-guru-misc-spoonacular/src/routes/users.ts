import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersConnect: t.procedure
    .input(
      z
        .object({
          email: z.string().min(1),
          firstName: z.string().min(1),
          lastName: z.string().min(1),
          username: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .output(
      z.object({ hash: z.string().min(1), username: z.string().min(1) }).meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
