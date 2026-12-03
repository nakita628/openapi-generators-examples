import { os } from '@orpc/server'
import {
  UpdateMedicalVocabularyRequestSchema,
  UpdateMedicalVocabularyResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeUpdateMedicalVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
    description:
      'Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
    successDescription: 'Success',
  })
  .input(UpdateMedicalVocabularyRequestSchema)
  .output(UpdateMedicalVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
