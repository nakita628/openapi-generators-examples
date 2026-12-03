import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          requests: Schema.Array(GlobalRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(
            GlobalRankEvalRankEvalMetricSchema.annotate({
              description: 'Definition of the evaluation metric to calculate.',
            }),
          ),
          templates: Schema.optionalKey(
            Schema.Array(GlobalRankEvalRankEvalTemplateSchema).annotate({
              description:
                "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric_score: Schema.Number.annotate({
            description: 'The overall evaluation quality calculated by the defined metric',
          }),
          details: Schema.Record(Schema.String, GlobalRankEvalRankEvalMetricDetailSchema).annotate({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
          failures: Schema.Record(Schema.String, Schema.Struct({})),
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
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          requests: Schema.Array(GlobalRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(
            GlobalRankEvalRankEvalMetricSchema.annotate({
              description: 'Definition of the evaluation metric to calculate.',
            }),
          ),
          templates: Schema.optionalKey(
            Schema.Array(GlobalRankEvalRankEvalTemplateSchema).annotate({
              description:
                "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric_score: Schema.Number.annotate({
            description: 'The overall evaluation quality calculated by the defined metric',
          }),
          details: Schema.Record(Schema.String, GlobalRankEvalRankEvalMetricDetailSchema).annotate({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
          failures: Schema.Record(Schema.String, Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
