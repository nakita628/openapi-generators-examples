import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelImageLaunchPermissionRouter = t.router({
  getActionCancelImageLaunchPermission: t.procedure
    .input(
      v.object({
        ImageId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CancelImageLaunchPermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImageLaunchPermission: t.procedure
    .input(
      v.object({
        Action: v.literal('CancelImageLaunchPermission'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
