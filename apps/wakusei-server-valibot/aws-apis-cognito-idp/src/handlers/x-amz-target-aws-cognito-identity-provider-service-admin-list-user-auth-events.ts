import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdminListUserAuthEventsResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    description:
      '<p>A history of user activity and any risks detected as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID.')),
      ]),
      Username: v.intersect([
        UsernameTypeSchema,
        v.pipe(v.any(), v.description('The user pool username or an alias.')),
      ]),
    }),
  )
  .output(AdminListUserAuthEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
