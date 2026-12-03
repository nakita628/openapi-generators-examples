import { os } from '@orpc/server'
import { UpdateImageVersionRequestSchema, UpdateImageVersionResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateImageVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateImageVersion',
    description: 'Updates the properties of a SageMaker image version.',
    successDescription: 'Success',
  })
  .input(UpdateImageVersionRequestSchema)
  .output(UpdateImageVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
