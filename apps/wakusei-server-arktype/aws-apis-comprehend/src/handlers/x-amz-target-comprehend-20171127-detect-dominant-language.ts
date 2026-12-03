import { os } from '@orpc/server'
import {
  DetectDominantLanguageRequestSchema,
  DetectDominantLanguageResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DetectDominantLanguage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectDominantLanguage',
    description:
      'Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
    successDescription: 'Success',
  })
  .input(DetectDominantLanguageRequestSchema)
  .output(DetectDominantLanguageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
