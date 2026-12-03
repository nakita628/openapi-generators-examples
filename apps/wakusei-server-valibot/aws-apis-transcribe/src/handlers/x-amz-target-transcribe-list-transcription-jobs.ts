import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Status: v.optional(
        v.intersect([
          TranscriptionJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
            ),
          ),
        ]),
      ),
      JobNameContains: v.optional(
        v.intersect([
          TranscriptionJobNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTranscriptionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
