import { os } from '@orpc/server'
import * as v from 'valibot'
import { BatchLoadStatusSchema, ListBatchLoadTasksResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListBatchLoadTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
    description:
      'Provides a list of batch load tasks, along with the name, status, when the task is resumable until, and other details. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-batch-load-tasks.html">code sample</a> for details.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TaskStatus: v.optional(
        v.intersect([
          BatchLoadStatusSchema,
          v.pipe(v.any(), v.description('Status of the batch load task.')),
        ]),
      ),
    }),
  )
  .output(ListBatchLoadTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
