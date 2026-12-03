import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        all_shards: z.boolean().exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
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
        all_shards: z.boolean().exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
