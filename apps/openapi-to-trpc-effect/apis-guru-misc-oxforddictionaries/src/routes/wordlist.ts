import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const wordlistRouter = t.router({
  getWordlistSourceLangFiltersAdvanced: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
          filters_advanced: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('lexicalCategory=Noun;domains=sport')),
          ),
          exclude: Schema.optionalKey(Schema.String),
          exclude_senses: Schema.optionalKey(Schema.String),
          exclude_prime_senses: Schema.optionalKey(Schema.String),
          word_length: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('>5,<10'))),
          prefix: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('goal'))),
          exact: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WordlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordlistSourceLangFiltersBasic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
          filters_basic: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('registers=Rare;domains=Art')),
          ),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WordlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
