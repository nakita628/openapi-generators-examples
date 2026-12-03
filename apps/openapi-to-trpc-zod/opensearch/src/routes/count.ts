import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const countRouter = t.router({
  getCount: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        min_score: z.float32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z.int32().exactOptional(),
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
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        min_score: z.float32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z.int32().exactOptional(),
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
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
