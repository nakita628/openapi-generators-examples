import { os } from '@orpc/server'
import { VerifyUserAttributeRequestSchema, VerifyUserAttributeResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    description:
      '<p>Verifies the specified user attributes in the user pool.</p> <p> If your user pool requires verification before Amazon Cognito updates the attribute value, VerifyUserAttribute updates the affected attribute to its pending value. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserAttributeUpdateSettingsType.html"> UserAttributeUpdateSettingsType</a>. </p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(VerifyUserAttributeRequestSchema)
  .output(VerifyUserAttributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
