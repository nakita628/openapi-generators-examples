import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppRunnerResourceArnSchema, ListOperationsResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListOperations',
    description:
      '<p>Return a list of operations that occurred on an App Runner service.</p> <p>The resulting list of <a>OperationSummary</a> objects is sorted in reverse chronological order. The first object on the list represents the last started operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceArn: type(AppRunnerResourceArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
        ),
      ),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
