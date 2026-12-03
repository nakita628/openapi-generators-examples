import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
    description:
      'Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
