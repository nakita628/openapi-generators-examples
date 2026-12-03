import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTopicsDetectionJobsResponseSchema,
  TopicsDetectionJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListTopicsDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListTopicsDetectionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            TopicsDetectionJobFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTopicsDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
