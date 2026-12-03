import { os } from '@orpc/server'
import { DeleteTranscriptionJobRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteTranscriptionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
    description:
      'Deletes a transcription job. To use this operation, specify the name of the job you want to delete using <code>TranscriptionJobName</code>. Job names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteTranscriptionJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
