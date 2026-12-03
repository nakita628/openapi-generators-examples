import { os } from '@orpc/server'
import {
  DescribeOrganizationalUnitRequestSchema,
  DescribeOrganizationalUnitResponseSchema,
} from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    description:
      "<p>Retrieves information about an organizational unit (OU).</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(DescribeOrganizationalUnitRequestSchema)
  .output(DescribeOrganizationalUnitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
