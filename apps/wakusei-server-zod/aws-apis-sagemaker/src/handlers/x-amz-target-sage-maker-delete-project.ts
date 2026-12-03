import { os } from '@orpc/server'
import { DeleteProjectInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteProject',
    description: 'Delete the specified project.',
    successDescription: 'Success',
  })
  .input(DeleteProjectInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
