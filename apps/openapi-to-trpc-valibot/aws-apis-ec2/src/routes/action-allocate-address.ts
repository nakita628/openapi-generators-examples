import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateAddressRouter = t.router({
  getActionAllocateAddress: t.procedure
    .input(
      v.object({
        Domain: v.optional(v.picklist(['vpc', 'standard'])),
        Address: v.optional(v.string()),
        PublicIpv4Pool: v.optional(v.string()),
        NetworkBorderGroup: v.optional(v.string()),
        CustomerOwnedIpv4Pool: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('AllocateAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateAddress: t.procedure
    .input(v.object({ Action: v.literal('AllocateAddress'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
