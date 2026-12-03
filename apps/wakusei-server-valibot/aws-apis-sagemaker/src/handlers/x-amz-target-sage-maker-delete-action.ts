import { os } from '@orpc/server'
import { DeleteActionRequestSchema, DeleteActionResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteAction',
    description: 'Deletes an action.',
    successDescription: 'Success',
  })
  .input(DeleteActionRequestSchema)
  .output(DeleteActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
