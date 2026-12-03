import { os } from '@orpc/server'
import { IdentityPoolSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
    description:
      '<p>Updates an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(IdentityPoolSchema)
  .output(IdentityPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
