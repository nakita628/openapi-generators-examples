import { os } from '@orpc/server'
import {
  DescribeFeatureGroupRequestSchema,
  DescribeFeatureGroupResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeFeatureGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
    description:
      'Use this operation to describe a <code>FeatureGroup</code>. The response includes information on the creation time, <code>FeatureGroup</code> name, the unique identifier for each <code>FeatureGroup</code>, and more.',
    successDescription: 'Success',
  })
  .input(DescribeFeatureGroupRequestSchema)
  .output(DescribeFeatureGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
