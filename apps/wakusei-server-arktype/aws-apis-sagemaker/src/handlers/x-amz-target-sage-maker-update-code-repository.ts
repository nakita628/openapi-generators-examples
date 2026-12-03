import { os } from '@orpc/server'
import { UpdateCodeRepositoryInputSchema, UpdateCodeRepositoryOutputSchema } from '../components'

export const postXAmzTargetSageMakerUpdateCodeRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
    description: 'Updates the specified Git repository with the specified values.',
    successDescription: 'Success',
  })
  .input(UpdateCodeRepositoryInputSchema)
  .output(UpdateCodeRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
