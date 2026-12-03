import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchSourceLang: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
          q: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WordlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_search_language: Schema.Literals([
            'en',
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'de',
            'pt',
          ]),
          target_search_language: Schema.Literals([
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ro',
            'de',
            'pt',
          ]),
          q: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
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
