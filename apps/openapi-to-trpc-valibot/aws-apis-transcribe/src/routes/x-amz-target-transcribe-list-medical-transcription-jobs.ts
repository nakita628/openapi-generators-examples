import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListMedicalTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListMedicalTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListMedicalTranscriptionJobs: t.procedure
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
                "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
              ),
            ),
          ]),
          JobNameContains: v.intersect([
            TranscriptionJobNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListMedicalTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
