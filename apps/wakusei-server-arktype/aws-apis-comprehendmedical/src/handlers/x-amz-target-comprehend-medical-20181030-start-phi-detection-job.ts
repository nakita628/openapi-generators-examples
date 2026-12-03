import { os } from '@orpc/server'
import {
  StartPHIDetectionJobRequestSchema,
  StartPHIDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StartPHIDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
    description:
      'Starts an asynchronous job to detect protected health information (PHI). Use the <code>DescribePHIDetectionJob</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartPHIDetectionJobRequestSchema)
  .output(StartPHIDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
