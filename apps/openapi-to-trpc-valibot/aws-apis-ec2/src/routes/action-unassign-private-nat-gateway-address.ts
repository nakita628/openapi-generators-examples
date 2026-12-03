import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignPrivateNatGatewayAddressRouter = t.router({
  getActionUnassignPrivateNatGatewayAddress: t.procedure
    .input(
      v.object({
        NatGatewayId: v.string(),
        PrivateIpAddress: v.array(v.intersect([StringSchema, v.any()])),
        MaxDrainDurationSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4000)),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('UnassignPrivateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignPrivateNatGatewayAddress: t.procedure
    .input(
      v.object({
        Action: v.literal('UnassignPrivateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
