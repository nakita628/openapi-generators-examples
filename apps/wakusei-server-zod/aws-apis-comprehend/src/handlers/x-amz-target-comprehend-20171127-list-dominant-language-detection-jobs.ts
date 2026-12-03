import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DominantLanguageDetectionJobFilterSchema,
  ListDominantLanguageDetectionJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDominantLanguageDetectionJobs',
    description: 'Gets a list of the dominant language detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DominantLanguageDetectionJobFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDominantLanguageDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
