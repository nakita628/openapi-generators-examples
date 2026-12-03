import { os } from '@orpc/server'
import { GetUserRequestSchema, GetUserResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
    description:
      "<p>Gets the user attributes and metadata for a user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    successDescription: 'Success',
  })
  .input(GetUserRequestSchema)
  .output(GetUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
