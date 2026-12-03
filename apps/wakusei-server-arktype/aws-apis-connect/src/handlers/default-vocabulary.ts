import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociateDefaultVocabularyResponseSchema } from '../components'

export const putDefaultVocabularyInstanceIdLanguageCode = os
  .route({
    method: 'PUT',
    path: '/default-vocabulary/{InstanceId}/{LanguageCode}',
    description:
      'Associates an existing vocabulary as the default. Contact Lens for Amazon Connect uses the vocabulary in post-call and real-time analysis sessions for the given language.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      LanguageCode: type.enumerated(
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
      ),
      'VocabularyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
        ),
    }),
  )
  .output(AssociateDefaultVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
