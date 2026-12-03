import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const rankEvalRouter = t.router({
  getRankEval: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        requests: v.pipe(
          v.array(CoreRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(CoreRankEvalRankEvalMetricSchema),
      }),
    )
    .output(
      v.object({
        metric_score: v.pipe(
          v.number(),
          v.description('The overall evaluation quality calculated by the defined metric'),
        ),
        details: v.pipe(
          v.record(v.string(), CoreRankEvalRankEvalMetricDetailSchema),
          v.description(
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          ),
        ),
        failures: v.any(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRankEval: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        requests: v.pipe(
          v.array(CoreRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(CoreRankEvalRankEvalMetricSchema),
      }),
    )
    .output(
      v.object({
        metric_score: v.pipe(
          v.number(),
          v.description('The overall evaluation quality calculated by the defined metric'),
        ),
        details: v.pipe(
          v.record(v.string(), CoreRankEvalRankEvalMetricDetailSchema),
          v.description(
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          ),
        ),
        failures: v.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
