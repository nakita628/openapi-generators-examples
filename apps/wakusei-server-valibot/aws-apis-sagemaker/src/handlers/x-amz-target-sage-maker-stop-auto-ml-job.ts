import { os } from '@orpc/server'
import { StopAutoMLJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopAutoMLJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopAutoMLJob',
    description: 'A method for forcing a running job to shut down.',
    successDescription: 'Success',
  })
  .input(StopAutoMLJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
