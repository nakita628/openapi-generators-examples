import { os } from '@orpc/server'
import { DeleteIdentityProviderRequestSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    description: 'Deletes an IdP for a user pool.',
    successDescription: 'Success',
  })
  .input(DeleteIdentityProviderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
