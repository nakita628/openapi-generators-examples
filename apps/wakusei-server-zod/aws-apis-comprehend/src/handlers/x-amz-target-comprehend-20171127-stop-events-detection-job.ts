import { os } from '@orpc/server'
import {
  StopEventsDetectionJobRequestSchema,
  StopEventsDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StopEventsDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StopEventsDetectionJob',
    description: 'Stops an events detection job in progress.',
    successDescription: 'Success',
  })
  .input(StopEventsDetectionJobRequestSchema)
  .output(StopEventsDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
