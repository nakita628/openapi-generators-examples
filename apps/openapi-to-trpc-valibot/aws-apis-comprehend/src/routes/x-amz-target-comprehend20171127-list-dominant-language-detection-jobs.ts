import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DominantLanguageDetectionJobFilterSchema,
  ListDominantLanguageDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDominantLanguageDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListDominantLanguageDetectionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DominantLanguageDetectionJobFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListDominantLanguageDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
