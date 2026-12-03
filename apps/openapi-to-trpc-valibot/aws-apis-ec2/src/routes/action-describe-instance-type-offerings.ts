import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceTypeOfferingsRouter = t.router({
  getActionDescribeInstanceTypeOfferings: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        LocationType: v.optional(
          v.picklist(['region', 'availability-zone', 'availability-zone-id']),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceTypeOfferings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceTypeOfferings: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceTypeOfferings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
