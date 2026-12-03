import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  KeyPhrasesDetectionJobFilterSchema,
  ListKeyPhrasesDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            KeyPhrasesDetectionJobFilterSchema,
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
    .output(ListKeyPhrasesDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
