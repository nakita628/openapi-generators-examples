import { os } from '@orpc/server'
import {
  DescribeTopicsDetectionJobRequestSchema,
  DescribeTopicsDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeTopicsDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeTopicsDetectionJob',
    description:
      'Gets the properties associated with a topic detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeTopicsDetectionJobRequestSchema)
  .output(DescribeTopicsDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
