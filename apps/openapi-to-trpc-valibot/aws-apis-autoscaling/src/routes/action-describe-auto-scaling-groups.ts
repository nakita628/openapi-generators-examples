import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingGroupsRouter = t.router({
  getActionDescribeAutoScalingGroups: t.procedure
    .input(
      v.object({
        AutoScalingGroupNames: v.optional(v.array(XmlStringMaxLen255Schema)),
        NextToken: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Filters: v.optional(v.array(FilterSchema)),
        Action: v.literal('DescribeAutoScalingGroups'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingGroups: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAutoScalingGroups'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
