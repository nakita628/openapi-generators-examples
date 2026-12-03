import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedDetails: t.procedure
    .input(
      v.partial(
        v.object({
          card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedList: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          include_archived: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
