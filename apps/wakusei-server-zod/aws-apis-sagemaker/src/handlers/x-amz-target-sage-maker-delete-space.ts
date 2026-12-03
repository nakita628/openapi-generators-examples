import { os } from '@orpc/server'
import { DeleteSpaceRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteSpace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteSpace',
    description: 'Used to delete a space.',
    successDescription: 'Success',
  })
  .input(DeleteSpaceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
