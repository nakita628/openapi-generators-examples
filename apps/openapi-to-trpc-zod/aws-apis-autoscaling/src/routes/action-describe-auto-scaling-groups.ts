import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingGroupsRouter = t.router({
  getActionDescribeAutoScalingGroups: t.procedure
    .input(
      z.object({
        AutoScalingGroupNames: z.array(XmlStringMaxLen255Schema).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Filters: z.array(FilterSchema).exactOptional(),
        Action: z.literal('DescribeAutoScalingGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingGroups: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAutoScalingGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
