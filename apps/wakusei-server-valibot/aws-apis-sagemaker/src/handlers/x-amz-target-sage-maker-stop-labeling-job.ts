import { os } from '@orpc/server'
import { StopLabelingJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopLabelingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopLabelingJob',
    description:
      'Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket.',
    successDescription: 'Success',
  })
  .input(StopLabelingJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
