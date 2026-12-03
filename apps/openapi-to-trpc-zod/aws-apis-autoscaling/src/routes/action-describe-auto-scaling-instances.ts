import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingInstancesRouter = t.router({
  getActionDescribeAutoScalingInstances: t.procedure
    .input(
      z.object({
        InstanceIds: z.array(XmlStringMaxLen19Schema).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAutoScalingInstances'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingInstances: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAutoScalingInstances'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
