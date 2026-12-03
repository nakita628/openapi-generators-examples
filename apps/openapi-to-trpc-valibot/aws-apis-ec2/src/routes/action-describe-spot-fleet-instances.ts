import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeSpotFleetInstancesRouter = t.router({
  getActionDescribeSpotFleetInstances: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        SpotFleetRequestId: v.string(),
        Action: v.literal('DescribeSpotFleetInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetInstances: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeSpotFleetInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
