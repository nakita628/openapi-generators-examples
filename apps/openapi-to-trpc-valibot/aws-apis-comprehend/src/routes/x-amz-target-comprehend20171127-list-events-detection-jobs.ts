import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EventsDetectionJobFilterSchema,
  ListEventsDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEventsDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListEventsDetectionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            EventsDetectionJobFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListEventsDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
