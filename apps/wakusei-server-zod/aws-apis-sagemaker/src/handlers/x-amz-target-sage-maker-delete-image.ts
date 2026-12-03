import { os } from '@orpc/server'
import { DeleteImageRequestSchema, DeleteImageResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteImage',
    description:
      "Deletes a SageMaker image and all versions of the image. The container images aren't deleted.",
    successDescription: 'Success',
  })
  .input(DeleteImageRequestSchema)
  .output(DeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
