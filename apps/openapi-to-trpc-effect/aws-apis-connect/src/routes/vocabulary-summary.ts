import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchVocabulariesResponseSchema } from '../components'

const t = initTRPC.create()

export const vocabularySummaryRouter = t.router({
  postVocabularySummaryInstanceId: t.procedure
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
          State: Schema.optionalKey(
            Schema.Literals([
              'CREATION_IN_PROGRESS',
              'ACTIVE',
              'CREATION_FAILED',
              'DELETE_IN_PROGRESS',
            ]).annotate({ description: 'The current state of the custom vocabulary.' }),
          ),
          NameStartsWith: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z._-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'The starting pattern of the name of the vocabulary.' }),
          ),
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
    .output(Schema.toStandardSchemaV1(SearchVocabulariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
