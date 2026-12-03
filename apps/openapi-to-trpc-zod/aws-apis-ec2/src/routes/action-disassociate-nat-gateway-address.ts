import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ElasticIpAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateNatGatewayAddressRouter = t.router({
  getActionDisassociateNatGatewayAddress: t.procedure
    .input(
      z.object({
        NatGatewayId: z.string(),
        AssociationId: z.array(z.intersection(ElasticIpAssociationIdSchema, z.any())),
        MaxDrainDurationSeconds: z.int().min(1).max(4000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateNatGatewayAddress: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
