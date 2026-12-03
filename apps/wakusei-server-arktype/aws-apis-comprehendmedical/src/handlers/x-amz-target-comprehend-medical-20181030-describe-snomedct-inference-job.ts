import { os } from '@orpc/server'
import {
  DescribeSNOMEDCTInferenceJobRequestSchema,
  DescribeSNOMEDCTInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    description:
      ' Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. ',
    successDescription: 'Success',
  })
  .input(DescribeSNOMEDCTInferenceJobRequestSchema)
  .output(DescribeSNOMEDCTInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
