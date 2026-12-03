import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTaskExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTaskExecutions',
    description: 'Returns a list of executed tasks.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'TaskArn?': type(TaskArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
        ),
      ),
    }),
  )
  .output(ListTaskExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
