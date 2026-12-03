import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

export const postXAmzTargetTranscribeListTranscriptionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListTranscriptionJobs',
    description:
      '<p>Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned.</p> <p>To get detailed information about a specific transcription job, use the operation.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
