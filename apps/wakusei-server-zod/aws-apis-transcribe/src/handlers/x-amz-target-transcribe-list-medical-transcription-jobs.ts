import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListMedicalTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

export const postXAmzTargetTranscribeListMedicalTranscriptionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    description:
      '<p>Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned.</p> <p>To get detailed information about a specific medical transcription job, use the operation.</p>',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
