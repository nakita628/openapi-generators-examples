import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const createSessionRouter = t.router({
  getCreateSession: t.procedure
    .input(
      v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ sessionID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateSession: t.procedure
    .input(
      v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ sessionID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
