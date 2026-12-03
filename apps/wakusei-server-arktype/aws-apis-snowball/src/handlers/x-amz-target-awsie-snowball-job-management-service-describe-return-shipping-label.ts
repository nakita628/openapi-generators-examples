import { os } from '@orpc/server'
import {
  DescribeReturnShippingLabelRequestSchema,
  DescribeReturnShippingLabelResultSchema,
} from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    description:
      'Information on the shipping label of a Snow device that is being returned to Amazon Web Services.',
    successDescription: 'Success',
  })
  .input(DescribeReturnShippingLabelRequestSchema)
  .output(DescribeReturnShippingLabelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
