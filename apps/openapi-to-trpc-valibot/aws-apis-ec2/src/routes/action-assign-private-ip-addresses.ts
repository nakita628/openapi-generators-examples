import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateIpAddressesRouter = t.router({
  getActionAssignPrivateIpAddresses: t.procedure
    .input(
      v.object({
        AllowReassignment: v.optional(v.boolean()),
        NetworkInterfaceId: v.string(),
        PrivateIpAddress: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SecondaryPrivateIpAddressCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv4Prefix: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Ipv4PrefixCount: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('AssignPrivateIpAddresses'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateIpAddresses: t.procedure
    .input(
      v.object({ Action: v.literal('AssignPrivateIpAddresses'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
