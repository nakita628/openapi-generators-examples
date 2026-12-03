import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
} from '../components'

export const getRankEval = os
  .route({
    method: 'GET',
    path: '/_rank_eval',
    description:
      'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
  })
  .input(
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search_type: v.optional(CommonSearchTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRankEval = os
  .route({
    method: 'POST',
    path: '/_rank_eval',
    description:
      'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
  })
  .input(
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search_type: v.optional(CommonSearchTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
