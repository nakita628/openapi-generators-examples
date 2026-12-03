import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignPrivateIpAddressesRouter = t.router({
  getActionUnassignPrivateIpAddresses: t.procedure
    .input(
      v.object({
        NetworkInterfaceId: v.string(),
        PrivateIpAddress: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Ipv4Prefix: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('UnassignPrivateIpAddresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignPrivateIpAddresses: t.procedure
    .input(
      v.object({
        Action: v.literal('UnassignPrivateIpAddresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
