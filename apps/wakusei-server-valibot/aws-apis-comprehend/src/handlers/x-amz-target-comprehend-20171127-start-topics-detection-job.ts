import { os } from '@orpc/server'
import {
  StartTopicsDetectionJobRequestSchema,
  StartTopicsDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartTopicsDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartTopicsDetectionJob',
    description:
      'Starts an asynchronous topic detection job. Use the <code>DescribeTopicDetectionJob</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartTopicsDetectionJobRequestSchema)
  .output(StartTopicsDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
