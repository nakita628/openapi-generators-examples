import { os } from '@orpc/server'
import { DeleteImageVersionRequestSchema, DeleteImageVersionResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteImageVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteImageVersion',
    description:
      "Deletes a version of a SageMaker image. The container image the version represents isn't deleted.",
    successDescription: 'Success',
  })
  .input(DeleteImageVersionRequestSchema)
  .output(DeleteImageVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
