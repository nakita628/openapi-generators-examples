import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetConsoleScreenshotRouter = t.router({
  getActionGetConsoleScreenshot: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        WakeUp: z.boolean().exactOptional(),
        Action: z.literal('GetConsoleScreenshot'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetConsoleScreenshot: t.procedure
    .input(
      z.object({ Action: z.literal('GetConsoleScreenshot'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
