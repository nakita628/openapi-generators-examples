import { os } from '@orpc/server'
import {
  DescribePHIDetectionJobRequestSchema,
  DescribePHIDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030DescribePHIDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    description:
      'Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribePHIDetectionJobRequestSchema)
  .output(DescribePHIDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
