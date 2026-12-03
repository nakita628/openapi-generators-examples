import { os } from '@orpc/server'
import { UpdateActionRequestSchema, UpdateActionResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateAction',
    description: 'Updates an action.',
    successDescription: 'Success',
  })
  .input(UpdateActionRequestSchema)
  .output(UpdateActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
