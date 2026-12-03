import { os } from '@orpc/server'
import {
  StopSNOMEDCTInferenceJobRequestSchema,
  StopSNOMEDCTInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    description: ' Stops an InferSNOMEDCT inference job in progress. ',
    successDescription: 'Success',
  })
  .input(StopSNOMEDCTInferenceJobRequestSchema)
  .output(StopSNOMEDCTInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
