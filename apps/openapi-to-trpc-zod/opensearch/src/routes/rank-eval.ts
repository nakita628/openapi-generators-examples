import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRankEval: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
