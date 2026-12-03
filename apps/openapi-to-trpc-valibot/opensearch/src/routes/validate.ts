import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
} from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateQuery: t.procedure
    .input(
      v.object({
        all_shards: v.optional(v.boolean()),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        q: v.optional(v.string()),
        rewrite: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(CommonShardStatisticsSchema),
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
        all_shards: v.optional(v.boolean()),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        q: v.optional(v.string()),
        rewrite: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(CommonShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
