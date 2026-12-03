import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        all_shards: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        rewrite: v.optional(v.boolean(), false),
        q: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(TypesShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidateQuery: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        all_shards: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        rewrite: v.optional(v.boolean(), false),
        q: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(TypesShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
