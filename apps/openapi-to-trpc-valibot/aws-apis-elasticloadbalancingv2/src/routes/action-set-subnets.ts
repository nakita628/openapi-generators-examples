import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSubnetsRouter = t.router({
  getActionSetSubnets: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Subnets: v.optional(v.array(SubnetIdSchema)),
        SubnetMappings: v.optional(v.array(SubnetMappingSchema)),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
        Action: v.literal('SetSubnets'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubnets: t.procedure
    .input(v.object({ Action: v.literal('SetSubnets'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
