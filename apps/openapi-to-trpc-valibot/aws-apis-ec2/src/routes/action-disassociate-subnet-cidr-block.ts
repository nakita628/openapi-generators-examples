import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateSubnetCidrBlockRouter = t.router({
  getActionDisassociateSubnetCidrBlock: t.procedure
    .input(
      v.object({
        AssociationId: v.string(),
        Action: v.literal('DisassociateSubnetCidrBlock'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateSubnetCidrBlock: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateSubnetCidrBlock'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
