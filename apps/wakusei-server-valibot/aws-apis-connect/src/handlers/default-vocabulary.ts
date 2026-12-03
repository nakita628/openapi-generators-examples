import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      LanguageCode: v.picklist([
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
      VocabularyId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          ),
        ),
      ),
    }),
  )
  .output(AssociateDefaultVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
