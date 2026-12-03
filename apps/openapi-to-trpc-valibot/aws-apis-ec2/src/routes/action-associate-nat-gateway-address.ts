import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateNatGatewayAddressRouter = t.router({
  getActionAssociateNatGatewayAddress: t.procedure
    .input(
      v.object({
        NatGatewayId: v.string(),
        AllocationId: v.array(v.intersect([AllocationIdSchema, v.any()])),
        PrivateIpAddress: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateNatGatewayAddress: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
