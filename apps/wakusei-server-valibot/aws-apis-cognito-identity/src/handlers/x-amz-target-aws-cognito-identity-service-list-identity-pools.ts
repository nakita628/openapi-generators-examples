import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListIdentityPoolsResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceListIdentityPools = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    description:
      '<p>Lists all of the Cognito identity pools registered for your account.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListIdentityPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
