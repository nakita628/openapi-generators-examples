import { os } from '@orpc/server'
import { DescribeResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
    description:
      "<p>Retrieves information about a resource policy.</p> <p>You can only call this operation from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .output(DescribeResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
