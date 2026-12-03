import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaignsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsDetails: t.procedure
    .input(
      v.partial(
        v.object({
          campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsList: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          include_archived: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
          'last_edit.time[gt]': v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
