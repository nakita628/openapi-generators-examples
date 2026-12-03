import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessionsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
