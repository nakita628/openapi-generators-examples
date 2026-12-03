import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScalingActivitiesRouter = t.router({
  getActionDescribeScalingActivities: t.procedure
    .input(
      z.object({
        ActivityIds: z.array(XmlStringSchema).exactOptional(),
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        IncludeDeletedGroups: z.boolean().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeScalingActivities'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingActivities: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeScalingActivities'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
