import { os } from '@orpc/server'
import { DeleteMedicalVocabularyRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteMedicalVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
    description:
      'Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteMedicalVocabularyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
