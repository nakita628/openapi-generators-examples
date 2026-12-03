import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Status?': type(TranscriptionJobStatusSchema).and(
        type('unknown').describe(
          "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
        ),
      ),
      'JobNameContains?': type(TranscriptionJobNameSchema).and(
        type('unknown').describe(
          'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
        ),
      ),
    }),
  )
  .output(ListMedicalTranscriptionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
