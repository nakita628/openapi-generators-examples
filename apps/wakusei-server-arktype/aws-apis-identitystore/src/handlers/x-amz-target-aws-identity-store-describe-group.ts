import { os } from '@orpc/server'
import { DescribeGroupRequestSchema, DescribeGroupResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreDescribeGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
    description:
      'Retrieves the group metadata and attributes from <code>GroupId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(DescribeGroupRequestSchema)
  .output(DescribeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
