import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DimensionFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListMetricsRouter = t.router({
  getActionListMetrics: t.procedure
    .input(
      v.object({
        Namespace: v.optional(
          v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        Dimensions: v.optional(v.pipe(v.array(DimensionFilterSchema), v.maxLength(10))),
        NextToken: v.optional(v.string()),
        RecentlyActive: v.optional(v.literal('PT3H')),
        IncludeLinkedAccounts: v.optional(v.boolean()),
        OwningAccount: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        Action: v.literal('ListMetrics'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMetrics: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListMetrics'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
