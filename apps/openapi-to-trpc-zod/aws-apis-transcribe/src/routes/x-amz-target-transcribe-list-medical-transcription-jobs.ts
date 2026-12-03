import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListMedicalTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListMedicalTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListMedicalTranscriptionJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            TranscriptionJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
              }),
          )
          .exactOptional(),
        JobNameContains: z
          .intersection(
            TranscriptionJobNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMedicalTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
