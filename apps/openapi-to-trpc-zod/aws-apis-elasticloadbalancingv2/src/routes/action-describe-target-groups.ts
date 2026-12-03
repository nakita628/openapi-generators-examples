import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetGroupsRouter = t.router({
  getActionDescribeTargetGroups: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string().exactOptional(),
        TargetGroupArns: z.array(TargetGroupArnSchema).exactOptional(),
        Names: z.array(TargetGroupNameSchema).exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        Action: z.literal('DescribeTargetGroups'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroups: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeTargetGroups'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
