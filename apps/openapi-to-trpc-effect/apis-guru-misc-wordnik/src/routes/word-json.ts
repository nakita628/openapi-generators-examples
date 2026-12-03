import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const wordJsonRouter = t.router({
  getWordJsonWordAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          partOfSpeech: Schema.optionalKey(
            Schema.Literals([
              'noun',
              'adjective',
              'verb',
              'adverb',
              'interjection',
              'pronoun',
              'preposition',
              'abbreviation',
              'affix',
              'article',
              'auxiliary-verb',
              'conjunction',
              'definite-article',
              'family-name',
              'given-name',
              'idiom',
              'imperative',
              'noun-plural',
              'noun-posessive',
              'past-participle',
              'phrasal-prefix',
              'proper-noun',
              'proper-noun-plural',
              'proper-noun-posessive',
              'suffix',
              'verb-intransitive',
              'verb-transitive',
            ]),
          ),
          includeRelated: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          sourceDictionaries: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.Literal('ahd-5'),
              Schema.Literal('century'),
              Schema.Literal('wiktionary'),
              Schema.Literal('webster'),
              Schema.Literal('wordnet'),
            ]),
          ),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          includeTags: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordEtymologies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          includeDuplicates: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordFrequency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          startYear: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1800)),
          ),
          endYear: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2012)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordHyphenation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sourceDictionary: Schema.optionalKey(
            Schema.Literals(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPhrases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          wlmi: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPronunciations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sourceDictionary: Schema.optionalKey(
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
          typeFormat: Schema.optionalKey(
            Schema.Literals(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA']),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordRelatedWords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          relationshipTypes: Schema.optionalKey(
            Schema.Literals([
              'synonym',
              'antonym',
              'variant',
              'equivalent',
              'cross-reference',
              'related-word',
              'rhyme',
              'form',
              'etymologically-related-term',
              'hypernym',
              'hyponym',
              'inflected-form',
              'primary',
              'same-context',
              'verb-form',
              'verb-stem',
              'has_topic',
            ]),
          ),
          limitPerRelationshipType: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordScrabbleScore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordTopExample: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String,
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
