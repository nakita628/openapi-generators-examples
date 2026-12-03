import { os } from '@orpc/server'
import {
  DeleteStateMachineVersionInputSchema,
  DeleteStateMachineVersionOutputSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsDeleteStateMachineVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
    description:
      '<p>Deletes a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>. After you delete a version, you can\'t call <a>StartExecution</a> using that version\'s ARN or use the version with a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <note> <p>Deleting a state machine version won\'t terminate its in-progress executions.</p> </note> <note> <p>You can\'t delete a state machine version currently referenced by one or more aliases. Before you delete a version, you must either delete the aliases or update them to point to another state machine version.</p> </note> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>PublishStateMachineVersion</a> </p> </li> <li> <p> <a>ListStateMachineVersions</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DeleteStateMachineVersionInputSchema)
  .output(DeleteStateMachineVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
