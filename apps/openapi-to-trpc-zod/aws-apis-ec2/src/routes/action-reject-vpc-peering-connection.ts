import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRejectVpcPeeringConnectionRouter = t.router({
  getActionRejectVpcPeeringConnection: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcPeeringConnectionId: z.string(),
        Action: z.literal('RejectVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectVpcPeeringConnection: t.procedure
    .input(
      z.object({
        Action: z.literal('RejectVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
