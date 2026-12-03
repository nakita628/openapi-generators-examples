import { os } from '@orpc/server'
import { UpdateTrainingJobRequestSchema, UpdateTrainingJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateTrainingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
    description:
      'Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length.',
    successDescription: 'Success',
  })
  .input(UpdateTrainingJobRequestSchema)
  .output(UpdateTrainingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
