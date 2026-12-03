import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetricsSummarySchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(z.object({ format: z.string().exactOptional() }))
    .output(MetricsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
