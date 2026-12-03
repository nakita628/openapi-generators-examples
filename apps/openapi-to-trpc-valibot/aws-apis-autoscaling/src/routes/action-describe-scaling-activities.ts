import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScalingActivitiesRouter = t.router({
  getActionDescribeScalingActivities: t.procedure
    .input(
      v.object({
        ActivityIds: v.optional(v.array(XmlStringSchema)),
        AutoScalingGroupName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        IncludeDeletedGroups: v.optional(v.boolean()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeScalingActivities'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingActivities: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeScalingActivities'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
