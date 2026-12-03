import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessTrustProviderIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessTrustProvidersRouter = t.router({
  getActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      v.object({
        VerifiedAccessTrustProviderId: v.optional(
          v.array(v.intersect([VerifiedAccessTrustProviderIdSchema, v.any()])),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(200))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVerifiedAccessTrustProviders'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVerifiedAccessTrustProviders'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
