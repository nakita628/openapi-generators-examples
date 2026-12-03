import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorTargetRouter = t.router({
  getActionCreateTrafficMirrorTarget: t.procedure
    .input(
      z.object({
        NetworkInterfaceId: z.string().exactOptional(),
        NetworkLoadBalancerArn: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        GatewayLoadBalancerEndpointId: z.string().exactOptional(),
        Action: z.literal('CreateTrafficMirrorTarget'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorTarget: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTrafficMirrorTarget'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
