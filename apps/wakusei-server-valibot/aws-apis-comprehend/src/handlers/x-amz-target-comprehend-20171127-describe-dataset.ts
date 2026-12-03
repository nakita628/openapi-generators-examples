import { os } from '@orpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DescribeDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeDataset',
    description:
      'Returns information about the dataset that you specify. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetRequestSchema)
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
