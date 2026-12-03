import { os } from '@orpc/server'
import { StopExecutionInputSchema, StopExecutionOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsStopExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.StopExecution',
    description:
      '<p>Stops an execution.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    successDescription: 'Success',
  })
  .input(StopExecutionInputSchema)
  .output(StopExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
