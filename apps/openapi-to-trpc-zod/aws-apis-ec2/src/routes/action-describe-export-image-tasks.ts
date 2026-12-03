import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExportImageTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportImageTasksRouter = t.router({
  getActionDescribeExportImageTasks: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ExportImageTaskId: z
          .array(z.intersection(ExportImageTaskIdSchema, z.any()))
          .exactOptional(),
        MaxResults: z.int().min(1).max(500).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeExportImageTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportImageTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeExportImageTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
