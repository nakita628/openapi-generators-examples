import { os } from '@orpc/server'
import {
  ListStateMachineAliasesInputSchema,
  ListStateMachineAliasesOutputSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsListStateMachineAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
    description:
      '<p>Lists <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">aliases</a> for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. </p> <p>To list aliases that reference a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, you can specify the version ARN in the <code>stateMachineArn</code> parameter.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(ListStateMachineAliasesInputSchema)
  .output(ListStateMachineAliasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
