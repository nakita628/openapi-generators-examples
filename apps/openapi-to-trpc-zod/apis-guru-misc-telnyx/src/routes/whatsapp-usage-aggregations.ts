import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WhatsAppUsageAggregationsResponseContainerSchema } from '../components'

const t = initTRPC.create()

export const whatsappUsageAggregationsRouter = t.router({
  getWhatsappUsageAggregations: t.procedure
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
      }),
    )
    .output(WhatsAppUsageAggregationsResponseContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
