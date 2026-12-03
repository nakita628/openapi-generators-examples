import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appendChatMessageRouter = t.router({
  getAppendChatMessage: t.procedure
    .input(
      v.partial(
        v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
      ),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppendChatMessage: t.procedure
    .input(
      v.partial(
        v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
      ),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
