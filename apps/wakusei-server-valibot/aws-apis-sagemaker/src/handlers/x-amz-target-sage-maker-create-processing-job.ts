import { os } from '@orpc/server'
import { CreateProcessingJobRequestSchema, CreateProcessingJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateProcessingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateProcessingJob',
    description: 'Creates a processing job.',
    successDescription: 'Success',
  })
  .input(CreateProcessingJobRequestSchema)
  .output(CreateProcessingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
