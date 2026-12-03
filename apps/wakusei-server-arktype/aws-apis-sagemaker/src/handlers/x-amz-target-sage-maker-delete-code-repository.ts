import { os } from '@orpc/server'
import { DeleteCodeRepositoryInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteCodeRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
    description: 'Deletes the specified Git repository from your account.',
    successDescription: 'Success',
  })
  .input(DeleteCodeRepositoryInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
