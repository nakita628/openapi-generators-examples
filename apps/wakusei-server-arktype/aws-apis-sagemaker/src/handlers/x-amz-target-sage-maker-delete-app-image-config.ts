import { os } from '@orpc/server'
import { DeleteAppImageConfigRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteAppImageConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteAppImageConfig',
    description: 'Deletes an AppImageConfig.',
    successDescription: 'Success',
  })
  .input(DeleteAppImageConfigRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
