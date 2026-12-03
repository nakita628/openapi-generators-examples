import { os } from '@orpc/server'
import { CreateAlgorithmInputSchema, CreateAlgorithmOutputSchema } from '../components'

export const postXAmzTargetSageMakerCreateAlgorithm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateAlgorithm',
    description:
      'Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace.',
    successDescription: 'Success',
  })
  .input(CreateAlgorithmInputSchema)
  .output(CreateAlgorithmOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
