import { os } from '@orpc/server'
import { DeleteAppRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteApp',
    description: 'Used to stop and delete an app.',
    successDescription: 'Success',
  })
  .input(DeleteAppRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
