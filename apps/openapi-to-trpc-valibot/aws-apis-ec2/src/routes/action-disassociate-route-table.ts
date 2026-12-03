import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateRouteTableRouter = t.router({
  getActionDisassociateRouteTable: t.procedure
    .input(
      v.object({
        AssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisassociateRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateRouteTable: t.procedure
    .input(
      v.object({ Action: v.literal('DisassociateRouteTable'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
