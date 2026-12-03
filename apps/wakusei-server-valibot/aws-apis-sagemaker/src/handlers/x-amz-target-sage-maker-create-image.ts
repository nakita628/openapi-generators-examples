import { os } from '@orpc/server'
import { CreateImageRequestSchema, CreateImageResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateImage',
    description:
      'Creates a custom SageMaker image. A SageMaker image is a set of image versions. Each image version represents a container image stored in Amazon Elastic Container Registry (ECR). For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-byoi.html">Bring your own SageMaker image</a>.',
    successDescription: 'Success',
  })
  .input(CreateImageRequestSchema)
  .output(CreateImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
