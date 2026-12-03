import { os } from '@orpc/server'
import {
  DescribeDominantLanguageDetectionJobRequestSchema,
  DescribeDominantLanguageDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeDominantLanguageDetectionJob',
    description:
      'Gets the properties associated with a dominant language detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeDominantLanguageDetectionJobRequestSchema)
  .output(DescribeDominantLanguageDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
