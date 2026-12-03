import { os } from '@orpc/server'
import { StopEdgePackagingJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopEdgePackagingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
    description: 'Request to stop an edge packaging job.',
    successDescription: 'Success',
  })
  .input(StopEdgePackagingJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
