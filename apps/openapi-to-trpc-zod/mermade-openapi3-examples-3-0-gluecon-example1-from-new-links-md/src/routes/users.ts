import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        id: z.int().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUseridPhoto: t.procedure.input(z.object({ userid: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
