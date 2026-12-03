import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const rankEvalRouter = t.router({
  getRankEval: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        search_type: v.optional(TypesSearchTypeSchema),
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        metric_score: v.pipe(
          v.number(),
          v.description('The overall evaluation quality calculated by the defined metric'),
        ),
        details: v.pipe(
          v.record(v.string(), GlobalRankEvalRankEvalMetricDetailSchema),
          v.description(
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          ),
        ),
        failures: v.record(v.string(), v.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRankEval: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        search_type: v.optional(TypesSearchTypeSchema),
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        metric_score: v.pipe(
          v.number(),
          v.description('The overall evaluation quality calculated by the defined metric'),
        ),
        details: v.pipe(
          v.record(v.string(), GlobalRankEvalRankEvalMetricDetailSchema),
          v.description(
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          ),
        ),
        failures: v.record(v.string(), v.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
