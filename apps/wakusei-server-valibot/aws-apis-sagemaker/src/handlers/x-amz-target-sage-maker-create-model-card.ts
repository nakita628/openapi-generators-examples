import { os } from '@orpc/server'
import { CreateModelCardRequestSchema, CreateModelCardResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateModelCard = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelCard',
    description:
      '<p>Creates an Amazon SageMaker Model Card.</p> <p>For information about how to use model cards, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html">Amazon SageMaker Model Card</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateModelCardRequestSchema)
  .output(CreateModelCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
