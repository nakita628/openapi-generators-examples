import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      executionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
          ),
        ),
      ]),
    }),
  )
  .output(ListMapRunsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
