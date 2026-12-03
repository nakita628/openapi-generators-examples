import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetGroupsRouter = t.router({
  getActionDescribeTargetGroups: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.optional(v.string()),
        TargetGroupArns: v.optional(v.array(TargetGroupArnSchema)),
        Names: v.optional(v.array(TargetGroupNameSchema)),
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        Action: v.literal('DescribeTargetGroups'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroups: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeTargetGroups'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
