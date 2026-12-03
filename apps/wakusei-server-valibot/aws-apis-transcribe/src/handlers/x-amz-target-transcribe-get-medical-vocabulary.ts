import { os } from '@orpc/server'
import {
  GetMedicalVocabularyRequestSchema,
  GetMedicalVocabularyResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeGetMedicalVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
    description:
      '<p>Provides information about the specified custom medical vocabulary.</p> <p>To view the status of the specified custom medical vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your vocabulary failed.</p> <p>To get a list of your custom medical vocabularies, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetMedicalVocabularyRequestSchema)
  .output(GetMedicalVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
