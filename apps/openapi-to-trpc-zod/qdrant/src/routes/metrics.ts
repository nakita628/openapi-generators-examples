import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(
      z.object({
        anonymize: z.boolean().exactOptional(),
        per_collection: z.boolean().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
