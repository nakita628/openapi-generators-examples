import { os } from '@orpc/server'
import {
  StopPiiEntitiesDetectionJobRequestSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StopPiiEntitiesDetectionJob',
    description: 'Stops a PII entities detection job in progress.',
    successDescription: 'Success',
  })
  .input(StopPiiEntitiesDetectionJobRequestSchema)
  .output(StopPiiEntitiesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
