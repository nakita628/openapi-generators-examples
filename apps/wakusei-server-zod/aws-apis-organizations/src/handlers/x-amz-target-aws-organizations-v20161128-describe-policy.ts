import { os } from '@orpc/server'
import { DescribePolicyRequestSchema, DescribePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
    description:
      "<p>Retrieves information about a policy.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(DescribePolicyRequestSchema)
  .output(DescribePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
