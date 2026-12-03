import { os } from '@orpc/server'
import {
  DescribePiiEntitiesDetectionJobRequestSchema,
  DescribePiiEntitiesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribePiiEntitiesDetectionJob',
    description:
      'Gets the properties associated with a PII entities detection job. For example, you can use this operation to get the job status.',
    successDescription: 'Success',
  })
  .input(DescribePiiEntitiesDetectionJobRequestSchema)
  .output(DescribePiiEntitiesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
