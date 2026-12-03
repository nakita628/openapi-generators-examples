import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListTranscriptionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Status: v.intersect([
            TranscriptionJobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
              ),
            ),
          ]),
          JobNameContains: v.intersect([
            TranscriptionJobNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
