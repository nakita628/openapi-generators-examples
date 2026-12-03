import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetricsSummarySchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(v.partial(v.object({ format: v.string() })))
    .output(MetricsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
