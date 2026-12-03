import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          firstname: v.string(),
          lastname: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUseridPhoto: t.procedure
    .input(v.object({ userid: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
