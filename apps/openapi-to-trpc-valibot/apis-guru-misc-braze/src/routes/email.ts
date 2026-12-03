import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const emailRouter = t.router({
  getEmailHardBounces: t.procedure
    .input(
      v.partial(
        v.object({
          start_date: v.pipe(v.string(), v.metadata({ examples: ['2019-01-01'] })),
          end_date: v.pipe(v.string(), v.metadata({ examples: ['2019-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailUnsubscribes: t.procedure
    .input(
      v.partial(
        v.object({
          start_date: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] })),
          end_date: v.pipe(v.string(), v.metadata({ examples: ['2020-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
