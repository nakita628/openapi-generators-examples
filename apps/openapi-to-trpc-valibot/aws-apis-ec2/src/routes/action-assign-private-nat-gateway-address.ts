import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateNatGatewayAddressRouter = t.router({
  getActionAssignPrivateNatGatewayAddress: t.procedure
    .input(
      v.object({
        NatGatewayId: v.string(),
        PrivateIpAddress: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        PrivateIpAddressCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssignPrivateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateNatGatewayAddress: t.procedure
    .input(
      v.object({
        Action: v.literal('AssignPrivateNatGatewayAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
