import { os } from '@orpc/server'
import { UpdateImageRequestSchema, UpdateImageResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateImage',
    description:
      'Updates the properties of a SageMaker image. To change the image\'s tags, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AddTags.html">AddTags</a> and <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteTags.html">DeleteTags</a> APIs.',
    successDescription: 'Success',
  })
  .input(UpdateImageRequestSchema)
  .output(UpdateImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
