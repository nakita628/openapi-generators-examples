import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDefaultVocabulariesResponseSchema } from '../components'

const t = initTRPC.create()

export const defaultVocabularySummaryRouter = t.router({
  postDefaultVocabularySummaryInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          LanguageCode: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDefaultVocabulariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
