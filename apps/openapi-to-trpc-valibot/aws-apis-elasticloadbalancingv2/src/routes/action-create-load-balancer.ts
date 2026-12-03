import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      v.object({
        Name: v.string(),
        Subnets: v.optional(v.array(SubnetIdSchema)),
        SubnetMappings: v.optional(v.array(SubnetMappingSchema)),
        SecurityGroups: v.optional(v.array(SecurityGroupIdSchema)),
        Scheme: v.optional(v.picklist(['internet-facing', 'internal'])),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.minLength(1))),
        Type: v.optional(v.picklist(['application', 'network', 'gateway'])),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        CustomerOwnedIpv4Pool: v.optional(
          v.pipe(v.string(), v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/), v.maxCodePoints(256)),
        ),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
