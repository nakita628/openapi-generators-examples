import { os } from '@orpc/server'
import { DeleteVocabularyRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteVocabulary',
    description:
      'Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteVocabularyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
