import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBSecurityGroupRouter = t.router({
  getActionDeleteDBSecurityGroup: t.procedure
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        Action: z.literal('DeleteDBSecurityGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSecurityGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteDBSecurityGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
