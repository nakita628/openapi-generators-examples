import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListSentimentDetectionJobsResponseSchema,
  SentimentDetectionJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListSentimentDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListSentimentDetectionJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            SentimentDetectionJobFilterSchema,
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
    .output(ListSentimentDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
