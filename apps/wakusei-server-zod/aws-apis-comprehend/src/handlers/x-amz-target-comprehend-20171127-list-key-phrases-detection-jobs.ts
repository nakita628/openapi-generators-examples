import { os } from '@orpc/server'
import * as z from 'zod'
import {
  KeyPhrasesDetectionJobFilterSchema,
  ListKeyPhrasesDetectionJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListKeyPhrasesDetectionJobs',
    description: 'Get a list of key phrase detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          KeyPhrasesDetectionJobFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListKeyPhrasesDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
