import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceRefreshesRouter = t.router({
  getActionDescribeInstanceRefreshes: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        InstanceRefreshIds: z.array(XmlStringMaxLen255Schema).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeInstanceRefreshes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceRefreshes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeInstanceRefreshes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
