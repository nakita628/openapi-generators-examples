import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelBundleTaskRouter = t.router({
  getActionCancelBundleTask: t.procedure
    .input(
      v.object({
        BundleId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CancelBundleTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelBundleTask: t.procedure
    .input(v.object({ Action: v.literal('CancelBundleTask'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
