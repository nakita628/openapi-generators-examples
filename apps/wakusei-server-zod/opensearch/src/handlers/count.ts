import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
} from '../components'

export const getCount = os
  .route({
    method: 'GET',
    path: '/_count',
    description: 'Returns number of documents matching a query.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      terminated_early: z.boolean().exactOptional(),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      _shards: CommonShardStatisticsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCount = os
  .route({
    method: 'POST',
    path: '/_count',
    description: 'Returns number of documents matching a query.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      terminated_early: z.boolean().exactOptional(),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      _shards: CommonShardStatisticsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
