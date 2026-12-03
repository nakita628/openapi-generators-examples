import { os } from '@orpc/server'
import { UpdateVocabularyRequestSchema, UpdateVocabularyResponseSchema } from '../components'

export const postXAmzTargetTranscribeUpdateVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.UpdateVocabulary',
    description:
      'Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
    successDescription: 'Success',
  })
  .input(UpdateVocabularyRequestSchema)
  .output(UpdateVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
