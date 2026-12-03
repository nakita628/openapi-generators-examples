import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          TopicsDetectionJobFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTopicsDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
