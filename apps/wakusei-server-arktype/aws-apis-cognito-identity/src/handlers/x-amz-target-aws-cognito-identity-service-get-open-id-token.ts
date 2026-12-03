import { os } from '@orpc/server'
import { GetOpenIdTokenInputSchema, GetOpenIdTokenResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceGetOpenIdToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
    description:
      '<p>Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by <a>GetId</a>. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link.</p> <p>The OpenID token is valid for 10 minutes.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(GetOpenIdTokenInputSchema)
  .output(GetOpenIdTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
