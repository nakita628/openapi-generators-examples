import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsPathsRouter = t.router({
  getActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      v.object({
        NetworkInsightsPathId: v.optional(
          v.array(v.intersect([NetworkInsightsPathIdSchema, v.any()])),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        DryRun: v.optional(v.boolean()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkInsightsPaths'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkInsightsPaths'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
