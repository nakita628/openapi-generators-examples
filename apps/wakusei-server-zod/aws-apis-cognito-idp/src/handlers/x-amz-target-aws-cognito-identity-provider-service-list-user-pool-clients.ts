import { os } from '@orpc/server'
import * as z from 'zod'
import { ListUserPoolClientsResponseSchema, UserPoolIdTypeSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    description:
      '<p>Lists the clients that have been created for the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      UserPoolId: z.intersection(
        UserPoolIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool ID for the user pool where you want to list user pool clients.',
          }),
      ),
    }),
  )
  .output(ListUserPoolClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
