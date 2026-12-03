import { os } from '@orpc/server'
import {
  StartEventsDetectionJobRequestSchema,
  StartEventsDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartEventsDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartEventsDetectionJob',
    description: 'Starts an asynchronous event detection job for a collection of documents.',
    successDescription: 'Success',
  })
  .input(StartEventsDetectionJobRequestSchema)
  .output(StartEventsDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
