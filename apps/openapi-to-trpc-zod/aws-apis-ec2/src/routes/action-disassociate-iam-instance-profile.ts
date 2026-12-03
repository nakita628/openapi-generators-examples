import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateIamInstanceProfileRouter = t.router({
  getActionDisassociateIamInstanceProfile: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        Action: z.literal('DisassociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateIamInstanceProfile: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
