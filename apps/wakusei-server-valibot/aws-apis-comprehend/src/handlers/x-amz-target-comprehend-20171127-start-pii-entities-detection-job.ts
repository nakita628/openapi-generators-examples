import { os } from '@orpc/server'
import {
  StartPiiEntitiesDetectionJobRequestSchema,
  StartPiiEntitiesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartPiiEntitiesDetectionJob',
    description: 'Starts an asynchronous PII entity detection job for a collection of documents.',
    successDescription: 'Success',
  })
  .input(StartPiiEntitiesDetectionJobRequestSchema)
  .output(StartPiiEntitiesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
