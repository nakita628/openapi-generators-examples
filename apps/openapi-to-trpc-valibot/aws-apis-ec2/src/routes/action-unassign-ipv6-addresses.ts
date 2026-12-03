import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignIpv6AddressesRouter = t.router({
  getActionUnassignIpv6Addresses: t.procedure
    .input(
      v.object({
        Ipv6Addresses: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Ipv6Prefix: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        NetworkInterfaceId: v.string(),
        Action: v.literal('UnassignIpv6Addresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignIpv6Addresses: t.procedure
    .input(
      v.object({ Action: v.literal('UnassignIpv6Addresses'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
