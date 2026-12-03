import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignIpv6AddressesRouter = t.router({
  getActionAssignIpv6Addresses: t.procedure
    .input(
      z.object({
        Ipv6AddressCount: z.int().exactOptional(),
        Ipv6Addresses: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Ipv6PrefixCount: z.int().exactOptional(),
        Ipv6Prefix: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('AssignIpv6Addresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignIpv6Addresses: t.procedure
    .input(z.object({ Action: z.literal('AssignIpv6Addresses'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
