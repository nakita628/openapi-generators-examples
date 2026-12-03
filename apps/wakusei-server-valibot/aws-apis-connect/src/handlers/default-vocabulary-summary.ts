import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDefaultVocabulariesResponseSchema } from '../components'

export const postDefaultVocabularySummaryInstanceId = os
  .route({
    method: 'POST',
    path: '/default-vocabulary-summary/{InstanceId}',
    description: 'Lists the default vocabularies for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      LanguageCode: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      ),
    }),
  )
  .output(ListDefaultVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
