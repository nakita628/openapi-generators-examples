import { os } from '@orpc/server'
import {
  StartTargetedSentimentDetectionJobRequestSchema,
  StartTargetedSentimentDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartTargetedSentimentDetectionJob',
    description:
      'Starts an asynchronous targeted sentiment detection job for a collection of documents. Use the <code>DescribeTargetedSentimentDetectionJob</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartTargetedSentimentDetectionJobRequestSchema)
  .output(StartTargetedSentimentDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
