import { os } from '@orpc/server'
import { DeleteUserPoolRequestSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    description: 'Deletes the specified Amazon Cognito user pool.',
    successDescription: 'Success',
  })
  .input(DeleteUserPoolRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
