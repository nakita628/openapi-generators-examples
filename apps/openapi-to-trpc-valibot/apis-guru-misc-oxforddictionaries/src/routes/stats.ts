import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NgramsResultSchema, StatsWordResultListSchema, StatsWordResultSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsFrequencyNgramsSourceLangCorpusNgramSize: t.procedure
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        'ngram-size': v.optional(v.string(), '2'),
        tokens: v.optional(v.string(), 'a word'),
        contains: v.optional(v.string()),
        punctuation: v.optional(v.string()),
        format: v.optional(v.string(), 'oup'),
        minFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minDocumentFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxDocumentFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        collate: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          100n,
        ),
      }),
    )
    .output(NgramsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsFrequencyWordSourceLang: t.procedure
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
      }),
    )
    .output(StatsWordResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsFrequencyWordsSourceLang: t.procedure
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
        grammaticalFeatures: v.optional(v.string()),
        sort: v.optional(v.string()),
        collate: v.optional(v.string()),
        minFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minNormalizedFrequency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        maxNormalizedFrequency: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          100n,
        ),
      }),
    )
    .output(StatsWordResultListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
