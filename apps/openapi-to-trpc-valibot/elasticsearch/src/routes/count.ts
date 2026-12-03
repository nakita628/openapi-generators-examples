import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const countRouter = t.router({
  getCount: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        min_score: v.optional(v.number()),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        terminate_after: v.optional(v.number()),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        min_score: v.optional(v.number()),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        terminate_after: v.optional(v.number()),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
