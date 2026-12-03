import { os } from '@orpc/server'
import { DescribeLabelRequestSchema, DescribeLabelResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
    description: ' Returns the name of the label. ',
    successDescription: 'Success',
  })
  .input(DescribeLabelRequestSchema)
  .output(DescribeLabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
