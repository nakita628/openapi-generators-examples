import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        min_score: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        terminate_after: z.number().exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        min_score: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        terminate_after: z.number().exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
