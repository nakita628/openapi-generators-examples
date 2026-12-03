import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEventConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypeRouter = t.router({
  getEventConfigurationsResourceType: t.procedure
    .input(
      v.object({
        resourceType: v.picklist(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      }),
    )
    .output(ListEventConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
