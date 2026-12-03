import { os } from '@orpc/server'
import {
  StartKeyPhrasesDetectionJobRequestSchema,
  StartKeyPhrasesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartKeyPhrasesDetectionJob',
    description:
      'Starts an asynchronous key phrase detection job for a collection of documents. Use the operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartKeyPhrasesDetectionJobRequestSchema)
  .output(StartKeyPhrasesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
