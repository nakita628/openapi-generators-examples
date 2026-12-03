import { os } from '@orpc/server'
import { DeleteUserPoolClientRequestSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    description: 'Allows the developer to delete the user pool client.',
    successDescription: 'Success',
  })
  .input(DeleteUserPoolClientRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
