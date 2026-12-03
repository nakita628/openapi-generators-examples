import { os } from '@orpc/server'
import { DeleteArtifactRequestSchema, DeleteArtifactResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteArtifact',
    description:
      'Deletes an artifact. Either <code>ArtifactArn</code> or <code>Source</code> must be specified.',
    successDescription: 'Success',
  })
  .input(DeleteArtifactRequestSchema)
  .output(DeleteArtifactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
