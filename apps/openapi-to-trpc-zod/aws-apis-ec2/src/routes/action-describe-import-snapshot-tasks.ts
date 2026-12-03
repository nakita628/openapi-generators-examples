import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ImportSnapshotTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportSnapshotTasksRouter = t.router({
  getActionDescribeImportSnapshotTasks: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ImportTaskId: z.array(z.intersection(ImportSnapshotTaskIdSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImportSnapshotTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportSnapshotTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImportSnapshotTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
