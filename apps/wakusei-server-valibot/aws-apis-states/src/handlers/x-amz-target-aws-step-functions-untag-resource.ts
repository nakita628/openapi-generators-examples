import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.UntagResource',
    description: 'Remove a tag from a Step Functions resource',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
