import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
