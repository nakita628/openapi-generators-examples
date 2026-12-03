import { os } from '@orpc/server'
import { SendTaskFailureInputSchema, SendTaskFailureOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsSendTaskFailure = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> failed.',
    successDescription: 'Success',
  })
  .input(SendTaskFailureInputSchema)
  .output(SendTaskFailureOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
