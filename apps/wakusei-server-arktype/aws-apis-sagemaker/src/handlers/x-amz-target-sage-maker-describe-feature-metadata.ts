import { os } from '@orpc/server'
import {
  DescribeFeatureMetadataRequestSchema,
  DescribeFeatureMetadataResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeFeatureMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
    description: 'Shows the metadata for a feature within a feature group.',
    successDescription: 'Success',
  })
  .input(DescribeFeatureMetadataRequestSchema)
  .output(DescribeFeatureMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
