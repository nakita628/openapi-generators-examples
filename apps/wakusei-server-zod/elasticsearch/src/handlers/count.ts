import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

export const getCount = os
  .route({
    method: 'GET',
    path: '/_count',
    tags: ['search'],
    summary: 'Count search results',
    description:
      'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      preference: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      stats: z
        .union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
          z.string(),
        ])
        .exactOptional(),
      terminate_after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      query: TypesQueryDslQueryContainerSchema.meta({
        description:
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCount = os
  .route({
    method: 'POST',
    path: '/_count',
    tags: ['search'],
    summary: 'Count search results',
    description:
      'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      preference: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      stats: z
        .union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
          z.string(),
        ])
        .exactOptional(),
      terminate_after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      query: TypesQueryDslQueryContainerSchema.meta({
        description:
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
