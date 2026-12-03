import { os } from '@orpc/server'
import {
  DescribeDatasetGroupRequestSchema,
  DescribeDatasetGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeDatasetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
    description:
      'Describes the given dataset group. For more information on dataset groups, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetGroupRequestSchema)
  .output(DescribeDatasetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
