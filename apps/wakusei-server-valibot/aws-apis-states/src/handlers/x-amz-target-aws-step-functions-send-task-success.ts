import { os } from '@orpc/server'
import { SendTaskSuccessInputSchema, SendTaskSuccessOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsSendTaskSuccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
    successDescription: 'Success',
  })
  .input(SendTaskSuccessInputSchema)
  .output(SendTaskSuccessOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
