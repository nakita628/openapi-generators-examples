import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateNatGatewayAddressRouter = t.router({
  getActionAssignPrivateNatGatewayAddress: t.procedure
    .input(
      z.object({
        NatGatewayId: z.string(),
        PrivateIpAddress: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        PrivateIpAddressCount: z.int().min(1).max(7).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssignPrivateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateNatGatewayAddress: t.procedure
    .input(
      z.object({
        Action: z.literal('AssignPrivateNatGatewayAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
