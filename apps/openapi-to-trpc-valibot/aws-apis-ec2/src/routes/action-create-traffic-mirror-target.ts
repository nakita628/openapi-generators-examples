import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorTargetRouter = t.router({
  getActionCreateTrafficMirrorTarget: t.procedure
    .input(
      v.object({
        NetworkInterfaceId: v.optional(v.string()),
        NetworkLoadBalancerArn: v.optional(v.string()),
        Description: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        GatewayLoadBalancerEndpointId: v.optional(v.string()),
        Action: v.literal('CreateTrafficMirrorTarget'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorTarget: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTrafficMirrorTarget'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
