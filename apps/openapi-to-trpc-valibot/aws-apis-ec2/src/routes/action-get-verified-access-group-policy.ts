import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetVerifiedAccessGroupPolicyRouter = t.router({
  getActionGetVerifiedAccessGroupPolicy: t.procedure
    .input(
      v.object({
        VerifiedAccessGroupId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetVerifiedAccessGroupPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVerifiedAccessGroupPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('GetVerifiedAccessGroupPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
