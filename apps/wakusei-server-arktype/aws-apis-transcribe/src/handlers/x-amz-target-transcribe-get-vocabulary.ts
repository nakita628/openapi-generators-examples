import { os } from '@orpc/server'
import { GetVocabularyRequestSchema, GetVocabularyResponseSchema } from '../components'

export const postXAmzTargetTranscribeGetVocabulary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetVocabulary',
    description:
      '<p>Provides information about the specified custom vocabulary.</p> <p>To view the status of the specified custom vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your custom vocabulary failed.</p> <p>To get a list of your custom vocabularies, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetVocabularyRequestSchema)
  .output(GetVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
