import { os } from '@orpc/server'
import { StopTransformJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopTransformJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopTransformJob',
    description:
      "<p>Stops a batch transform job.</p> <p>When Amazon SageMaker receives a <code>StopTransformJob</code> request, the status of the job changes to <code>Stopping</code>. After Amazon SageMaker stops the job, the status is set to <code>Stopped</code>. When you stop a batch transform job before it is completed, Amazon SageMaker doesn't store the job's output in Amazon S3.</p>",
    successDescription: 'Success',
  })
  .input(StopTransformJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
