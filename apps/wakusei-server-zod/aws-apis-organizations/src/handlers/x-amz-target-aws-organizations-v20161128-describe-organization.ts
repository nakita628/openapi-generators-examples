import { os } from '@orpc/server'
import { DescribeOrganizationResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
    description:
      "<p>Retrieves information about the organization that the user's account belongs to.</p> <p>This operation can be called from any account in the organization.</p> <note> <p>Even if a policy type is shown as available in the organization, you can disable it separately at the root level with <a>DisablePolicyType</a>. Use <a>ListRoots</a> to see the status of policy types for a specified root.</p> </note>",
    successDescription: 'Success',
  })
  .output(DescribeOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
