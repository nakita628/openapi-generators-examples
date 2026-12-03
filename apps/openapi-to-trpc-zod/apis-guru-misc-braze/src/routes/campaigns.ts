import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaignsDataSeries: t.procedure
    .input(
      z.object({
        campaign_id: z
          .string()
          .meta({ examples: ['{{campaign_identifier}}'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['7'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsDetails: t.procedure
    .input(
      z.object({
        campaign_id: z
          .string()
          .meta({ examples: ['{{campaign_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsList: t.procedure
    .input(
      z.object({
        page: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        include_archived: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
        'last_edit.time[gt]': z
          .string()
          .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
