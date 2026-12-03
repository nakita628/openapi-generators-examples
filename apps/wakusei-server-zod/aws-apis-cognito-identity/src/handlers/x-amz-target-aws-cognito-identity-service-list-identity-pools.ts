import { os } from '@orpc/server'
import * as z from 'zod'
import { ListIdentityPoolsResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceListIdentityPools = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    description:
      '<p>Lists all of the Cognito identity pools registered for your account.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListIdentityPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
