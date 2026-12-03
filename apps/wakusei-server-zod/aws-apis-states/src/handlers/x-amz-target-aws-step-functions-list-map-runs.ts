import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      executionArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the execution for which the Map Runs must be listed.',
          }),
      ),
    }),
  )
  .output(ListMapRunsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
