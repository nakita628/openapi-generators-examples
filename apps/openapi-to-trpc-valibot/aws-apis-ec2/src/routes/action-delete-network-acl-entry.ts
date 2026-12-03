import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkAclEntryRouter = t.router({
  getActionDeleteNetworkAclEntry: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Egress: v.boolean(),
        NetworkAclId: v.string(),
        RuleNumber: v.pipe(v.number(), v.integer()),
        Action: v.literal('DeleteNetworkAclEntry'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAclEntry: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteNetworkAclEntry'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
