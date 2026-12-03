import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateFilterSchema } from '../components'

const t = initTRPC.create()

export const qrCodeAnalyticsRouter = t.router({
  getQrCodeAnalytics: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        scanned: z.boolean().exactOptional(),
        resource_ids: z.array(z.any()).max(100).default([]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
