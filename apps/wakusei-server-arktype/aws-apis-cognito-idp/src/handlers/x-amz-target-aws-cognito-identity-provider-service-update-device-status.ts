import { os } from '@orpc/server'
import { UpdateDeviceStatusRequestSchema, UpdateDeviceStatusResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    description:
      "<p>Updates the device status.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateDeviceStatusRequestSchema)
  .output(UpdateDeviceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
