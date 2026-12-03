import { os } from '@orpc/server'
import {
  DescribeEventsDetectionJobRequestSchema,
  DescribeEventsDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeEventsDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeEventsDetectionJob',
    description: 'Gets the status and details of an events detection job.',
    successDescription: 'Success',
  })
  .input(DescribeEventsDetectionJobRequestSchema)
  .output(DescribeEventsDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
