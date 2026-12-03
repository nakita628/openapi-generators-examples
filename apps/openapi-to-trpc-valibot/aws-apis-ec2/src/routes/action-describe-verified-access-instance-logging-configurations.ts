import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRouter = t.router({
  getActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      v.object({
        VerifiedAccessInstanceId: v.optional(
          v.array(v.intersect([VerifiedAccessInstanceIdSchema, v.any()])),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
