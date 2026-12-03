import { os } from '@orpc/server'
import { DeleteResourceServerRequestSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    description: 'Deletes a resource server.',
    successDescription: 'Success',
  })
  .input(DeleteResourceServerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
