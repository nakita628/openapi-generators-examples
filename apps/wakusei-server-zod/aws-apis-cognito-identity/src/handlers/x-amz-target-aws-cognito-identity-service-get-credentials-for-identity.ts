import { os } from '@orpc/server'
import {
  GetCredentialsForIdentityInputSchema,
  GetCredentialsForIdentityResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    description:
      '<p>Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to AWS Security Token Service with the appropriate role for the token.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(GetCredentialsForIdentityInputSchema)
  .output(GetCredentialsForIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
