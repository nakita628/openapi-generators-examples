import { os } from '@orpc/server'
import { DeleteIdentityPoolInputSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
    description:
      '<p>Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(DeleteIdentityPoolInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
