import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupRouter = t.router({
  getActionModifyVerifiedAccessGroup: t.procedure
    .input(
      v.object({
        VerifiedAccessGroupId: v.string(),
        VerifiedAccessInstanceId: v.optional(v.string()),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVerifiedAccessGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
