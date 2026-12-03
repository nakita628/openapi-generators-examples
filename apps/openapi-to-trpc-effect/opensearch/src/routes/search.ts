import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CommonAggregationsAggregationContainerSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndicesSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonScriptFieldSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSearchTypeSchema,
  CommonSlicedScrollSchema,
  CommonSortResultsSchema,
  CommonStringOrStringArraySchema,
  CommonSuggestModeSchema,
  CorePitDeletedPitSchema,
  CorePitPitDetailSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSearchResponseSchema,
  CoreSearchSearchResultSchema,
  CoreSearchSourceConfigParamSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  SearchPipelineCommonPhaseResultsProcessorSchema,
  SearchPipelineCommonRequestProcessorSchema,
  SearchPipelineCommonResponseProcessorSchema,
  SearchPipelineCommonSearchPipelineMapSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          batched_reduce_size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(512)),
          ),
          cancel_after_time_interval: Schema.optionalKey(CommonDurationSchema),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          from: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          }),
          index: Schema.optionalKey(CommonIndicesSchema),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          phase_took: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          request_cache: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          search_pipeline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Customizable sequence of processing stages applied to search queries.',
            }),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sort: Schema.optionalKey(CommonStringOrStringArraySchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          suggest_field: Schema.optionalKey(CommonFieldSchema),
          suggest_mode: Schema.optionalKey(CommonSuggestModeSchema),
          suggest_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          timeout: Schema.optionalKey(CommonDurationSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          track_total_hits: Schema.optionalKey(CoreSearchTrackHitsSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          verbose_pipeline: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, CommonAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
            }),
          ),
          aggs: Schema.optionalKey(
            Schema.Record(Schema.String, CommonAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
            }),
          ),
          collapse: Schema.optionalKey(CoreSearchFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(CoreSearchHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(
              Schema.Record(
                Schema.String,
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
            ).annotate({ description: 'Boosts the `_score` of documents from specified indexes.' }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            }),
          ),
          post_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            }),
          ),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          rescore: Schema.optionalKey(
            Schema.Union([CoreSearchRescoreSchema, Schema.Array(CoreSearchRescoreSchema)]).annotate(
              {
                description:
                  'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              },
            ),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, CommonScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(CommonSortResultsSchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(CommonQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(CoreSearchSuggesterSchema),
          pit: Schema.optionalKey(CoreSearchPointInTimeReferenceSchema),
          derived: Schema.optionalKey(Schema.Record(Schema.String, CommonDerivedFieldSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          batched_reduce_size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(512)),
          ),
          cancel_after_time_interval: Schema.optionalKey(CommonDurationSchema),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          from: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          }),
          index: Schema.optionalKey(CommonIndicesSchema),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          phase_took: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          request_cache: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          search_pipeline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Customizable sequence of processing stages applied to search queries.',
            }),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sort: Schema.optionalKey(CommonStringOrStringArraySchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          suggest_field: Schema.optionalKey(CommonFieldSchema),
          suggest_mode: Schema.optionalKey(CommonSuggestModeSchema),
          suggest_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          timeout: Schema.optionalKey(CommonDurationSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          track_total_hits: Schema.optionalKey(CoreSearchTrackHitsSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          verbose_pipeline: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, CommonAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
            }),
          ),
          aggs: Schema.optionalKey(
            Schema.Record(Schema.String, CommonAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
            }),
          ),
          collapse: Schema.optionalKey(CoreSearchFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(CoreSearchHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(
              Schema.Record(
                Schema.String,
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
            ).annotate({ description: 'Boosts the `_score` of documents from specified indexes.' }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            }),
          ),
          post_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            }),
          ),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          rescore: Schema.optionalKey(
            Schema.Union([CoreSearchRescoreSchema, Schema.Array(CoreSearchRescoreSchema)]).annotate(
              {
                description:
                  'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              },
            ),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, CommonScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(CommonSortResultsSchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(CommonQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(CoreSearchSuggesterSchema),
          pit: Schema.optionalKey(CoreSearchPointInTimeReferenceSchema),
          derived: Schema.optionalKey(Schema.Record(Schema.String, CommonDerivedFieldSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPipelineCommonSearchPipelineMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPipelineCommonSearchPipelineMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSearchPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          description: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          request_processors: Schema.optionalKey(
            Schema.Array(SearchPipelineCommonRequestProcessorSchema),
          ),
          response_processors: Schema.optionalKey(
            Schema.Array(SearchPipelineCommonResponseProcessorSchema),
          ),
          phase_results_processors: Schema.optionalKey(
            Schema.Array(SearchPipelineCommonPhaseResultsProcessorSchema),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPointInTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          pit_id: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pits: Schema.optionalKey(Schema.Array(CorePitDeletedPitSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPointInTimeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pits: Schema.optionalKey(Schema.Array(CorePitPitDetailSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPointInTimeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pits: Schema.optionalKey(Schema.Array(CorePitDeletedPitSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          scroll: Schema.optionalKey(CommonDurationSchema),
          scroll_id: Schema.optionalKey(CommonScrollIdSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          scroll: Schema.optionalKey(CommonDurationSchema),
          scroll_id: Schema.optionalKey(CommonScrollIdSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll_id: Schema.optionalKey(CommonScrollIdsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          succeeded: Schema.Boolean,
          num_freed: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: CommonScrollIdSchema,
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          scroll: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: CommonScrollIdSchema,
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          scroll: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreSearchSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: CommonScrollIdsSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          succeeded: Schema.Boolean,
          num_freed: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          phase_took: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          profile: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          search_pipeline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Customizable sequence of processing stages applied to search queries.',
            }),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          id: Schema.optionalKey(CommonIdSchema),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CoreSearchSearchResultSchema
          const M1 = Schema.Struct({
            status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          phase_took: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          profile: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          search_pipeline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Customizable sequence of processing stages applied to search queries.',
            }),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          id: Schema.optionalKey(CommonIdSchema),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CoreSearchSearchResultSchema
          const M1 = Schema.Struct({
            status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
