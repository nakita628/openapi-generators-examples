import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateSubnetCidrBlockRouter = t.router({
  getActionDisassociateSubnetCidrBlock: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        Action: z.literal('DisassociateSubnetCidrBlock'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateSubnetCidrBlock: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateSubnetCidrBlock'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
