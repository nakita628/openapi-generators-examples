import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateVpcCidrBlockRouter = t.router({
  getActionDisassociateVpcCidrBlock: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        Action: z.literal('DisassociateVpcCidrBlock'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateVpcCidrBlock: t.procedure
    .input(
      z.object({ Action: z.literal('DisassociateVpcCidrBlock'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
