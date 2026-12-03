import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasServiceMetricsRouter = t.router({
  postDbaasServiceMetricsServiceName: t.procedure
    .input(
      z.object({
        'service-name': z.string(),
        period: z
          .enum(['hour', 'week', 'year', 'month', 'day'])
          .meta({ description: 'Metrics time period (default: hour)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ metrics: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
