import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
} from '../components'

export const getValidateQuery = os
  .route({
    method: 'GET',
    path: '/_validate/query',
    description: 'Allows a user to validate a potentially expensive query without executing it.',
  })
  .input(
    z.object({
      all_shards: z.stringbool().exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      rewrite: z.stringbool().exactOptional(),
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
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: CommonShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postValidateQuery = os
  .route({
    method: 'POST',
    path: '/_validate/query',
    description: 'Allows a user to validate a potentially expensive query without executing it.',
  })
  .input(
    z.object({
      all_shards: z.stringbool().exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      rewrite: z.stringbool().exactOptional(),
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
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: CommonShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
