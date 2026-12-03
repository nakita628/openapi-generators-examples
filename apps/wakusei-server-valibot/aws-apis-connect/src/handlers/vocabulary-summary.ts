import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      State: v.optional(
        v.pipe(
          v.picklist(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS']),
          v.description('The current state of the custom vocabulary.'),
        ),
      ),
      NameStartsWith: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description('The starting pattern of the name of the vocabulary.'),
        ),
      ),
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
  .output(SearchVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
