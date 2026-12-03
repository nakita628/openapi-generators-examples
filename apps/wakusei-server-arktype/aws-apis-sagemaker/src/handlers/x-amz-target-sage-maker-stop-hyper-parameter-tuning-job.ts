import { os } from '@orpc/server'
import { StopHyperParameterTuningJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopHyperParameterTuningJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
    description:
      '<p>Stops a running hyperparameter tuning job and all running training jobs that the tuning job launched.</p> <p>All model artifacts output from the training jobs are stored in Amazon Simple Storage Service (Amazon S3). All data that the training jobs write to Amazon CloudWatch Logs are still available in CloudWatch. After the tuning job moves to the <code>Stopped</code> state, it releases all reserved resources for the tuning job.</p>',
    successDescription: 'Success',
  })
  .input(StopHyperParameterTuningJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
