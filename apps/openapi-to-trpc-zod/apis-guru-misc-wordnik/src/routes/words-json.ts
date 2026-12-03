import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const wordsJsonRouter = t.router({
  getWordsJsonRandomWord: t.procedure
    .input(
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z.int32().default(0).exactOptional(),
        maxCorpusCount: z.int32().default(-1).exactOptional(),
        minDictionaryCount: z.int32().default(1).exactOptional(),
        maxDictionaryCount: z.int32().default(-1).exactOptional(),
        minLength: z.int32().default(5).exactOptional(),
        maxLength: z.int32().default(-1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonRandomWords: t.procedure
    .input(
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z.int32().default(0).exactOptional(),
        maxCorpusCount: z.int32().default(-1).exactOptional(),
        minDictionaryCount: z.int32().default(1).exactOptional(),
        maxDictionaryCount: z.int32().default(-1).exactOptional(),
        minLength: z.int32().default(5).exactOptional(),
        maxLength: z.int32().default(-1).exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        limit: z.int32().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonReverseDictionary: t.procedure
    .input(
      z.object({
        query: z.string(),
        findSenseForWord: z.string().exactOptional(),
        includeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        excludeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z.int32().default(5).exactOptional(),
        maxCorpusCount: z.int32().default(-1).exactOptional(),
        minLength: z.int32().default(1).exactOptional(),
        maxLength: z.int32().default(-1).exactOptional(),
        expandTerms: z.string().exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        skip: z.string().default('0').exactOptional(),
        limit: z.int32().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonSearchQuery: t.procedure
    .input(
      z.object({
        allowRegex: z.string().default('false').exactOptional(),
        query: z.string(),
        caseSensitive: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z.int32().default(5).exactOptional(),
        maxCorpusCount: z.int32().default(-1).exactOptional(),
        minDictionaryCount: z.int32().default(1).exactOptional(),
        maxDictionaryCount: z.int32().default(-1).exactOptional(),
        minLength: z.int32().default(1).exactOptional(),
        maxLength: z.int32().default(-1).exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        limit: z.int32().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonWordOfTheDay: t.procedure
    .input(z.object({ date: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
