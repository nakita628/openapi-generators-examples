import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNotificationConfigurationsRouter = t.router({
  getActionDescribeNotificationConfigurations: t.procedure
    .input(
      v.object({
        AutoScalingGroupNames: v.optional(v.array(XmlStringMaxLen255Schema)),
        NextToken: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('DescribeNotificationConfigurations'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNotificationConfigurations: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNotificationConfigurations'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
