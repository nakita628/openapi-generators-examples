import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

export const getRankEval = os
  .route({
    method: 'GET',
    path: '/_rank_eval',
    tags: ['search'],
    summary: 'Evaluate ranked search results',
    description:
      'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      requests: z
        .array(GlobalRankEvalRankEvalRequestItemSchema)
        .meta({
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
      metric: GlobalRankEvalRankEvalMetricSchema.meta({
        description: 'Definition of the evaluation metric to calculate.',
      }).exactOptional(),
      templates: z
        .array(GlobalRankEvalRankEvalTemplateSchema)
        .meta({
          description:
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      metric_score: z
        .number()
        .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
      details: z
        .record(z.string(), GlobalRankEvalRankEvalMetricDetailSchema)
        .meta({
          description:
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        }),
      failures: z.record(z.string(), z.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRankEval = os
  .route({
    method: 'POST',
    path: '/_rank_eval',
    tags: ['search'],
    summary: 'Evaluate ranked search results',
    description:
      'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      requests: z
        .array(GlobalRankEvalRankEvalRequestItemSchema)
        .meta({
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
      metric: GlobalRankEvalRankEvalMetricSchema.meta({
        description: 'Definition of the evaluation metric to calculate.',
      }).exactOptional(),
      templates: z
        .array(GlobalRankEvalRankEvalTemplateSchema)
        .meta({
          description:
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      metric_score: z
        .number()
        .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
      details: z
        .record(z.string(), GlobalRankEvalRankEvalMetricDetailSchema)
        .meta({
          description:
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        }),
      failures: z.record(z.string(), z.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
