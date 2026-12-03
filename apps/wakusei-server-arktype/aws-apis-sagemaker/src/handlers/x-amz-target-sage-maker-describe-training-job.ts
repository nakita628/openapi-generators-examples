import { os } from '@orpc/server'
import { DescribeTrainingJobRequestSchema, DescribeTrainingJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeTrainingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
    description:
      '<p>Returns information about a training job. </p> <p>Some of the attributes below only appear if the training job successfully starts. If the training job fails, <code>TrainingJobStatus</code> is <code>Failed</code> and, depending on the <code>FailureReason</code>, attributes like <code>TrainingStartTime</code>, <code>TrainingTimeInSeconds</code>, <code>TrainingEndTime</code>, and <code>BillableTimeInSeconds</code> may not be present in the response.</p>',
    successDescription: 'Success',
  })
  .input(DescribeTrainingJobRequestSchema)
  .output(DescribeTrainingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
