import { os } from '@orpc/server'
import { LanguageDetectionRequestSchema, LanguageDetectionResponseSchema } from '../components'

export const postLanguageDetection = os
  .route({
    method: 'POST',
    path: '/language-detection',
    tags: ['Text Analysis'],
    summary: 'Language Detection',
    description:
      'Identifies what language a text is written in. Only languages that our API supports can be analyzed.\n\nReturned labels:\n* language_code of the detected language',
    successDescription: 'Successful Response',
  })
  .input(LanguageDetectionRequestSchema)
  .output(LanguageDetectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
