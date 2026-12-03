import { os } from '@orpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset',
    description:
      'Provides a JSON description of the data in each time series dataset, including names, column names, and data types.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetRequestSchema)
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
