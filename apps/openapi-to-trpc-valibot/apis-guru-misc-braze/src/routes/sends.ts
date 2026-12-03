import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sendsRouter = t.router({
  getSendsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
          send_id: v.pipe(v.string(), v.metadata({ examples: ['{{send_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
