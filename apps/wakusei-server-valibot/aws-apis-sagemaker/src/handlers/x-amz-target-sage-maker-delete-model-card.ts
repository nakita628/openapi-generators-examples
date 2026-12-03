import { os } from '@orpc/server'
import { DeleteModelCardRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelCard = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelCard',
    description: 'Deletes an Amazon SageMaker Model Card.',
    successDescription: 'Success',
  })
  .input(DeleteModelCardRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
