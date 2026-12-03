import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetImageAttributeRouter = t.router({
  getActionResetImageAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.literal('launchPermission'),
        ImageId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ResetImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetImageAttribute: t.procedure
    .input(v.object({ Action: v.literal('ResetImageAttribute'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
