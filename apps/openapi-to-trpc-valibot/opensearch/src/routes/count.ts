import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        min_score: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
        terminated_early: v.optional(v.boolean()),
        count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        min_score: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
        terminated_early: v.optional(v.boolean()),
        count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
