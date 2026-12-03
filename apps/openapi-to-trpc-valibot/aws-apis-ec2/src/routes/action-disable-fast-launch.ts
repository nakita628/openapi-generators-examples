import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableFastLaunchRouter = t.router({
  getActionDisableFastLaunch: t.procedure
    .input(
      v.object({
        ImageId: v.string(),
        Force: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisableFastLaunch'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastLaunch: t.procedure
    .input(v.object({ Action: v.literal('DisableFastLaunch'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
