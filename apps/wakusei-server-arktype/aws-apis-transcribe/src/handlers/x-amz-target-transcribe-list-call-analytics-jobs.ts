import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CallAnalyticsJobNameSchema,
  CallAnalyticsJobStatusSchema,
  ListCallAnalyticsJobsResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeListCallAnalyticsJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
    description:
      '<p>Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned.</p> <p>To get detailed information about a specific Call Analytics job, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Status?': type(CallAnalyticsJobStatusSchema).and(
        type('unknown').describe(
          "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
        ),
      ),
      'JobNameContains?': type(CallAnalyticsJobNameSchema).and(
        type('unknown').describe(
          'Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.',
        ),
      ),
    }),
  )
  .output(ListCallAnalyticsJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
