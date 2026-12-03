import { os } from '@orpc/server'
import { VerifySoftwareTokenRequestSchema, VerifySoftwareTokenResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    description:
      "<p>Use this API to register a user's entered time-based one-time password (TOTP) code and mark the user's software token MFA status as \"verified\" if successful. The request takes an access token or a session string, but not both.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    successDescription: 'Success',
  })
  .input(VerifySoftwareTokenRequestSchema)
  .output(VerifySoftwareTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
