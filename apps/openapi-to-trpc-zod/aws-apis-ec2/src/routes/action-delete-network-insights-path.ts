import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsPathRouter = t.router({
  getActionDeleteNetworkInsightsPath: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkInsightsPathId: z.string(),
        Action: z.literal('DeleteNetworkInsightsPath'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsPath: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNetworkInsightsPath'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
