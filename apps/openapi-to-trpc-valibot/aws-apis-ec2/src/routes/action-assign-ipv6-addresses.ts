import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignIpv6AddressesRouter = t.router({
  getActionAssignIpv6Addresses: t.procedure
    .input(
      v.object({
        Ipv6AddressCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6Addresses: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Ipv6PrefixCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6Prefix: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        NetworkInterfaceId: v.string(),
        Action: v.literal('AssignIpv6Addresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignIpv6Addresses: t.procedure
    .input(v.object({ Action: v.literal('AssignIpv6Addresses'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
