import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionSearchLocalGatewayRoutesRouter = t.router({
  getActionSearchLocalGatewayRoutes: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableId: v.string(),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('SearchLocalGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSearchLocalGatewayRoutes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('SearchLocalGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
