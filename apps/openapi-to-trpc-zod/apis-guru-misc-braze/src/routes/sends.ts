import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sendsRouter = t.router({
  getSendsDataSeries: t.procedure
    .input(
      z.object({
        campaign_id: z
          .string()
          .meta({ examples: ['{{campaign_identifier}}'] })
          .exactOptional(),
        send_id: z
          .string()
          .meta({ examples: ['{{send_identifier}}'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['30'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
