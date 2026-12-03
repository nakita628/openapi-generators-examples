import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMapRunsOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsListMapRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
    description:
      'Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call <code>DescribeMapRun</code> to obtain more information, if needed.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      executionArn: type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
        ),
      ),
    }),
  )
  .output(ListMapRunsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
