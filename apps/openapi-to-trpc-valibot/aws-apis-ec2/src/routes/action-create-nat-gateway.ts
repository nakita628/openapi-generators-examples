import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationIdSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNatGatewayRouter = t.router({
  getActionCreateNatGateway: t.procedure
    .input(
      v.object({
        AllocationId: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        SubnetId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ConnectivityType: v.optional(v.picklist(['private', 'public'])),
        PrivateIpAddress: v.optional(v.string()),
        SecondaryAllocationId: v.optional(v.array(v.intersect([AllocationIdSchema, v.any()]))),
        SecondaryPrivateIpAddress: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SecondaryPrivateIpAddressCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
        ),
        Action: v.literal('CreateNatGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNatGateway: t.procedure
    .input(v.object({ Action: v.literal('CreateNatGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
