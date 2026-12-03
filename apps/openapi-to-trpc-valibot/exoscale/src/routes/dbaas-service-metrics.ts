import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dbaasServiceMetricsRouter = t.router({
  postDbaasServiceMetricsServiceName: t.procedure
    .input(
      v.object({
        'service-name': v.string(),
        period: v.optional(
          v.pipe(
            v.picklist(['hour', 'week', 'year', 'month', 'day']),
            v.description('Metrics time period (default: hour)'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ metrics: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
