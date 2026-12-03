import { os } from '@orpc/server'
import { UpdateFeatureMetadataRequestSchema } from '../components'

export const postXAmzTargetSageMakerUpdateFeatureMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
    description: 'Updates the description and parameters of the feature group.',
    successDescription: 'Success',
  })
  .input(UpdateFeatureMetadataRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
