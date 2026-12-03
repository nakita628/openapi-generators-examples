import { os } from '@orpc/server'
import {
  SetRiskConfigurationRequestSchema,
  SetRiskConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    description:
      '<p>Configures actions on detected risks. To delete the risk configuration for <code>UserPoolId</code> or <code>ClientId</code>, pass null values for all four configuration types.</p> <p>To activate Amazon Cognito advanced security features, update the user pool to include the <code>UserPoolAddOns</code> key<code>AdvancedSecurityMode</code>.</p>',
    successDescription: 'Success',
  })
  .input(SetRiskConfigurationRequestSchema)
  .output(SetRiskConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
