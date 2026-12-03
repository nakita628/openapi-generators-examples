import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListTranscriptionJobs: t.procedure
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
                  "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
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
                  'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
