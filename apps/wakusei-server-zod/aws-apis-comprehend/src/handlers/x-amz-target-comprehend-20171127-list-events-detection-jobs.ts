import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventsDetectionJobFilterSchema,
  ListEventsDetectionJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListEventsDetectionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEventsDetectionJobs',
    description: 'Gets a list of the events detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          EventsDetectionJobFilterSchema,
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
  .output(ListEventsDetectionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
