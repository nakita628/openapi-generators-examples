import { os } from '@orpc/server'
import { UpdateContextRequestSchema, UpdateContextResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateContext = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateContext',
    description: 'Updates a context.',
    successDescription: 'Success',
  })
  .input(UpdateContextRequestSchema)
  .output(UpdateContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
