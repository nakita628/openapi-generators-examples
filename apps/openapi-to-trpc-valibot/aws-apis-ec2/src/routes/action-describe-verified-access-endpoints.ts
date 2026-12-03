import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessEndpointsRouter = t.router({
  getActionDescribeVerifiedAccessEndpoints: t.procedure
    .input(
      v.object({
        VerifiedAccessEndpointId: v.optional(
          v.array(v.intersect([VerifiedAccessEndpointIdSchema, v.any()])),
        ),
        VerifiedAccessInstanceId: v.optional(v.string()),
        VerifiedAccessGroupId: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVerifiedAccessEndpoints'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessEndpoints: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVerifiedAccessEndpoints'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
