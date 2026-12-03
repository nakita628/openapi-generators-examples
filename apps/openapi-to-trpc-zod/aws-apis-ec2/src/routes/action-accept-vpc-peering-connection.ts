import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAcceptVpcPeeringConnectionRouter = t.router({
  getActionAcceptVpcPeeringConnection: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcPeeringConnectionId: z.string(),
        Action: z.literal('AcceptVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcPeeringConnection: t.procedure
    .input(
      z.object({
        Action: z.literal('AcceptVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
