import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NgramsResultSchema, StatsWordResultListSchema, StatsWordResultSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsFrequencyNgramsSourceLangCorpusNgramSize: t.procedure
    .input(
      z.object({
        source_lang: z.string().default('en'),
        corpus: z.string().default('nmc'),
        'ngram-size': z.string().default('2'),
        tokens: z.string().default('a word').exactOptional(),
        contains: z.string().exactOptional(),
        punctuation: z.string().exactOptional(),
        format: z.string().default('oup').exactOptional(),
        minFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        minDocumentFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxDocumentFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        collate: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(100n)
          .exactOptional(),
      }),
    )
    .output(NgramsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsFrequencyWordSourceLang: t.procedure
    .input(
      z.object({
        source_lang: z.string().default('en'),
        corpus: z.string().default('nmc').exactOptional(),
        wordform: z.string().exactOptional(),
        trueCase: z.string().exactOptional(),
        lemma: z.string().default('test').exactOptional(),
        lexicalCategory: z.string().exactOptional(),
      }),
    )
    .output(StatsWordResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsFrequencyWordsSourceLang: t.procedure
    .input(
      z.object({
        source_lang: z.string().default('en'),
        corpus: z.string().default('nmc').exactOptional(),
        wordform: z.string().exactOptional(),
        trueCase: z.string().exactOptional(),
        lemma: z.string().default('test').exactOptional(),
        lexicalCategory: z.string().exactOptional(),
        grammaticalFeatures: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        collate: z.string().exactOptional(),
        minFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxFrequency: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        minNormalizedFrequency: z.float32().exactOptional(),
        maxNormalizedFrequency: z.float32().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(100n)
          .exactOptional(),
      }),
    )
    .output(StatsWordResultListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
