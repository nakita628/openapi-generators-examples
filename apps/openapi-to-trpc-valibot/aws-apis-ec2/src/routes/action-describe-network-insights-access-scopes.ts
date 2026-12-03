import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkInsightsAccessScopeIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsAccessScopesRouter = t.router({
  getActionDescribeNetworkInsightsAccessScopes: t.procedure
    .input(
      v.object({
        NetworkInsightsAccessScopeId: v.optional(
          v.array(v.intersect([NetworkInsightsAccessScopeIdSchema, v.any()])),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        DryRun: v.optional(v.boolean()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkInsightsAccessScopes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsAccessScopes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkInsightsAccessScopes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
