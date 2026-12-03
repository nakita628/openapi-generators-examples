import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateAddressRouter = t.router({
  getActionAssociateAddress: t.procedure
    .input(
      v.object({
        AllocationId: v.optional(v.string()),
        InstanceId: v.optional(v.string()),
        PublicIp: v.optional(v.string()),
        AllowReassociation: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        NetworkInterfaceId: v.optional(v.string()),
        PrivateIpAddress: v.optional(v.string()),
        Action: v.literal('AssociateAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateAddress: t.procedure
    .input(v.object({ Action: v.literal('AssociateAddress'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
