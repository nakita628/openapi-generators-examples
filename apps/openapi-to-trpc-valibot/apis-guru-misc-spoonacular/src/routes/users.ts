import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersConnect: t.procedure
    .input(
      v.pipe(
        v.object({
          email: v.pipe(v.string(), v.minCodePoints(1)),
          firstName: v.pipe(v.string(), v.minCodePoints(1)),
          lastName: v.pipe(v.string(), v.minCodePoints(1)),
          username: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .output(
      v.pipe(
        v.object({
          hash: v.pipe(v.string(), v.minCodePoints(1)),
          username: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
