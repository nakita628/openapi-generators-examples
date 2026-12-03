import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableRouter = t.router({
  getActionCreateLocalGatewayRouteTable: t.procedure
    .input(
      v.object({
        LocalGatewayId: v.string(),
        Mode: v.optional(v.picklist(['direct-vpc-routing', 'coip'])),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateLocalGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTable: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateLocalGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
