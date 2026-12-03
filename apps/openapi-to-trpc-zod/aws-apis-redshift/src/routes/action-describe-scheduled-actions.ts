import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScheduledActionFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledActionsRouter = t.router({
  getActionDescribeScheduledActions: t.procedure
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647).exactOptional(),
        TargetActionType: z
          .enum(['ResizeCluster', 'PauseCluster', 'ResumeCluster'])
          .exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Active: z.boolean().exactOptional(),
        Filters: z.array(z.intersection(ScheduledActionFilterSchema, z.any())).exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledActions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
