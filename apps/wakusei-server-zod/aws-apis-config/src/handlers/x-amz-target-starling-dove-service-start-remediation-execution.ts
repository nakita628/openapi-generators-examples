import { os } from '@orpc/server'
import {
  StartRemediationExecutionRequestSchema,
  StartRemediationExecutionResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceStartRemediationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.StartRemediationExecution',
    description:
      '<p>Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous.</p> <p>You can specify up to 100 resource keys per request. An existing StartRemediationExecution call for the specified resource keys must complete before you can call the API again.</p>',
    successDescription: 'Success',
  })
  .input(StartRemediationExecutionRequestSchema)
  .output(StartRemediationExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
