import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingInstancesRouter = t.router({
  getActionDescribeAutoScalingInstances: t.procedure
    .input(
      v.object({
        InstanceIds: v.optional(v.array(XmlStringMaxLen19Schema)),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAutoScalingInstances'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingInstances: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAutoScalingInstances'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
