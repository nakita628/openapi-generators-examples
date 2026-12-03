import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const copyPadWithoutHistoryRouter = t.router({
  getCopyPadWithoutHistory: t.procedure
    .input(
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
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
  postCopyPadWithoutHistory: t.procedure
    .input(
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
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
