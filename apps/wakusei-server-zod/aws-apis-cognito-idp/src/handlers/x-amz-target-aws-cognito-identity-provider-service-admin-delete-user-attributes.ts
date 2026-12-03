import { os } from '@orpc/server'
import {
  AdminDeleteUserAttributesRequestSchema,
  AdminDeleteUserAttributesResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    description:
      '<p>Deletes the user attributes in a user pool as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(AdminDeleteUserAttributesRequestSchema)
  .output(AdminDeleteUserAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
