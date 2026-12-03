import { os } from '@orpc/server'
import { DescribeAccountRequestSchema, DescribeAccountResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
    description:
      "<p>Retrieves Organizations-related information about the specified account.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(DescribeAccountRequestSchema)
  .output(DescribeAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
