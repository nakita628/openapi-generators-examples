import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchMetricNames: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()).exactOptional(),
        'search[]': z.array(z.string()).exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.boolean().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.boolean().exactOptional(),
        cursor: z.string().exactOptional(),
        include_metadata: z.boolean().exactOptional(),
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
        batch_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchMetricNames: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchLabelNames: t.procedure
    .input(
      z.object({
        'match[]': z.array(z.string()).exactOptional(),
        'search[]': z.array(z.string()).exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.boolean().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.boolean().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
        batch_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchLabelNames: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchLabelValues: t.procedure
    .input(
      z.object({
        label: z.string().exactOptional(),
        'match[]': z.array(z.string()).exactOptional(),
        'search[]': z.array(z.string()).exactOptional(),
        search_expr: z.string().exactOptional(),
        fuzz_threshold: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fuzz_alg: z
          .enum(['subsequence', 'jarowinkler'])
          .meta({ examples: ['subsequence'] })
          .exactOptional(),
        case_sensitive: z.boolean().exactOptional(),
        sort_by: z
          .enum(['alpha', 'score'])
          .meta({ examples: ['alpha'] })
          .exactOptional(),
        sort_dir: z
          .enum(['asc', 'dsc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        include_score: z.boolean().exactOptional(),
        cursor: z.string().exactOptional(),
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
        batch_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .default(100n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchLabelValues: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
