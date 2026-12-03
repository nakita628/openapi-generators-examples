import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDefaultVocabulariesResponseSchema } from '../components'

export const postDefaultVocabularySummaryInstanceId = os
  .route({
    method: 'POST',
    path: '/default-vocabulary-summary/{InstanceId}',
    description: 'Lists the default vocabularies for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
  .output(ListDefaultVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
