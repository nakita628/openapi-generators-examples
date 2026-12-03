import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      requests: z
        .array(CoreRankEvalRankEvalRequestItemSchema)
        .meta({
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
      metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      metric_score: z
        .number()
        .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
      details: z
        .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
        .meta({
          description:
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        }),
      failures: z.any(),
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
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      requests: z
        .array(CoreRankEvalRankEvalRequestItemSchema)
        .meta({
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
      metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      metric_score: z
        .number()
        .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
      details: z
        .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
        .meta({
          description:
            'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        }),
      failures: z.any(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
