import { os } from '@orpc/server'
import {
  ListRxNormInferenceJobsRequestSchema,
  ListRxNormInferenceJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
    description: 'Gets a list of InferRxNorm jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(ListRxNormInferenceJobsRequestSchema)
  .output(ListRxNormInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
