import { os } from '@orpc/server'
import { DetectKeyPhrasesRequestSchema, DetectKeyPhrasesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DetectKeyPhrases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectKeyPhrases',
    description: 'Detects the key noun phrases found in the text. ',
    successDescription: 'Success',
  })
  .input(DetectKeyPhrasesRequestSchema)
  .output(DetectKeyPhrasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
