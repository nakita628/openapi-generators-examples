import { os } from '@orpc/server'
import * as z from 'zod'

export const getWordsJsonRandomWord = os
  .route({
    method: 'GET',
    path: '/words.json/randomWord',
    tags: ['words'],
    summary: 'Returns a single random WordObject',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      hasDictionaryDef: z.string().default('true').exactOptional(),
      includePartOfSpeech: z.string().exactOptional(),
      excludePartOfSpeech: z.string().exactOptional(),
      minCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      maxDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      maxLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordsJsonRandomWords = os
  .route({
    method: 'GET',
    path: '/words.json/randomWords',
    tags: ['words'],
    summary: 'Returns an array of random WordObjects',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      hasDictionaryDef: z.string().default('true').exactOptional(),
      includePartOfSpeech: z.string().exactOptional(),
      excludePartOfSpeech: z.string().exactOptional(),
      minCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      maxDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      maxLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      sortBy: z.enum(['alpha', 'count']).exactOptional(),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordsJsonReverseDictionary = os
  .route({
    method: 'GET',
    path: '/words.json/reverseDictionary',
    tags: ['words'],
    summary: 'Reverse dictionary search',
    successDescription: 'No response was specified',
  })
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
      minCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      maxCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      maxLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      expandTerms: z.string().exactOptional(),
      includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
      sortBy: z.enum(['alpha', 'count']).exactOptional(),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      skip: z.string().default('0').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordsJsonSearchQuery = os
  .route({
    method: 'GET',
    path: '/words.json/search/{query}',
    tags: ['words'],
    summary: 'Searches words',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      query: z.string(),
      allowRegex: z.string().default('false').exactOptional(),
      caseSensitive: z.string().default('true').exactOptional(),
      includePartOfSpeech: z.string().exactOptional(),
      excludePartOfSpeech: z.string().exactOptional(),
      minCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      maxCorpusCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      maxDictionaryCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      minLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      maxLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(-1)
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordsJsonWordOfTheDay = os
  .route({
    method: 'GET',
    path: '/words.json/wordOfTheDay',
    tags: ['words'],
    summary: 'Returns a specific WordOfTheDay',
    successDescription: 'No response was specified',
  })
  .input(z.object({ date: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
