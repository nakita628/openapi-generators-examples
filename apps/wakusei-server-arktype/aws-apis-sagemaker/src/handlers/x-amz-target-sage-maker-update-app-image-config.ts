import { os } from '@orpc/server'
import {
  UpdateAppImageConfigRequestSchema,
  UpdateAppImageConfigResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateAppImageConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
    description: 'Updates the properties of an AppImageConfig.',
    successDescription: 'Success',
  })
  .input(UpdateAppImageConfigRequestSchema)
  .output(UpdateAppImageConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
