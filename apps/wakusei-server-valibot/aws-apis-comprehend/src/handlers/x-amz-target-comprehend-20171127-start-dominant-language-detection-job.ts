import { os } from '@orpc/server'
import {
  StartDominantLanguageDetectionJobRequestSchema,
  StartDominantLanguageDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartDominantLanguageDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartDominantLanguageDetectionJob',
    description:
      'Starts an asynchronous dominant language detection job for a collection of documents. Use the operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartDominantLanguageDetectionJobRequestSchema)
  .output(StartDominantLanguageDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
