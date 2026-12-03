import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataRepositoryTaskFiltersSchema,
  DescribeDataRepositoryTasksResponseSchema,
  TaskIdsSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks',
    description:
      "<p>Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more <code>TaskIds</code> values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling.</p> <p>When retrieving all tasks, you can paginate the response by using the optional <code>MaxResults</code> parameter to limit the number of tasks returned in a response. If more tasks remain, a <code>NextToken</code> value is returned in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TaskIds: v.optional(
        v.intersect([
          TaskIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
            ),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          DataRepositoryTaskFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeDataRepositoryTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
