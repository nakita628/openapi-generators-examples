import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsPathRouter = t.router({
  getActionDeleteNetworkInsightsPath: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NetworkInsightsPathId: v.string(),
        Action: v.literal('DeleteNetworkInsightsPath'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsPath: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteNetworkInsightsPath'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
