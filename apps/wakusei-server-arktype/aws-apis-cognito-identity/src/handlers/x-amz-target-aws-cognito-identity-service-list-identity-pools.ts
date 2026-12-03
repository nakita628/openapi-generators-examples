import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListIdentityPoolsResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceListIdentityPools = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    description:
      '<p>Lists all of the Cognito identity pools registered for your account.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListIdentityPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
