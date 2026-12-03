import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const topfeedsRouter = t.router({
  getTopfeedsTagMode: t.procedure
    .input(
      v.object({
        tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
        mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
        after: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [10] }),
        ),
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 25),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          topfeeds: v.array(v.pipe(v.string(), v.metadata({ examples: ['b2076afc4930'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
