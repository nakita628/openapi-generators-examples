import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEventConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypeRouter = t.router({
  getEventConfigurationsResourceType: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
      }),
    )
    .output(ListEventConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
