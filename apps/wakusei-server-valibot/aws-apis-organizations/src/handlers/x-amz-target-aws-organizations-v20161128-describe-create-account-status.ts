import { os } from '@orpc/server'
import {
  DescribeCreateAccountStatusRequestSchema,
  DescribeCreateAccountStatusResponseSchema,
} from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    description:
      "<p>Retrieves the current status of an asynchronous request to create an account.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(DescribeCreateAccountStatusRequestSchema)
  .output(DescribeCreateAccountStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
