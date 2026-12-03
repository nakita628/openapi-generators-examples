import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionSearchTransitGatewayRoutesRouter = t.router({
  getActionSearchTransitGatewayRoutes: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        Filter: v.array(v.intersect([FilterSchema, v.any()])),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('SearchTransitGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSearchTransitGatewayRoutes: t.procedure
    .input(
      v.object({
        Action: v.literal('SearchTransitGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
