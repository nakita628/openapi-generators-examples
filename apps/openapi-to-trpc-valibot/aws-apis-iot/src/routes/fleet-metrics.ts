import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFleetMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const fleetMetricsRouter = t.router({
  getFleetMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListFleetMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
