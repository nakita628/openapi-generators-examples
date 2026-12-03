import { os } from '@orpc/server'
import { UpdateSpaceRequestSchema, UpdateSpaceResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateSpace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateSpace',
    description: 'Updates the settings of a space.',
    successDescription: 'Success',
  })
  .input(UpdateSpaceRequestSchema)
  .output(UpdateSpaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
