import { os } from '@orpc/server'
import { DescribeAlgorithmInputSchema, DescribeAlgorithmOutputSchema } from '../components'

export const postXAmzTargetSageMakerDescribeAlgorithm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
    description: 'Returns a description of the specified algorithm that is in your account.',
    successDescription: 'Success',
  })
  .input(DescribeAlgorithmInputSchema)
  .output(DescribeAlgorithmOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
