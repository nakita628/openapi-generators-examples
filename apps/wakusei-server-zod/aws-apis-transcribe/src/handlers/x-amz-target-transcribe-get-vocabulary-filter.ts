import { os } from '@orpc/server'
import { GetVocabularyFilterRequestSchema, GetVocabularyFilterResponseSchema } from '../components'

export const postXAmzTargetTranscribeGetVocabularyFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
    description:
      '<p>Provides information about the specified custom vocabulary filter.</p> <p>To get a list of your custom vocabulary filters, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetVocabularyFilterRequestSchema)
  .output(GetVocabularyFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
