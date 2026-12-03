import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const padUsersCountRouter = t.router({
  getPadUsersCount: t.procedure
    .input(v.partial(v.object({ padID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPadUsersCount: t.procedure
    .input(v.partial(v.object({ padID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
