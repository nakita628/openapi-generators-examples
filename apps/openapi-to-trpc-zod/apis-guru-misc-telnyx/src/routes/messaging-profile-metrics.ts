import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const messagingProfileMetricsRouter = t.router({
  getMessagingProfileMetrics: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        id: z.uuid().exactOptional(),
        time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingProfileHighLevelMetricsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
