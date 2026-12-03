import { os } from '@orpc/server'
import {
  StartSNOMEDCTInferenceJobRequestSchema,
  StartSNOMEDCTInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    description:
      ' Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. ',
    successDescription: 'Success',
  })
  .input(StartSNOMEDCTInferenceJobRequestSchema)
  .output(StartSNOMEDCTInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
