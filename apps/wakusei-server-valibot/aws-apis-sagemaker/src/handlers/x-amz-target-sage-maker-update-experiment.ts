import { os } from '@orpc/server'
import { UpdateExperimentRequestSchema, UpdateExperimentResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateExperiment',
    description:
      'Adds, updates, or removes the description of an experiment. Updates the display name of an experiment.',
    successDescription: 'Success',
  })
  .input(UpdateExperimentRequestSchema)
  .output(UpdateExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
