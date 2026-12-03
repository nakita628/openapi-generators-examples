import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      LanguageCode: z.enum([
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
      VocabularyId: z
        .string()
        .min(1)
        .max(500)
        .meta({
          description:
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
        })
        .exactOptional(),
    }),
  )
  .output(AssociateDefaultVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
