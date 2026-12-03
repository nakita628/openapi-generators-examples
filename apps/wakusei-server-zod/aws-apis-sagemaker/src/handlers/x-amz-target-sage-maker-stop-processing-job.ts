import { os } from '@orpc/server'
import { StopProcessingJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopProcessingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopProcessingJob',
    description: 'Stops a processing job.',
    successDescription: 'Success',
  })
  .input(StopProcessingJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
