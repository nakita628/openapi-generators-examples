import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSecurityGroupRouter = t.router({
  getActionDeleteSecurityGroup: t.procedure
    .input(
      v.object({
        GroupId: v.optional(v.string()),
        GroupName: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteSecurityGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSecurityGroup: t.procedure
    .input(v.object({ Action: v.literal('DeleteSecurityGroup'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
