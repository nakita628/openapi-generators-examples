import { os } from '@orpc/server'
import { DeleteVocabularyFilterRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteVocabularyFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
    description:
      'Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using <code>VocabularyFilterName</code>. Custom vocabulary filter names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteVocabularyFilterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
