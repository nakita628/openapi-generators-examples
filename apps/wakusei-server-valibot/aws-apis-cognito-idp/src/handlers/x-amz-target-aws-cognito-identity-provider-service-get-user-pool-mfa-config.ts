import { os } from '@orpc/server'
import {
  GetUserPoolMfaConfigRequestSchema,
  GetUserPoolMfaConfigResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    description: 'Gets the user pool multi-factor authentication (MFA) configuration.',
    successDescription: 'Success',
  })
  .input(GetUserPoolMfaConfigRequestSchema)
  .output(GetUserPoolMfaConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
