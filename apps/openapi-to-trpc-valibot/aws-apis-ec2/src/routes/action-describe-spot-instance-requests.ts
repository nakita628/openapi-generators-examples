import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, SpotInstanceRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotInstanceRequestsRouter = t.router({
  getActionDescribeSpotInstanceRequests: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        SpotInstanceRequestId: v.optional(
          v.array(v.intersect([SpotInstanceRequestIdSchema, v.any()])),
        ),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('DescribeSpotInstanceRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotInstanceRequests: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeSpotInstanceRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
