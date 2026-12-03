import { os } from '@orpc/server'
import {
  GetIdentityProviderByIdentifierRequestSchema,
  GetIdentityProviderByIdentifierResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    description: 'Gets the specified IdP.',
    successDescription: 'Success',
  })
  .input(GetIdentityProviderByIdentifierRequestSchema)
  .output(GetIdentityProviderByIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
