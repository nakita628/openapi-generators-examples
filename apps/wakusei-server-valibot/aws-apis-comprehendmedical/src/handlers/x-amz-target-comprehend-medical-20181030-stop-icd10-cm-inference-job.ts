import { os } from '@orpc/server'
import {
  StopICD10CMInferenceJobRequestSchema,
  StopICD10CMInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    description: 'Stops an InferICD10CM inference job in progress.',
    successDescription: 'Success',
  })
  .input(StopICD10CMInferenceJobRequestSchema)
  .output(StopICD10CMInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
