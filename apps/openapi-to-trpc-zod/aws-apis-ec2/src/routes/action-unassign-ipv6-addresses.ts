import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignIpv6AddressesRouter = t.router({
  getActionUnassignIpv6Addresses: t.procedure
    .input(
      z.object({
        Ipv6Addresses: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Ipv6Prefix: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('UnassignIpv6Addresses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignIpv6Addresses: t.procedure
    .input(
      z.object({ Action: z.literal('UnassignIpv6Addresses'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
