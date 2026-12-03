import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const wordJsonRouter = t.router({
  getWordJsonWordAudio: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordDefinitions: t.procedure
    .input(
      v.object({
        word: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          200,
        ),
        partOfSpeech: v.optional(
          v.picklist([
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
        includeRelated: v.optional(v.string(), 'false'),
        sourceDictionaries: v.optional(
          v.union([
            v.literal('all'),
            v.literal('ahd-5'),
            v.literal('century'),
            v.literal('wiktionary'),
            v.literal('webster'),
            v.literal('wordnet'),
          ]),
        ),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        includeTags: v.optional(v.picklist(['false', 'true']), 'false'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordEtymologies: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordExamples: t.procedure
    .input(
      v.object({
        word: v.string(),
        includeDuplicates: v.optional(v.picklist(['false', 'true']), 'false'),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordFrequency: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        startYear: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1800,
        ),
        endYear: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          2012,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordHyphenation: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPhrases: t.procedure
    .input(
      v.object({
        word: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        wlmi: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPronunciations: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        typeFormat: v.optional(v.picklist(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA'])),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordRelatedWords: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        relationshipTypes: v.optional(
          v.picklist([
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
        limitPerRelationshipType: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordScrabbleScore: t.procedure.input(v.object({ word: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWordJsonWordTopExample: t.procedure
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
