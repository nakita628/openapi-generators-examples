import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CallAnalyticsJobNameSchema,
  CallAnalyticsJobStatusSchema,
  ListCallAnalyticsJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsJobsRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            CallAnalyticsJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
              }),
          )
          .exactOptional(),
        JobNameContains: z
          .intersection(
            CallAnalyticsJobNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCallAnalyticsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
