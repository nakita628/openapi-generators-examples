import { os } from '@orpc/server'
import { DescribeIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    description:
      '<p>Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(DescribeIdentityPoolInputSchema)
  .output(IdentityPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
