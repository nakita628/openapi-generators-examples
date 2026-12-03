import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdminListGroupsForUserResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    description:
      '<p>Lists the groups that the user belongs to.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Username: z.intersection(
        UsernameTypeSchema,
        z.any().meta({ description: 'The username for the user.' }),
      ),
      UserPoolId: z.intersection(
        UserPoolIdTypeSchema,
        z.any().meta({ description: 'The user pool ID for the user pool.' }),
      ),
    }),
  )
  .output(AdminListGroupsForUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
