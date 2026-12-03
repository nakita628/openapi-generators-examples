import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableFastLaunchRouter = t.router({
  getActionDisableFastLaunch: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        Force: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableFastLaunch'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastLaunch: t.procedure
    .input(z.object({ Action: z.literal('DisableFastLaunch'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
