import { os } from '@orpc/server'
import {
  DeleteUserPoolDomainRequestSchema,
  DeleteUserPoolDomainResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    description: 'Deletes a domain for a user pool.',
    successDescription: 'Success',
  })
  .input(DeleteUserPoolDomainRequestSchema)
  .output(DeleteUserPoolDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
