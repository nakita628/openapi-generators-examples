import { os } from '@orpc/server'
import {
  ListPHIDetectionJobsRequestSchema,
  ListPHIDetectionJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030ListPHIDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
    description:
      'Gets a list of protected health information (PHI) detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(ListPHIDetectionJobsRequestSchema)
  .output(ListPHIDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
