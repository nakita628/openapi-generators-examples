import { os } from '@orpc/server'
import { GetTranscriptionJobRequestSchema, GetTranscriptionJobResponseSchema } from '../components'

export const postXAmzTargetTranscribeGetTranscriptionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetTranscriptionJob',
    description:
      '<p>Provides information about the specified transcription job.</p> <p>To view the status of the specified transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled content redaction, the redacted transcript can be found at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>To get a list of your transcription jobs, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetTranscriptionJobRequestSchema)
  .output(GetTranscriptionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
