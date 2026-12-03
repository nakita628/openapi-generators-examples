import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelImageLaunchPermissionRouter = t.router({
  getActionCancelImageLaunchPermission: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CancelImageLaunchPermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImageLaunchPermission: t.procedure
    .input(
      z.object({
        Action: z.literal('CancelImageLaunchPermission'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
