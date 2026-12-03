import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesValidateQueryIndicesValidationExplanationSchema,
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateQuery: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        all_shards: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        rewrite: z.boolean().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: TypesShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidateQuery: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        all_shards: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        rewrite: z.boolean().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: TypesShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
