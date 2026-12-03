import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TaskStatus: z
        .intersection(
          BatchLoadStatusSchema,
          z.any().meta({ description: 'Status of the batch load task.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBatchLoadTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
