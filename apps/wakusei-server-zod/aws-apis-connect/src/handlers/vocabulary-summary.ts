import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchVocabulariesResponseSchema } from '../components'

export const postVocabularySummaryInstanceId = os
  .route({
    method: 'POST',
    path: '/vocabulary-summary/{InstanceId}',
    description:
      'Searches for vocabularies within a specific Amazon Connect instance using <code>State</code>, <code>NameStartsWith</code>, and <code>LanguageCode</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      State: z
        .enum(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS'])
        .meta({ description: 'The current state of the custom vocabulary.' })
        .exactOptional(),
      NameStartsWith: z
        .string()
        .regex(/^[0-9a-zA-Z._-]+/)
        .min(1)
        .max(140)
        .meta({ description: 'The starting pattern of the name of the vocabulary.' })
        .exactOptional(),
      LanguageCode: z
        .enum([
          'ar-AE',
          'de-CH',
          'de-DE',
          'en-AB',
          'en-AU',
          'en-GB',
          'en-IE',
          'en-IN',
          'en-US',
          'en-WL',
          'es-ES',
          'es-US',
          'fr-CA',
          'fr-FR',
          'hi-IN',
          'it-IT',
          'ja-JP',
          'ko-KR',
          'pt-BR',
          'pt-PT',
          'zh-CN',
          'en-NZ',
          'en-ZA',
        ])
        .meta({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        })
        .exactOptional(),
    }),
  )
  .output(SearchVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
