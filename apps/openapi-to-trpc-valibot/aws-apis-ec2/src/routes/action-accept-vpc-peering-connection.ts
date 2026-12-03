import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAcceptVpcPeeringConnectionRouter = t.router({
  getActionAcceptVpcPeeringConnection: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcPeeringConnectionId: v.string(),
        Action: v.literal('AcceptVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcPeeringConnection: t.procedure
    .input(
      v.object({
        Action: v.literal('AcceptVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
