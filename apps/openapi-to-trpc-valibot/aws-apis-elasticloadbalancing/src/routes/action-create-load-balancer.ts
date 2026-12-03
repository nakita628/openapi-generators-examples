import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        LoadBalancerName: v.string(),
        Listeners: v.array(ListenerSchema),
        AvailabilityZones: v.optional(v.array(AvailabilityZoneSchema)),
        Subnets: v.optional(v.array(SubnetIdSchema)),
        SecurityGroups: v.optional(v.array(SecurityGroupIdSchema)),
        Scheme: v.optional(v.string()),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.minLength(1))),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
