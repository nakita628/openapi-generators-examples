import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_type?': TypesSearchTypeSchema,
      requests: type(GlobalRankEvalRankEvalRequestItemSchema)
        .array()
        .describe('A set of typical search requests, together with their provided ratings.'),
      'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
        'Definition of the evaluation metric to calculate.',
      ),
      'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
        .array()
        .describe(
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
        ),
    }),
  )
  .output(
    type({
      metric_score: type('number').describe(
        'The overall evaluation quality calculated by the defined metric',
      ),
      details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
      ),
      failures: type({ '[string]': type({}) }),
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_type?': TypesSearchTypeSchema,
      requests: type(GlobalRankEvalRankEvalRequestItemSchema)
        .array()
        .describe('A set of typical search requests, together with their provided ratings.'),
      'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
        'Definition of the evaluation metric to calculate.',
      ),
      'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
        .array()
        .describe(
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
        ),
    }),
  )
  .output(
    type({
      metric_score: type('number').describe(
        'The overall evaluation quality calculated by the defined metric',
      ),
      details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
      ),
      failures: type({ '[string]': type({}) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
