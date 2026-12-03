import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceRouter = t.router({
  getActionModifyVerifiedAccessInstance: t.procedure
    .input(
      v.object({
        VerifiedAccessInstanceId: v.string(),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ModifyVerifiedAccessInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstance: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
