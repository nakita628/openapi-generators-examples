import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesValidateQueryIndicesValidationExplanationSchema,
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

export const getValidateQuery = os
  .route({
    method: 'GET',
    path: '/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      all_shards: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      rewrite: z.stringbool().default(false).exactOptional(),
      q: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      query: TypesQueryDslQueryContainerSchema.meta({
        description: 'Query in the Lucene query string syntax.',
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: TypesShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postValidateQuery = os
  .route({
    method: 'POST',
    path: '/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      all_shards: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      rewrite: z.stringbool().default(false).exactOptional(),
      q: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      query: TypesQueryDslQueryContainerSchema.meta({
        description: 'Query in the Lucene query string syntax.',
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: TypesShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
