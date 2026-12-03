import { os } from '@orpc/server'
import {
  DescribeKeyPhrasesDetectionJobRequestSchema,
  DescribeKeyPhrasesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeKeyPhrasesDetectionJob',
    description:
      'Gets the properties associated with a key phrases detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeKeyPhrasesDetectionJobRequestSchema)
  .output(DescribeKeyPhrasesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
