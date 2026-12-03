import { os } from '@orpc/server'
import { UpdateFeatureGroupRequestSchema, UpdateFeatureGroupResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateFeatureGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
    description: 'Updates the feature group.',
    successDescription: 'Success',
  })
  .input(UpdateFeatureGroupRequestSchema)
  .output(UpdateFeatureGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
