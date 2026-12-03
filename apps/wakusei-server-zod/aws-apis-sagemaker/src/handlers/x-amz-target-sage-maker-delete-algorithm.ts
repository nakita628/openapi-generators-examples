import { os } from '@orpc/server'
import { DeleteAlgorithmInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteAlgorithm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
    description: 'Removes the specified algorithm from your account.',
    successDescription: 'Success',
  })
  .input(DeleteAlgorithmInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
