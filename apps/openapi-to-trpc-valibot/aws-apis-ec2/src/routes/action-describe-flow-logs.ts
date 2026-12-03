import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VpcFlowLogIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFlowLogsRouter = t.router({
  getActionDescribeFlowLogs: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        FlowLogId: v.optional(v.array(v.intersect([VpcFlowLogIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeFlowLogs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFlowLogs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeFlowLogs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
