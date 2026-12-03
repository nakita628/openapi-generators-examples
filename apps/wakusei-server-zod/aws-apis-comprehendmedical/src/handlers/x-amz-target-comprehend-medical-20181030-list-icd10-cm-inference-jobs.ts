import { os } from '@orpc/server'
import {
  ListICD10CMInferenceJobsRequestSchema,
  ListICD10CMInferenceJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
    description: 'Gets a list of InferICD10CM jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(ListICD10CMInferenceJobsRequestSchema)
  .output(ListICD10CMInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
