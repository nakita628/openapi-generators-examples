import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ImportImageTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportImageTasksRouter = t.router({
  getActionDescribeImportImageTasks: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ImportTaskId: z.array(z.intersection(ImportImageTaskIdSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImportImageTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportImageTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImportImageTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
