import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'State?': type(
        "'CREATION_IN_PROGRESS' | 'ACTIVE' | 'CREATION_FAILED' | 'DELETE_IN_PROGRESS'",
      ).describe('The current state of the custom vocabulary.'),
      'NameStartsWith?': type('string')
        .and(/^[0-9a-zA-Z._-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe('The starting pattern of the name of the vocabulary.'),
      'LanguageCode?': type
        .enumerated(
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
        )
        .describe(
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        ),
    }),
  )
  .output(SearchVocabulariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
