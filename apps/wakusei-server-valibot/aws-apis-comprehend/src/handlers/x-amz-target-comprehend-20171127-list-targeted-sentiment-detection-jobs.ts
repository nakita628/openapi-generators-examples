import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTargetedSentimentDetectionJobsResponseSchema,
  TargetedSentimentDetectionJobFilterSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListTargetedSentimentDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListTargetedSentimentDetectionJobs',
    description: 'Gets a list of targeted sentiment detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          TargetedSentimentDetectionJobFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTargetedSentimentDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
