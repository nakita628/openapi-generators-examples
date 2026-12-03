import { os } from '@orpc/server'
import {
  StopInferenceExperimentRequestSchema,
  StopInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerStopInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
    description: 'Stops an inference experiment.',
    successDescription: 'Success',
  })
  .input(StopInferenceExperimentRequestSchema)
  .output(StopInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
