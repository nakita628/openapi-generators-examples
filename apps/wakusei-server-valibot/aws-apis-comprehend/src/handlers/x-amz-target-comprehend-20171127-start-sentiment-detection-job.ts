import { os } from '@orpc/server'
import {
  StartSentimentDetectionJobRequestSchema,
  StartSentimentDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartSentimentDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartSentimentDetectionJob',
    description:
      'Starts an asynchronous sentiment detection job for a collection of documents. Use the operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartSentimentDetectionJobRequestSchema)
  .output(StartSentimentDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
