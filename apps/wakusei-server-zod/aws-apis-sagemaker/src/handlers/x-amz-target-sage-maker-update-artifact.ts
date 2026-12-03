import { os } from '@orpc/server'
import { UpdateArtifactRequestSchema, UpdateArtifactResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateArtifact',
    description: 'Updates an artifact.',
    successDescription: 'Success',
  })
  .input(UpdateArtifactRequestSchema)
  .output(UpdateArtifactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
