import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AvailabilityZoneSchema,
  ListenerSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        Listeners: z.array(ListenerSchema),
        AvailabilityZones: z.array(AvailabilityZoneSchema).exactOptional(),
        Subnets: z.array(SubnetIdSchema).exactOptional(),
        SecurityGroups: z.array(SecurityGroupIdSchema).exactOptional(),
        Scheme: z.string().exactOptional(),
        Tags: z.array(TagSchema).min(1).exactOptional(),
        Action: z.literal('CreateLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
