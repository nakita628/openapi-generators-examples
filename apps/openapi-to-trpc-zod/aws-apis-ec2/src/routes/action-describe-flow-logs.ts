import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VpcFlowLogIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFlowLogsRouter = t.router({
  getActionDescribeFlowLogs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        FlowLogId: z.array(z.intersection(VpcFlowLogIdSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeFlowLogs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFlowLogs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeFlowLogs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
