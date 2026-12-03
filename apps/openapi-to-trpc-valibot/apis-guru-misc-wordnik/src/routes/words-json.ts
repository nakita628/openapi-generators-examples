import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const wordsJsonRouter = t.router({
  getWordsJsonRandomWord: t.procedure
    .input(
      v.object({
        hasDictionaryDef: v.optional(v.string(), 'true'),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        maxDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        maxLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonRandomWords: t.procedure
    .input(
      v.object({
        hasDictionaryDef: v.optional(v.string(), 'true'),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        maxDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        maxLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        sortBy: v.optional(v.picklist(['alpha', 'count'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonReverseDictionary: t.procedure
    .input(
      v.object({
        query: v.string(),
        findSenseForWord: v.optional(v.string()),
        includeSourceDictionaries: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        excludeSourceDictionaries: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        maxCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        maxLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        expandTerms: v.optional(v.string()),
        includeTags: v.optional(v.picklist(['false', 'true']), 'false'),
        sortBy: v.optional(v.picklist(['alpha', 'count'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        skip: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonSearchQuery: t.procedure
    .input(
      v.object({
        allowRegex: v.optional(v.string(), 'false'),
        query: v.string(),
        caseSensitive: v.optional(v.string(), 'true'),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        maxCorpusCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        maxDictionaryCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        minLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        maxLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonWordOfTheDay: t.procedure
    .input(v.partial(v.object({ date: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
