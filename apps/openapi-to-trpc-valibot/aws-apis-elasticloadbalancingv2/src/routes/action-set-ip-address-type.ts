import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIpAddressTypeRouter = t.router({
  getActionSetIpAddressType: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        IpAddressType: v.picklist(['ipv4', 'dualstack']),
        Action: v.literal('SetIpAddressType'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIpAddressType: t.procedure
    .input(v.object({ Action: v.literal('SetIpAddressType'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
