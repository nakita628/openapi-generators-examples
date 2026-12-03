import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetConsoleScreenshotRouter = t.router({
  getActionGetConsoleScreenshot: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        WakeUp: v.optional(v.boolean()),
        Action: v.literal('GetConsoleScreenshot'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetConsoleScreenshot: t.procedure
    .input(
      v.object({ Action: v.literal('GetConsoleScreenshot'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
