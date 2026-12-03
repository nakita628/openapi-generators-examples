import { os } from '@orpc/server'
import {
  DescribeTargetedSentimentDetectionJobRequestSchema,
  DescribeTargetedSentimentDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeTargetedSentimentDetectionJob',
    description:
      'Gets the properties associated with a targeted sentiment detection job. Use this operation to get the status of the job.',
    successDescription: 'Success',
  })
  .input(DescribeTargetedSentimentDetectionJobRequestSchema)
  .output(DescribeTargetedSentimentDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
