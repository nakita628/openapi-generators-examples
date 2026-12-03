import { os } from '@orpc/server'
import { UpdateModelCardRequestSchema, UpdateModelCardResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateModelCard = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateModelCard',
    description:
      '<p>Update an Amazon SageMaker Model Card.</p> <important> <p>You cannot update both model card content and model card status in a single call.</p> </important>',
    successDescription: 'Success',
  })
  .input(UpdateModelCardRequestSchema)
  .output(UpdateModelCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
