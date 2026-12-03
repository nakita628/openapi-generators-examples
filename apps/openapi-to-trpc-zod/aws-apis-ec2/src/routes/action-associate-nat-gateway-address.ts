import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateNatGatewayAddressRouter = t.router({
  getActionAssociateNatGatewayAddress: t.procedure
    .input(
      z.object({
        NatGatewayId: z.string(),
        AllocationId: z.array(z.intersection(AllocationIdSchema, z.any())),
        PrivateIpAddress: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateNatGatewayAddress: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
