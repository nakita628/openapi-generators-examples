import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIpAddressTypeRouter = t.router({
  getActionSetIpAddressType: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        IpAddressType: z.enum(['ipv4', 'dualstack']),
        Action: z.literal('SetIpAddressType'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIpAddressType: t.procedure
    .input(z.object({ Action: z.literal('SetIpAddressType'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
