import { os } from '@orpc/server'
import {
  StartInferenceExperimentRequestSchema,
  StartInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerStartInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
    description: 'Starts an inference experiment.',
    successDescription: 'Success',
  })
  .input(StartInferenceExperimentRequestSchema)
  .output(StartInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
