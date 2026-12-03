import { os } from '@orpc/server'
import { DeleteMedicalTranscriptionJobRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteMedicalTranscriptionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
    description:
      'Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using <code>MedicalTranscriptionJobName</code>. Job names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteMedicalTranscriptionJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
