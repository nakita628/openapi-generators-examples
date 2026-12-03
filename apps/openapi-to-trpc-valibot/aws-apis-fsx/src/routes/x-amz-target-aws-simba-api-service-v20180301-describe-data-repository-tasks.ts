import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataRepositoryTaskFiltersSchema,
  DescribeDataRepositoryTasksResponseSchema,
  TaskIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasks: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TaskIds: v.intersect([
            TaskIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
              ),
            ),
          ]),
          Filters: v.intersect([
            DataRepositoryTaskFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeDataRepositoryTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
