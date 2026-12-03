import { os } from '@orpc/server'
import {
  DescribeSentimentDetectionJobRequestSchema,
  DescribeSentimentDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeSentimentDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeSentimentDetectionJob',
    description:
      'Gets the properties associated with a sentiment detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeSentimentDetectionJobRequestSchema)
  .output(DescribeSentimentDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
