import { os } from '@orpc/server'
import {
  UpdateTrialComponentRequestSchema,
  UpdateTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
    description: 'Updates one or more properties of a trial component.',
    successDescription: 'Success',
  })
  .input(UpdateTrialComponentRequestSchema)
  .output(UpdateTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
