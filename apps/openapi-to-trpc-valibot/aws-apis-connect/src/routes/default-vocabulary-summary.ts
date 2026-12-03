import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDefaultVocabulariesResponseSchema } from '../components'

const t = initTRPC.create()

export const defaultVocabularySummaryRouter = t.router({
  postDefaultVocabularySummaryInstanceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
