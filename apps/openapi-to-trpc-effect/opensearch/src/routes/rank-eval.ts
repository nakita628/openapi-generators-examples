import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          requests: Schema.Array(CoreRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(CoreRankEvalRankEvalMetricSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric_score: Schema.Number.annotate({
            description: 'The overall evaluation quality calculated by the defined metric',
          }),
          details: Schema.Record(Schema.String, CoreRankEvalRankEvalMetricDetailSchema).annotate({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
          failures: Schema.Unknown,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRankEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          requests: Schema.Array(CoreRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(CoreRankEvalRankEvalMetricSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric_score: Schema.Number.annotate({
            description: 'The overall evaluation quality calculated by the defined metric',
          }),
          details: Schema.Record(Schema.String, CoreRankEvalRankEvalMetricDetailSchema).annotate({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
          failures: Schema.Unknown,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
