import { os } from '@orpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDescribeDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DescribeDataset',
    description:
      '<p> Describes an Amazon Rekognition Custom Labels dataset. You can get information such as the current status of a dataset and statistics about the images and labels in a dataset. </p> <p>This operation requires permissions to perform the <code>rekognition:DescribeDataset</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DescribeDatasetRequestSchema)
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
