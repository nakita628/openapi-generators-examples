import { os } from '@orpc/server'
import {
  BatchDetectKeyPhrasesRequestSchema,
  BatchDetectKeyPhrasesResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127BatchDetectKeyPhrases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases',
    description: 'Detects the key noun phrases found in a batch of documents.',
    successDescription: 'Success',
  })
  .input(BatchDetectKeyPhrasesRequestSchema)
  .output(BatchDetectKeyPhrasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
