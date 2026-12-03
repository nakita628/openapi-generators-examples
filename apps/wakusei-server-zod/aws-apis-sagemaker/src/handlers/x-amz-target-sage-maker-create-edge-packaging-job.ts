import { os } from '@orpc/server'
import { CreateEdgePackagingJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerCreateEdgePackagingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
    description:
      'Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify.',
    successDescription: 'Success',
  })
  .input(CreateEdgePackagingJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
