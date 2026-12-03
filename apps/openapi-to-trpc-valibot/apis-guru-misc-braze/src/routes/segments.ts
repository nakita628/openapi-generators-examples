import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-27T23:59:59-5:00'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsDetails: t.procedure
    .input(
      v.partial(
        v.object({
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsList: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
