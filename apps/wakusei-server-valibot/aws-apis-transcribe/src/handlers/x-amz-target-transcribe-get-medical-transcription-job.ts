import { os } from '@orpc/server'
import {
  GetMedicalTranscriptionJobRequestSchema,
  GetMedicalTranscriptionJobResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeGetMedicalTranscriptionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
    description:
      '<p>Provides information about the specified medical transcription job.</p> <p>To view the status of the specified medical transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished. You can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>To get a list of your medical transcription jobs, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetMedicalTranscriptionJobRequestSchema)
  .output(GetMedicalTranscriptionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
