import { os } from '@orpc/server'
import * as z from 'zod'
import { ListStateMachinesOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsListStateMachines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
    description:
      '<p>Lists the existing state machines.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListStateMachinesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
