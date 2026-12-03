import { os } from '@orpc/server'
import { TranslateTextRequestSchema, TranslateTextResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701TranslateText = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
    description:
      'Translates input text from the source language to the target language. For a list of available languages and language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    successDescription: 'Success',
  })
  .input(TranslateTextRequestSchema)
  .output(TranslateTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
