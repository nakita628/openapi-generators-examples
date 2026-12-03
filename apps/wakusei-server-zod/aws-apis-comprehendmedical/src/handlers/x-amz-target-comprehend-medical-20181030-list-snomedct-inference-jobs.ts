import { os } from '@orpc/server'
import {
  ListSNOMEDCTInferenceJobsRequestSchema,
  ListSNOMEDCTInferenceJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
    description: ' Gets a list of InferSNOMEDCT jobs a user has submitted. ',
    successDescription: 'Success',
  })
  .input(ListSNOMEDCTInferenceJobsRequestSchema)
  .output(ListSNOMEDCTInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
