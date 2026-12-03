import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociateDefaultVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const defaultVocabularyRouter = t.router({
  putDefaultVocabularyInstanceIdLanguageCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
