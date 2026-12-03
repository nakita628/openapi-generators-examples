import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const wordJsonRouter = t.router({
  getWordJsonWordAudio: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordDefinitions: t.procedure
    .input(
      z.object({
        word: z.string(),
        limit: z.int32().default(200).exactOptional(),
        partOfSpeech: z
          .enum([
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
          ])
          .exactOptional(),
        includeRelated: z.string().default('false').exactOptional(),
        sourceDictionaries: z
          .union([
            z.literal('all'),
            z.literal('ahd-5'),
            z.literal('century'),
            z.literal('wiktionary'),
            z.literal('webster'),
            z.literal('wordnet'),
          ])
          .exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordEtymologies: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordExamples: t.procedure
    .input(
      z.object({
        word: z.string(),
        includeDuplicates: z.enum(['false', 'true']).default('false').exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        limit: z.int32().default(5).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordFrequency: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        startYear: z.int32().default(1800).exactOptional(),
        endYear: z.int32().default(2012).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordHyphenation: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPhrases: t.procedure
    .input(
      z.object({
        word: z.string(),
        limit: z.int32().default(5).exactOptional(),
        wlmi: z.int32().default(0).exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPronunciations: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        typeFormat: z.enum(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA']).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordRelatedWords: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        relationshipTypes: z
          .enum([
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
          ])
          .exactOptional(),
        limitPerRelationshipType: z.int32().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordScrabbleScore: t.procedure.input(z.object({ word: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWordJsonWordTopExample: t.procedure
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
