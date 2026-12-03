import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNotificationConfigurationsRouter = t.router({
  getActionDescribeNotificationConfigurations: t.procedure
    .input(
      z.object({
        AutoScalingGroupNames: z.array(XmlStringMaxLen255Schema).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeNotificationConfigurations'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNotificationConfigurations: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNotificationConfigurations'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
