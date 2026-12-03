import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataRepositoryTaskFiltersSchema,
  DescribeDataRepositoryTasksResponseSchema,
  TaskIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TaskIds: z
          .intersection(
            TaskIdsSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            DataRepositoryTaskFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDataRepositoryTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
