import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CallAnalyticsJobNameSchema,
  CallAnalyticsJobStatusSchema,
  ListCallAnalyticsJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsJobsRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Status: v.intersect([
            CallAnalyticsJobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
              ),
            ),
          ]),
          JobNameContains: v.intersect([
            CallAnalyticsJobNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCallAnalyticsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
