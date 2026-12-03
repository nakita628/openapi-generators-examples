import { os } from '@orpc/server'
import { DescribeHealthServiceStatusForOrganizationResponseSchema } from '../components'

export const postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    description:
      "This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must sign in as an IAM user, assume an IAM role, or sign in as the root user (not recommended) in the organization's management account.",
    successDescription: 'Success',
  })
  .output(DescribeHealthServiceStatusForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
