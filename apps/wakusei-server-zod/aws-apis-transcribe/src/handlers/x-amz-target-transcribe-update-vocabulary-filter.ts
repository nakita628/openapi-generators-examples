import { os } from '@orpc/server'
import {
  UpdateVocabularyFilterRequestSchema,
  UpdateVocabularyFilterResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeUpdateVocabularyFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
    description:
      'Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter.',
    successDescription: 'Success',
  })
  .input(UpdateVocabularyFilterRequestSchema)
  .output(UpdateVocabularyFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
