import { os } from '@orpc/server'
import {
  DescribeStateMachineAliasInputSchema,
  DescribeStateMachineAliasOutputSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
    description:
      '<p>Returns details about a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> <li> <p> <a>DeleteStateMachineAlias</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeStateMachineAliasInputSchema)
  .output(DescribeStateMachineAliasOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
