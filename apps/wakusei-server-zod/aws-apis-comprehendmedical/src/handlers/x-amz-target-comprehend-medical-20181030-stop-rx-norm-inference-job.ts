import { os } from '@orpc/server'
import {
  StopRxNormInferenceJobRequestSchema,
  StopRxNormInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StopRxNormInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    description: 'Stops an InferRxNorm inference job in progress.',
    successDescription: 'Success',
  })
  .input(StopRxNormInferenceJobRequestSchema)
  .output(StopRxNormInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
