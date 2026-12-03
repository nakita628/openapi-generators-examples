import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateVpcCidrBlockRouter = t.router({
  getActionDisassociateVpcCidrBlock: t.procedure
    .input(
      v.object({
        AssociationId: v.string(),
        Action: v.literal('DisassociateVpcCidrBlock'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateVpcCidrBlock: t.procedure
    .input(
      v.object({ Action: v.literal('DisassociateVpcCidrBlock'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
