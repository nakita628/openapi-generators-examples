import { os } from '@orpc/server'
import {
  ListStateMachineVersionsInputSchema,
  ListStateMachineVersionsOutputSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsListStateMachineVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
    description:
      '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">versions</a> for the specified state machine Amazon Resource Name (ARN).</p> <p>The results are sorted in descending order of the version creation time.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>DeleteStateMachineVersion</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(ListStateMachineVersionsInputSchema)
  .output(ListStateMachineVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
