import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotFleetRequestsRouter = t.router({
  getActionDescribeSpotFleetRequests: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        SpotFleetRequestId: v.optional(v.array(v.intersect([SpotFleetRequestIdSchema, v.any()]))),
        Action: v.literal('DescribeSpotFleetRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetRequests: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeSpotFleetRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
