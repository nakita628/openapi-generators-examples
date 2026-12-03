import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ElasticIpAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateNatGatewayAddressRouter = t.router({
  getActionDisassociateNatGatewayAddress: t.procedure
    .input(
      v.object({
        NatGatewayId: v.string(),
        AssociationId: v.array(v.intersect([ElasticIpAssociationIdSchema, v.any()])),
        MaxDrainDurationSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4000)),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisassociateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateNatGatewayAddress: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
