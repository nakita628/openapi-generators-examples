import { os } from '@orpc/server'
import { DescribeCustomerMetadataResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeCustomerMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeCustomerMetadata',
    description:
      'Get and view a list of customer agreements, along with their signed status and whether the customer is an NNIPartner, NNIPartnerV2, or a nonPartner. ',
    successDescription: 'Success',
  })
  .output(DescribeCustomerMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
