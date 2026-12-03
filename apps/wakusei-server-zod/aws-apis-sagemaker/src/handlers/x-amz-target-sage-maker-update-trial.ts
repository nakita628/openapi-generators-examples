import { os } from '@orpc/server'
import { UpdateTrialRequestSchema, UpdateTrialResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateTrial = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateTrial',
    description: 'Updates the display name of a trial.',
    successDescription: 'Success',
  })
  .input(UpdateTrialRequestSchema)
  .output(UpdateTrialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
