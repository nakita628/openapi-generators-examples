import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListSentimentDetectionJobsResponseSchema,
  SentimentDetectionJobFilterSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListSentimentDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListSentimentDetectionJobs',
    description: 'Gets a list of sentiment detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          SentimentDetectionJobFilterSchema,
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
  .output(ListSentimentDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
