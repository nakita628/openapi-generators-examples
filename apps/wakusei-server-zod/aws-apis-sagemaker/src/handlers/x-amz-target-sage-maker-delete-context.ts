import { os } from '@orpc/server'
import { DeleteContextRequestSchema, DeleteContextResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteContext = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteContext',
    description: 'Deletes an context.',
    successDescription: 'Success',
  })
  .input(DeleteContextRequestSchema)
  .output(DeleteContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
