import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledActionsRouter = t.router({
  getActionDescribeScheduledActions: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        ScheduledActionNames: z.array(XmlStringMaxLen255Schema).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledActions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
