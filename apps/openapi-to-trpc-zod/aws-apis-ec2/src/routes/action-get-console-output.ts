import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetConsoleOutputRouter = t.router({
  getActionGetConsoleOutput: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Latest: z.boolean().exactOptional(),
        Action: z.literal('GetConsoleOutput'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetConsoleOutput: t.procedure
    .input(z.object({ Action: z.literal('GetConsoleOutput'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
