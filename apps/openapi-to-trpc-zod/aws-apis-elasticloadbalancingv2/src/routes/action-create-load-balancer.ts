import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Name: z.string(),
        Subnets: z.array(SubnetIdSchema).exactOptional(),
        SubnetMappings: z.array(SubnetMappingSchema).exactOptional(),
        SecurityGroups: z.array(SecurityGroupIdSchema).exactOptional(),
        Scheme: z.enum(['internet-facing', 'internal']).exactOptional(),
        Tags: z.array(TagSchema).min(1).exactOptional(),
        Type: z.enum(['application', 'network', 'gateway']).exactOptional(),
        IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
        CustomerOwnedIpv4Pool: z
          .string()
          .regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
          .max(256)
          .exactOptional(),
        Action: z.literal('CreateLoadBalancer'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
