import { os } from '@orpc/server'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreDescribeUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DescribeUser',
    description:
      'Retrieves the user metadata and attributes from the <code>UserId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(DescribeUserRequestSchema)
  .output(DescribeUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
