import { os } from '@orpc/server'
import { SetUserSettingsRequestSchema, SetUserSettingsResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    description:
      '<p> <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can\'t use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserMFAPreference.html">SetUserMFAPreference</a> instead.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(SetUserSettingsRequestSchema)
  .output(SetUserSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
