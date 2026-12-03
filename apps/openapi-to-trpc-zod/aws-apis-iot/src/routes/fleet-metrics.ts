import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFleetMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const fleetMetricsRouter = t.router({
  getFleetMetrics: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListFleetMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
