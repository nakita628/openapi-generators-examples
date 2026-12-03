import { os } from '@orpc/server'
import {
  BatchDetectDominantLanguageRequestSchema,
  BatchDetectDominantLanguageResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127BatchDetectDominantLanguage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectDominantLanguage',
    description:
      'Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
    successDescription: 'Success',
  })
  .input(BatchDetectDominantLanguageRequestSchema)
  .output(BatchDetectDominantLanguageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
