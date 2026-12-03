import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTopicsDetectionJobsResponseSchema,
  TopicsDetectionJobFilterSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListTopicsDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListTopicsDetectionJobs',
    description: 'Gets a list of the topic detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          TopicsDetectionJobFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTopicsDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
