import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBSecurityGroupRouter = t.router({
  getActionDeleteDBSecurityGroup: t.procedure
    .input(
      v.object({
        DBSecurityGroupName: v.string(),
        Action: v.literal('DeleteDBSecurityGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSecurityGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteDBSecurityGroup'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
