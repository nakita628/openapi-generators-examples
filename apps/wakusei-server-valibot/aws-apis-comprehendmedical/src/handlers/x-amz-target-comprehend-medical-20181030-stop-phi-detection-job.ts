import { os } from '@orpc/server'
import { StopPHIDetectionJobRequestSchema, StopPHIDetectionJobResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030StopPHIDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    description: 'Stops a protected health information (PHI) detection job in progress.',
    successDescription: 'Success',
  })
  .input(StopPHIDetectionJobRequestSchema)
  .output(StopPHIDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
