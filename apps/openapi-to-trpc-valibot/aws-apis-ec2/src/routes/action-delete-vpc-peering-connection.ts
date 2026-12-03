import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVpcPeeringConnectionRouter = t.router({
  getActionDeleteVpcPeeringConnection: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcPeeringConnectionId: v.string(),
        Action: v.literal('DeleteVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcPeeringConnection: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
