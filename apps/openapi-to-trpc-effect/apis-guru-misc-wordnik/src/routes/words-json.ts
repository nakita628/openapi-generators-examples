import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const wordsJsonRouter = t.router({
  getWordsJsonRandomWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasDictionaryDef: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          includePartOfSpeech: Schema.optionalKey(Schema.String),
          excludePartOfSpeech: Schema.optionalKey(Schema.String),
          minCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          maxDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          maxLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonRandomWords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasDictionaryDef: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          includePartOfSpeech: Schema.optionalKey(Schema.String),
          excludePartOfSpeech: Schema.optionalKey(Schema.String),
          minCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          maxDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          maxLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['alpha', 'count'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonReverseDictionary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          findSenseForWord: Schema.optionalKey(Schema.String),
          includeSourceDictionaries: Schema.optionalKey(
            Schema.Literals([
              'ahd-5',
              'century',
              'cmu',
              'macmillan',
              'wiktionary',
              'webster',
              'wordnet',
            ]),
          ),
          excludeSourceDictionaries: Schema.optionalKey(
            Schema.Literals([
              'ahd-5',
              'century',
              'cmu',
              'macmillan',
              'wiktionary',
              'webster',
              'wordnet',
            ]),
          ),
          includePartOfSpeech: Schema.optionalKey(Schema.String),
          excludePartOfSpeech: Schema.optionalKey(Schema.String),
          minCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          maxCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          maxLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          expandTerms: Schema.optionalKey(Schema.String),
          includeTags: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['alpha', 'count'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          skip: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowRegex: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          query: Schema.String,
          caseSensitive: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          includePartOfSpeech: Schema.optionalKey(Schema.String),
          excludePartOfSpeech: Schema.optionalKey(Schema.String),
          minCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          maxCorpusCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          maxDictionaryCount: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          minLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          maxLength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonWordOfTheDay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
