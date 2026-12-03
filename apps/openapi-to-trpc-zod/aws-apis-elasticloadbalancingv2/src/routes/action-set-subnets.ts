import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSubnetsRouter = t.router({
  getActionSetSubnets: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        Subnets: z.array(SubnetIdSchema).exactOptional(),
        SubnetMappings: z.array(SubnetMappingSchema).exactOptional(),
        IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
        Action: z.literal('SetSubnets'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubnets: t.procedure
    .input(z.object({ Action: z.literal('SetSubnets'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
