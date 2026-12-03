import { os } from '@orpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeDataset',
    description:
      'Describes the given dataset. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetRequestSchema)
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
