import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  CcrFollowInfoFollowerIndexSchema,
  CcrTypesFollowIndexStatsSchema,
  EqlSearchResultPositionSchema,
  EqlTypesEqlSearchResponseBaseSchema,
  FleetTypesCheckpointSchema,
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
  GlobalExplainExplanationDetailSchema,
  GlobalFieldCapsFieldCapabilitySchema,
  GlobalGetGetResultSchema,
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchResponseItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  GlobalSearchMvtTypesCoordinateSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  GlobalSearchMvtTypesZoomLevelSchema,
  GlobalSearchResponseBodySchema,
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermVectorSchema,
  GlobalUpdateUpdateWriteResponseBaseSchema,
  GraphTypesConnectionSchema,
  GraphTypesExploreControlsSchema,
  GraphTypesHopSchema,
  GraphTypesVertexDefinitionSchema,
  GraphTypesVertexSchema,
  IlmExplainLifecycleLifecycleExplainSchema,
  IndicesAddBlockAddIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
  IndicesFieldUsageStatsFieldsUsageBodySchema,
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  IndicesGetAliasTypesIndexAliasesSchema,
  IndicesGetFeaturesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  IndicesRemoveBlockRemoveIndicesBlockStatusSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesTypesAliasSchema,
  IndicesTypesAliasesResponseBodySchema,
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexStateSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
  IndicesTypesIndicesBlockOptionsSchema,
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
  IndicesTypesSamplingMethodSchema,
  IndicesTypesSettingsAnalyzeSchema,
  IndicesTypesSettingsHighlightSchema,
  IndicesTypesSettingsQueryStringSchema,
  IndicesTypesSettingsSearchSchema,
  IndicesTypesSettingsSimilaritySchema,
  IndicesTypesSoftDeletesSchema,
  IndicesTypesStorageSchema,
  IndicesTypesTranslogSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  MigrationDeprecationsDeprecationSchema,
  RollupGetRollupIndexCapsIndexCapabilitiesSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SpecUtilsNullValueSchema,
  SpecUtilsStringifiedEpochTimeUnitMillisSchema,
  SpecUtilsStringifiedintegerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesByteSizeSchema,
  TypesClusterStatisticsSchema,
  TypesCommonStatsFlagsSchema,
  TypesConflictsSchema,
  TypesDateTimeSchema,
  TypesDurationLargeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesElasticsearchVersionInfoSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexAliasSchema,
  TypesIndexNameSchema,
  TypesIndicesResponseBaseSchema,
  TypesIndicesSchema,
  TypesInlineGetSchema,
  TypesKnnSearchSchema,
  TypesLevelSchema,
  TypesMapboxVectorTilesSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeShardSchema,
  TypesOpTypeSchema,
  TypesPipelineNameSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRefreshSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesSearchTypeSchema,
  TypesSequenceNumberSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesShardsOperationResponseBaseSchema,
  TypesSlicedScrollSchema,
  TypesSlicesSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesSuggestModeSchema,
  TypesTaskIdSchema,
  TypesUintSchema,
  TypesUuidSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
  TypesWaitForActiveShardsSchema,
  TypesWriteResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIndexAsyncSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          wait_for_completion_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ),
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          request_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.optionalKey(Schema.Boolean),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Schema.optionalKey(GlobalSearchTypesFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(GlobalSearchTypesHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the _score of documents from specified indices.',
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'Defines the approximate kNN search to run.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(TypesSortResultsSchema),
          slice: Schema.optionalKey(TypesSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(GlobalSearchTypesSuggesterSchema),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          list_executed_pipelines: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Array(
            Schema.Union([
              GlobalBulkOperationContainerSchema,
              GlobalBulkUpdateActionSchema,
              Schema.Struct({}),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.Boolean.annotate({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
          items: Schema.Array(Schema.Record(Schema.String, GlobalBulkResponseItemSchema)).annotate({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
          took: Schema.Number.annotate({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
          ingest_took: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          list_executed_pipelines: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Array(
            Schema.Union([
              GlobalBulkOperationContainerSchema,
              GlobalBulkUpdateActionSchema,
              Schema.Struct({}),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.Boolean.annotate({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
          items: Schema.Array(Schema.Record(Schema.String, GlobalBulkResponseItemSchema)).annotate({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
          took: Schema.Number.annotate({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
          ingest_took: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCcrFollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('0')),
          ),
          data_stream_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
            }),
          ),
          leader_index: TypesIndexNameSchema.annotate({
            description: 'The name of the index in the leader cluster to follow.',
          }),
          max_outstanding_read_requests: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximum number of outstanding reads requests from the remote cluster.',
            }),
          ),
          max_outstanding_write_requests: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The maximum number of outstanding write requests on the follower.',
            }),
          ),
          max_read_request_operation_count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximum number of operations to pull per read from the remote cluster.',
            }),
          ),
          max_read_request_size: Schema.optionalKey(
            TypesByteSizeSchema.annotate({
              description:
                'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
            }),
          ),
          max_retry_delay: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
            }),
          ),
          max_write_buffer_count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
            }),
          ),
          max_write_buffer_size: Schema.optionalKey(
            TypesByteSizeSchema.annotate({
              description:
                'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
            }),
          ),
          max_write_request_operation_count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximum number of operations per bulk write request executed on the follower.',
            }),
          ),
          max_write_request_size: Schema.optionalKey(
            TypesByteSizeSchema.annotate({
              description:
                'The maximum total bytes of operations per bulk write request executed on the follower.',
            }),
          ),
          read_poll_timeout: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
            }),
          ),
          remote_cluster: Schema.String.annotate({
            description: 'The remote cluster containing the leader index.',
          }),
          settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Settings to override from the leader index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_index_created: Schema.Boolean,
          follow_index_shards_acked: Schema.Boolean,
          index_following_started: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ follower_indices: Schema.Array(CcrFollowInfoFollowerIndexSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Array(CcrTypesFollowIndexStatsSchema).annotate({
            description: 'An array of follower index statistics.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrForgetFollower: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          follower_cluster: Schema.optionalKey(Schema.String),
          follower_index: Schema.optionalKey(TypesIndexNameSchema),
          follower_index_uuid: Schema.optionalKey(TypesUuidSchema),
          leader_remote_cluster: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ _shards: TypesShardStatisticsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrPauseFollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrResumeFollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          max_outstanding_read_requests: Schema.optionalKey(Schema.Number),
          max_outstanding_write_requests: Schema.optionalKey(Schema.Number),
          max_read_request_operation_count: Schema.optionalKey(Schema.Number),
          max_read_request_size: Schema.optionalKey(Schema.String),
          max_retry_delay: Schema.optionalKey(TypesDurationSchema),
          max_write_buffer_count: Schema.optionalKey(Schema.Number),
          max_write_buffer_size: Schema.optionalKey(Schema.String),
          max_write_request_operation_count: Schema.optionalKey(Schema.Number),
          max_write_request_size: Schema.optionalKey(Schema.String),
          read_poll_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrUnfollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_score: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          terminate_after: Schema.optionalKey(Schema.Number),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, _shards: TypesShardStatisticsSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_score: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          terminate_after: Schema.optionalKey(Schema.Number),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, _shards: TypesShardStatisticsSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_exclude_vectors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalGetGetResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          op_type: Schema.optionalKey(TypesOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          op_type: Schema.optionalKey(TypesOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          conflicts: TypesConflictsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('abort'))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_docs: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          request_cache: Schema.optionalKey(Schema.Boolean),
          requests_per_second: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          q: Schema.optionalKey(Schema.String),
          scroll: Schema.optionalKey(TypesDurationSchema),
          scroll_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          search_timeout: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          slices: TypesSlicesSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(Schema.Boolean),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The documents to delete specified with Query DSL.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Slice the request manually using the provided slice ID and total number of slices.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batches: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of scroll responses pulled back by the delete by query.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully deleted.',
            }),
          ),
          failures: Schema.optionalKey(
            Schema.Array(TypesBulkByPaginatedSearchFailureSchema).annotate({
              description:
                'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
            }),
          ),
          noops: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
            }),
          ),
          requests_per_second: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of requests per second effectively run during the delete by query.',
            }),
          ),
          retries: Schema.optionalKey(
            TypesRetriesSchema.annotate({
              description:
                'The number of retries attempted by delete by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
            }),
          ),
          slice_id: Schema.optionalKey(Schema.Number),
          slices: Schema.optionalKey(
            Schema.Array(TypesReindexStatusSchema).annotate({
              description: 'Status of each slice if the delete by query was sliced',
            }),
          ),
          task: Schema.optionalKey(TypesTaskIdSchema),
          throttled: Schema.optionalKey(TypesDurationSchema),
          throttled_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'The number of milliseconds the request slept to conform to `requests_per_second`.',
            }),
          ),
          throttled_until: Schema.optionalKey(TypesDurationSchema),
          throttled_until_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'This field should always be equal to zero in a `_delete_by_query` response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
            }),
          ),
          timed_out: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, some requests run during the delete by query operation timed out.',
            }),
          ),
          took: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description: 'The number of milliseconds from start to end of the whole operation.',
            }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully processed.',
            }),
          ),
          version_conflicts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of version conflicts that the delete by query hit.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexEqlSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          allow_partial_sequence_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ignore_unavailable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
          query: Schema.String.annotate({ description: 'EQL query you wish to run.' }),
          case_sensitive: Schema.optionalKey(Schema.Boolean),
          event_category_field: TypesFieldSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('event.category')),
          ).annotate({
            description:
              'Field containing the event classification, such as process, file, or network.',
          }),
          tiebreaker_field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description: 'Field used to sort hits with the same timestamp in ascending order',
            }),
          ),
          timestamp_field: TypesFieldSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('@timestamp')),
          ).annotate({ description: 'Field containing event timestamp.' }),
          fetch_size: TypesUintSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ).annotate({
            description: 'Maximum number of events to search at a time for sequence queries.',
          }),
          filter: Schema.optionalKey(
            Schema.Union([
              TypesQueryDslQueryContainerSchema,
              Schema.Array(TypesQueryDslQueryContainerSchema),
            ]).annotate({
              description:
                'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            }),
          ),
          size: Schema.optionalKey(
            TypesUintSchema.annotate({
              description:
                'For basic queries, the maximum number of matching events to return. Defaults to 10',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Union([
              TypesQueryDslFieldAndFormatSchema,
              Schema.Array(TypesQueryDslFieldAndFormatSchema),
            ]).annotate({
              description:
                'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            }),
          ),
          result_position: EqlSearchResultPositionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('tail')),
          ),
          runtime_mappings: Schema.optionalKey(TypesMappingRuntimeFieldsSchema),
          max_samples_per_key: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EqlTypesEqlSearchResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexEqlSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          allow_partial_sequence_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ignore_unavailable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
          query: Schema.String.annotate({ description: 'EQL query you wish to run.' }),
          case_sensitive: Schema.optionalKey(Schema.Boolean),
          event_category_field: TypesFieldSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('event.category')),
          ).annotate({
            description:
              'Field containing the event classification, such as process, file, or network.',
          }),
          tiebreaker_field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description: 'Field used to sort hits with the same timestamp in ascending order',
            }),
          ),
          timestamp_field: TypesFieldSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('@timestamp')),
          ).annotate({ description: 'Field containing event timestamp.' }),
          fetch_size: TypesUintSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ).annotate({
            description: 'Maximum number of events to search at a time for sequence queries.',
          }),
          filter: Schema.optionalKey(
            Schema.Union([
              TypesQueryDslQueryContainerSchema,
              Schema.Array(TypesQueryDslQueryContainerSchema),
            ]).annotate({
              description:
                'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            }),
          ),
          size: Schema.optionalKey(
            TypesUintSchema.annotate({
              description:
                'For basic queries, the maximum number of matching events to return. Defaults to 10',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Union([
              TypesQueryDslFieldAndFormatSchema,
              Schema.Array(TypesQueryDslFieldAndFormatSchema),
            ]).annotate({
              description:
                'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            }),
          ),
          result_position: EqlSearchResultPositionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('tail')),
          ),
          runtime_mappings: Schema.optionalKey(TypesMappingRuntimeFieldsSchema),
          max_samples_per_key: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EqlTypesEqlSearchResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _index: TypesIndexNameSchema,
          _id: TypesIdSchema,
          matched: Schema.Boolean,
          explanation: Schema.optionalKey(GlobalExplainExplanationDetailSchema),
          get: Schema.optionalKey(TypesInlineGetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _index: TypesIndexNameSchema,
          _id: TypesIdSchema,
          matched: Schema.Boolean,
          explanation: Schema.optionalKey(GlobalExplainExplanationDetailSchema),
          get: Schema.optionalKey(TypesInlineGetSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fields: Schema.optionalKey(TypesFieldsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_empty_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: TypesIndicesSchema.annotate({
            description:
              'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          }),
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, GlobalFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fields: Schema.optionalKey(TypesFieldsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_empty_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: TypesIndicesSchema.annotate({
            description:
              'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          }),
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, GlobalFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetGlobalCheckpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([TypesIndexNameSchema, TypesIndexAliasSchema]),
          wait_for_advance: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          wait_for_index: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          checkpoints: Schema.Array(FleetTypesCheckpointSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_checkpoints: Schema.Array(FleetTypesCheckpointSchema),
          timed_out: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([TypesIndexNameSchema, TypesIndexAliasSchema]),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: Schema.optionalKey(TypesExpandWildcardsSchema),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          wait_for_checkpoints: Schema.Array(FleetTypesCheckpointSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          allow_partial_search_results: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMsearchResponseItemSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([TypesIndexNameSchema, TypesIndexAliasSchema]),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: Schema.optionalKey(TypesExpandWildcardsSchema),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          wait_for_checkpoints: Schema.Array(FleetTypesCheckpointSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          allow_partial_search_results: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMsearchResponseItemSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([TypesIndexNameSchema, TypesIndexAliasSchema]),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.optionalKey(Schema.Boolean),
          batched_reduce_size: Schema.optionalKey(Schema.Number),
          ccs_minimize_roundtrips: Schema.optionalKey(Schema.Boolean),
          default_operator: Schema.optionalKey(TypesQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: Schema.optionalKey(TypesExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: Schema.optionalKey(TypesSuggestModeSchema),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number),
          from: Schema.optionalKey(Schema.Number),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          wait_for_checkpoints: Schema.Array(FleetTypesCheckpointSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          wait_for_checkpoints_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          allow_partial_search_results: Schema.optionalKey(Schema.Boolean),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Schema.optionalKey(GlobalSearchTypesFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(GlobalSearchTypesHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the _score of documents from specified indices.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(TypesSortResultsSchema),
          slice: Schema.optionalKey(TypesSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(GlobalSearchTypesSuggesterSchema),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([TypesIndexNameSchema, TypesIndexAliasSchema]),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.optionalKey(Schema.Boolean),
          batched_reduce_size: Schema.optionalKey(Schema.Number),
          ccs_minimize_roundtrips: Schema.optionalKey(Schema.Boolean),
          default_operator: Schema.optionalKey(TypesQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: Schema.optionalKey(TypesExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: Schema.optionalKey(TypesSuggestModeSchema),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number),
          from: Schema.optionalKey(Schema.Number),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          wait_for_checkpoints: Schema.Array(FleetTypesCheckpointSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          wait_for_checkpoints_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          allow_partial_search_results: Schema.optionalKey(Schema.Boolean),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Schema.optionalKey(GlobalSearchTypesFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(GlobalSearchTypesHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the _score of documents from specified indices.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(TypesSortResultsSchema),
          slice: Schema.optionalKey(TypesSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(GlobalSearchTypesSuggesterSchema),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexGraphExplore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: Schema.optionalKey(TypesDurationSchema),
          connections: Schema.optionalKey(
            GraphTypesHopSchema.annotate({
              description:
                'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            }),
          ),
          controls: Schema.optionalKey(
            GraphTypesExploreControlsSchema.annotate({
              description: 'Direct the Graph API how to build the graph.',
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            }),
          ),
          vertices: Schema.optionalKey(
            Schema.Array(GraphTypesVertexDefinitionSchema).annotate({
              description:
                'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(GraphTypesConnectionSchema),
          failures: Schema.Array(TypesShardFailureSchema),
          timed_out: Schema.Boolean,
          took: Schema.Number,
          vertices: Schema.Array(GraphTypesVertexSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexGraphExplore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: Schema.optionalKey(TypesDurationSchema),
          connections: Schema.optionalKey(
            GraphTypesHopSchema.annotate({
              description:
                'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            }),
          ),
          controls: Schema.optionalKey(
            GraphTypesExploreControlsSchema.annotate({
              description: 'Direct the Graph API how to build the graph.',
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            }),
          ),
          vertices: Schema.optionalKey(
            Schema.Array(GraphTypesVertexDefinitionSchema).annotate({
              description:
                'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(GraphTypesConnectionSchema),
          failures: Schema.Array(TypesShardFailureSchema),
          timed_out: Schema.Boolean,
          took: Schema.Number,
          vertices: Schema.Array(GraphTypesVertexSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIlmExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          only_errors: Schema.optionalKey(Schema.Boolean),
          only_managed: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Record(Schema.String, IlmExplainLifecycleLifecycleExplainSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          failed_indexes: Schema.Array(TypesIndexNameSchema),
          has_failures: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          op_type: Schema.optionalKey(TypesOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBlockBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          block: IndicesTypesIndicesBlockOptionsSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
          indices: Schema.Array(IndicesAddBlockAddIndicesBlockStatusSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexBlockBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          block: IndicesTypesIndicesBlockOptionsSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          indices: Schema.Array(IndicesRemoveBlockRemoveIndicesBlockStatusSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, the response includes token attributes and additional details.',
          }),
          field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description:
                'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(
            IndicesAnalyzeTextToAnalyzeSchema.annotate({
              description:
                'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            }),
          ),
          tokenizer: Schema.optionalKey(
            TypesAnalysisTokenizerSchema.annotate({
              description: 'Tokenizer to use to convert text into tokens.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(IndicesAnalyzeAnalyzeDetailSchema),
          tokens: Schema.optionalKey(Schema.Array(IndicesAnalyzeAnalyzeTokenSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, the response includes token attributes and additional details.',
          }),
          field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description:
                'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(
            IndicesAnalyzeTextToAnalyzeSchema.annotate({
              description:
                'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            }),
          ),
          tokenizer: Schema.optionalKey(
            TypesAnalysisTokenizerSchema.annotate({
              description: 'Tokenizer to use to convert text into tokens.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(IndicesAnalyzeAnalyzeDetailSchema),
          tokens: Schema.optionalKey(Schema.Array(IndicesAnalyzeAnalyzeTokenSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fielddata: Schema.optionalKey(Schema.Boolean),
          fields: Schema.optionalKey(TypesFieldsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          query: Schema.optionalKey(Schema.Boolean),
          request: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          indices: Schema.Record(Schema.String, IndicesCloseCloseIndexResultSchema),
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          features: IndicesGetFeaturesSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed("['aliases', 'mappings', 'settings']")),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesTypesIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          mappings: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description:
                'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
            }),
          ),
          settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Configuration options for the index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          shards_acknowledged: Schema.Boolean,
          acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open,closed')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetAliasTypesIndexAliasesSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query used to limit documents the alias can access.',
            }),
          ),
          index_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            }),
          ),
          routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            }),
          ),
          search_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query used to limit documents the alias can access.',
            }),
          ),
          index_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            }),
          ),
          routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            }),
          ),
          search_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query used to limit documents the alias can access.',
            }),
          ),
          index_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            }),
          ),
          routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            }),
          ),
          search_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query used to limit documents the alias can access.',
            }),
          ),
          index_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            }),
          ),
          routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            }),
          ),
          search_routing: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesTypesAliasesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDiskUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          run_expensive_tasks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDownsampleTargetIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target_index: TypesIndexNameSchema,
          fixed_interval: TypesDurationLargeSchema.annotate({
            description: 'The interval at which to aggregate the original time series index.',
          }),
          sampling_method: Schema.optionalKey(
            IndicesTypesSamplingMethodSchema.annotate({
              description:
                'The sampling method used to reduce the documents; it can be either `aggregate` or `last_value`. Defaults to `aggregate`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexLifecycleExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Record(
            Schema.String,
            IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldUsageStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fields: Schema.optionalKey(TypesFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesFieldUsageStatsFieldsUsageBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_if_ongoing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesShardsOperationResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_if_ongoing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          max_num_segments: Schema.optionalKey(Schema.Number),
          only_expunge_deletes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesForcemergeTypesForceMergeResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetAliasTypesIndexAliasesSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          fields: TypesFieldsSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetFieldMappingTypeFieldMappingsSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetMappingIndexMappingRecordSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          write_index_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          date_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Controls whether dynamic date detection is enabled.',
            }),
          ),
          dynamic: Schema.optionalKey(
            TypesMappingDynamicMappingSchema.annotate({
              description: 'Controls whether new fields are added dynamically.',
            }),
          ),
          dynamic_date_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            }),
          ),
          dynamic_templates: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, TypesMappingDynamicTemplateSchema)).annotate({
              description: 'Specify dynamic templates for the mapping.',
            }),
          ),
          _field_names: Schema.optionalKey(
            TypesMappingFieldNamesFieldSchema.annotate({
              description: 'Control whether field names are enabled for the index.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            }),
          ),
          numeric_detection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Automatically map strings into numeric data types for all fields.',
          }),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, TypesMappingPropertySchema).annotate({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            }),
          ),
          _routing: Schema.optionalKey(
            TypesMappingRoutingFieldSchema.annotate({
              description: 'Enable making a routing value required on indexed documents.',
            }),
          ),
          _source: Schema.optionalKey(
            TypesMappingSourceFieldSchema.annotate({
              description: 'Control whether the _source field is enabled on the index.',
            }),
          ),
          runtime: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description: 'Mapping of runtime fields for the index.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          write_index_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          date_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Controls whether dynamic date detection is enabled.',
            }),
          ),
          dynamic: Schema.optionalKey(
            TypesMappingDynamicMappingSchema.annotate({
              description: 'Controls whether new fields are added dynamically.',
            }),
          ),
          dynamic_date_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            }),
          ),
          dynamic_templates: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, TypesMappingDynamicTemplateSchema)).annotate({
              description: 'Specify dynamic templates for the mapping.',
            }),
          ),
          _field_names: Schema.optionalKey(
            TypesMappingFieldNamesFieldSchema.annotate({
              description: 'Control whether field names are enabled for the index.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            }),
          ),
          numeric_detection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Automatically map strings into numeric data types for all fields.',
          }),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, TypesMappingPropertySchema).annotate({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            }),
          ),
          _routing: Schema.optionalKey(
            TypesMappingRoutingFieldSchema.annotate({
              description: 'Enable making a routing value required on indexed documents.',
            }),
          ),
          _source: Schema.optionalKey(
            TypesMappingSourceFieldSchema.annotate({
              description: 'Control whether the _source field is enabled on the index.',
            }),
          ),
          runtime: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description: 'Mapping of runtime fields for the index.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesTypesIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          preserve_existing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          reopen: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          mode: Schema.optionalKey(Schema.String),
          routing_path: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          soft_deletes: Schema.optionalKey(IndicesTypesSoftDeletesSchema),
          sort: Schema.optionalKey(IndicesTypesIndexSegmentSortSchema),
          number_of_shards: Schema.Union([Schema.Number, Schema.String]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          number_of_replicas: Schema.Union([Schema.Number, Schema.String]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          number_of_routing_shards: Schema.optionalKey(Schema.Number),
          check_on_startup: IndicesTypesIndexCheckOnStartupSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          codec: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('LZ4'))),
          routing_partition_size: SpecUtilsStringifiedintegerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          load_fixed_bitset_filters_eagerly: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          hidden: Schema.Union([Schema.Boolean, Schema.String]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          auto_expand_replicas: Schema.Union([Schema.String, SpecUtilsNullValueSchema]).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          merge: Schema.optionalKey(IndicesTypesMergeSchema),
          search: Schema.optionalKey(IndicesTypesSettingsSearchSchema),
          refresh_interval: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ),
          max_result_window: SpecUtilsStringifiedintegerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          max_inner_result_window: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          max_rescore_window: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          max_docvalue_fields_search: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          max_script_fields: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(32))),
          max_ngram_diff: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          max_shingle_diff: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(3))),
          blocks: Schema.optionalKey(IndicesTypesIndexSettingBlocksSchema),
          max_refresh_listeners: Schema.optionalKey(Schema.Number),
          analyze: Schema.optionalKey(
            IndicesTypesSettingsAnalyzeSchema.annotate({
              description:
                'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices',
              },
            }),
          ),
          highlight: Schema.optionalKey(IndicesTypesSettingsHighlightSchema),
          max_terms_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(65536))),
          max_regex_length: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          routing: Schema.optionalKey(IndicesTypesIndexRoutingSchema),
          unassigned: Schema.optionalKey(IndicesTypesIndexSettingsUnassignedSchema),
          gc_deletes: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('60s'))),
          default_pipeline: TypesPipelineNameSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('_none')),
          ),
          final_pipeline: TypesPipelineNameSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('_none')),
          ),
          lifecycle: Schema.optionalKey(IndicesTypesIndexSettingsLifecycleSchema),
          provided_name: Schema.optionalKey(TypesNameSchema),
          creation_date: Schema.optionalKey(SpecUtilsStringifiedEpochTimeUnitMillisSchema),
          creation_date_string: Schema.optionalKey(TypesDateTimeSchema),
          uuid: Schema.optionalKey(TypesUuidSchema),
          version: Schema.optionalKey(IndicesTypesIndexVersioningSchema),
          verified_before_close: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
          format: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
          max_slices_per_scroll: Schema.optionalKey(Schema.Number),
          translog: Schema.optionalKey(IndicesTypesTranslogSchema),
          query_string: Schema.optionalKey(IndicesTypesSettingsQueryStringSchema),
          priority: Schema.optionalKey(Schema.Union([Schema.Number, Schema.String])),
          top_metrics_max_size: Schema.optionalKey(Schema.Number),
          analysis: Schema.optionalKey(IndicesTypesIndexSettingsAnalysisSchema),
          settings: Schema.optionalKey(IndicesTypesIndexSettingsSchema),
          time_series: Schema.optionalKey(IndicesTypesIndexSettingsTimeSeriesSchema),
          queries: Schema.optionalKey(IndicesTypesQueriesSchema),
          requests: Schema.optionalKey(IndicesTypesRequestsSchema),
          similarity: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesSettingsSimilaritySchema).annotate({
              description:
                'Configure custom similarity settings to customize how search results are scored.',
            }),
          ),
          mapping: Schema.optionalKey(
            IndicesTypesMappingLimitSettingsSchema.annotate({
              description: 'Enable or disable dynamic mapping for an index.',
            }),
          ),
          'indexing.slowlog': Schema.optionalKey(IndicesTypesIndexingSlowlogSettingsSchema),
          indexing_pressure: Schema.optionalKey(
            IndicesTypesIndexingPressureSchema.annotate({
              description: 'Configure indexing back pressure limits.',
            }),
          ),
          store: Schema.optionalKey(
            IndicesTypesStorageSchema.annotate({
              description:
                'The store module allows you to control how index data is stored and accessed on disk.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesTypesIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('closed')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.Boolean, shards_acknowledged: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesRecoveryRecoveryStatusSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesShardsOperationResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexReloadSearchAnalyzers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesReloadSearchAnalyzersReloadResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexReloadSearchAnalyzers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesReloadSearchAnalyzersReloadResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: TypesIndexAliasSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          lazy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            }),
          ),
          conditions: Schema.optionalKey(
            IndicesRolloverRolloverConditionsSchema.annotate({
              description:
                'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            }),
          ),
          mappings: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description:
                'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          conditions: Schema.Record(Schema.String, Schema.Boolean),
          dry_run: Schema.Boolean,
          new_index: Schema.String,
          old_index: Schema.String,
          rolled_over: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: TypesIndexAliasSchema,
          new_index: TypesIndexNameSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          lazy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            }),
          ),
          conditions: Schema.optionalKey(
            IndicesRolloverRolloverConditionsSchema.annotate({
              description:
                'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            }),
          ),
          mappings: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description:
                'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          conditions: Schema.Record(Schema.String, Schema.Boolean),
          dry_run: Schema.Boolean,
          new_index: Schema.String,
          old_index: Schema.String,
          rolled_over: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_auto_calibration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          vector_formats: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Record(Schema.String, IndicesSegmentsIndexSegmentSchema),
          _shards: TypesShardStatisticsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              IndicesShardStoresShardStoreStatusSchema,
              Schema.Array(IndicesShardStoresShardStoreStatusSchema),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Record(Schema.String, IndicesShardStoresIndicesShardStoresSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          target: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          shards_acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          include_auto_calibration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('indices'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
          _shards: TypesShardStatisticsSchema,
          _all: IndicesStatsIndicesStatsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          metric: TypesCommonStatsFlagsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          include_auto_calibration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('indices'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
          _shards: TypesShardStatisticsSchema,
          _all: IndicesStatsIndicesStatsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          all_shards: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rewrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query in the Lucene query string syntax.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(TypesShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          all_shards: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rewrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query in the Lucene query string syntax.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(TypesShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: TypesNameSchema.annotate({ description: "The responding cluster's name." }),
          cluster_uuid: TypesUuidSchema,
          name: TypesNameSchema.annotate({ description: "The responding node's name." }),
          tagline: Schema.String,
          version: TypesElasticsearchVersionInfoSchema.annotate({
            description:
              'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexKnnEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          field: TypesFieldSchema.annotate({
            description: 'The `dense_vector` field to evaluate.',
          }),
          k: Schema.Number.annotate({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
          query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.annotate({
            description: 'The source of the query vectors.',
          }),
          baseline: Schema.optionalKey(
            GlobalKnnEvalKnnEvalSettingsSchema.annotate({
              description:
                'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            }),
          ),
          knn_settings: Schema.Array(GlobalKnnEvalKnnEvalSettingsSchema).annotate({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
          allow_exact_baseline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_source: Schema.optionalKey(
            GlobalKnnEvalKnnEvalQuerySourceSummarySchema.annotate({
              description:
                'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline: Schema.optionalKey(
            GlobalKnnEvalKnnEvalReportedSettingsSchema.annotate({
              description:
                'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_took_ms: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_vector_ops: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_vector_ops_kind: Schema.optionalKey(
            GlobalKnnEvalKnnEvalVectorOpsKindSchema.annotate({
              description:
                'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          results: Schema.optionalKey(
            Schema.Array(GlobalKnnEvalKnnEvalResultSchema).annotate({
              description:
                'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          failures: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalKnnEvalKnnEvalFailureSchema).annotate({
              description:
                'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          task: Schema.optionalKey(
            TypesTaskIdSchema.annotate({
              description:
                'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexKnnEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          field: TypesFieldSchema.annotate({
            description: 'The `dense_vector` field to evaluate.',
          }),
          k: Schema.Number.annotate({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
          query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.annotate({
            description: 'The source of the query vectors.',
          }),
          baseline: Schema.optionalKey(
            GlobalKnnEvalKnnEvalSettingsSchema.annotate({
              description:
                'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            }),
          ),
          knn_settings: Schema.Array(GlobalKnnEvalKnnEvalSettingsSchema).annotate({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
          allow_exact_baseline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_source: Schema.optionalKey(
            GlobalKnnEvalKnnEvalQuerySourceSummarySchema.annotate({
              description:
                'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline: Schema.optionalKey(
            GlobalKnnEvalKnnEvalReportedSettingsSchema.annotate({
              description:
                'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_took_ms: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_vector_ops: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          baseline_vector_ops_kind: Schema.optionalKey(
            GlobalKnnEvalKnnEvalVectorOpsKindSchema.annotate({
              description:
                'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          results: Schema.optionalKey(
            Schema.Array(GlobalKnnEvalKnnEvalResultSchema).annotate({
              description:
                'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          failures: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalKnnEvalKnnEvalFailureSchema).annotate({
              description:
                'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
            }),
          ),
          task: Schema.optionalKey(
            TypesTaskIdSchema.annotate({
              description:
                'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: TypesFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(
            TypesIdsSchema.annotate({
              description:
                'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(GlobalMgetResponseItemSchema).annotate({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: TypesFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(
            TypesIdsSchema.annotate({
              description:
                'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(GlobalMgetResponseItemSchema).annotate({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMigrationDeprecations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description: 'Cluster-level deprecation warnings.',
          }),
          index_settings: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description:
              'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          }),
          data_streams: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ),
          node_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description:
              'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          }),
          ml_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description: 'Machine learning-related deprecation warnings.',
          }),
          templates: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description:
              'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          }),
          ilm_policies: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({ description: 'ILM policy warnings are sectioned off per policy.' }),
          repositories: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description: 'Snapshot repository warnings are sectioned off per repository.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Array(GlobalMsearchTemplateRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Array(GlobalMsearchTemplateRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          ids: Schema.optionalKey(Schema.Array(TypesIdSchema)),
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMtermvectorsOperationSchema).annotate({
              description: 'An array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          ids: Schema.optionalKey(Schema.Array(TypesIdSchema)),
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMtermvectorsOperationSchema).annotate({
              description: 'An array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          keep_alive: TypesDurationSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Filter indices if the provided query rewrites to `match_none` on every shard.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: TypesShardStatisticsSchema.annotate({
            description: 'Shards used to create the PIT',
          }),
          id: TypesIdSchema,
          _clusters: Schema.optionalKey(
            TypesClusterStatisticsSchema.annotate({
              description:
                'Metadata about the clusters involved in the request, returned when the request targets\none or more remote clusters.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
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
  postIndexRankEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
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
  getIndexRollupData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, RollupGetRollupIndexCapsIndexCapabilitiesSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Specifies aggregations.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Specifies a DSL query that is subject to some limitations.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Must be zero if set, as rollups work on pre-aggregated data.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          terminated_early: Schema.optionalKey(Schema.Boolean),
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRollupSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Specifies aggregations.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Specifies a DSL query that is subject to some limitations.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Must be zero if set, as rollups work on pre-aggregated data.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          terminated_early: Schema.optionalKey(Schema.Boolean),
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          track_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          _source: GlobalSearchTypesSourceConfigParamSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_exclude_vectors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
          collapse: Schema.optionalKey(
            GlobalSearchTypesFieldCollapseSchema.annotate({
              description: 'Collapses search results the values of the specified field.',
            }),
          ),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(
            GlobalSearchTypesHighlightSchema.annotate({
              description:
                'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description:
                'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'The approximate kNN search to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
          rank: Schema.optionalKey(
            TypesRankContainerSchema.annotate({
              description: 'The Reciprocal Rank Fusion (RRF) to use.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The search definition using the Query DSL.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]).annotate({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
          retriever: Schema.optionalKey(
            TypesRetrieverContainerSchema.annotate({
              description:
                'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Used to retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Split a scrolled search into multiple slices that can be consumed independently.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(
            GlobalSearchTypesSuggesterSchema.annotate({
              description:
                'Defines a suggester that provides similar looking terms based on a provided text.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          track_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          _source: GlobalSearchTypesSourceConfigParamSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_exclude_vectors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
          collapse: Schema.optionalKey(
            GlobalSearchTypesFieldCollapseSchema.annotate({
              description: 'Collapses search results the values of the specified field.',
            }),
          ),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(
            GlobalSearchTypesHighlightSchema.annotate({
              description:
                'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description:
                'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'The approximate kNN search to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
          rank: Schema.optionalKey(
            TypesRankContainerSchema.annotate({
              description: 'The Reciprocal Rank Fusion (RRF) to use.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The search definition using the Query DSL.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]).annotate({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
          retriever: Schema.optionalKey(
            TypesRetrieverContainerSchema.annotate({
              description:
                'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Used to retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Split a scrolled search into multiple slices that can be consumed independently.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(
            GlobalSearchTypesSuggesterSchema.annotate({
              description:
                'Defines a suggester that provides similar looking terms based on a provided text.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMvtFieldZoomXY: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          field: TypesFieldSchema,
          zoom: GlobalSearchMvtTypesZoomLevelSchema,
          x: GlobalSearchMvtTypesCoordinateSchema,
          y: GlobalSearchMvtTypesCoordinateSchema,
          exact_bounds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          extent: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(4096))),
          grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('geotile')),
          ),
          grid_precision: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(8))),
          grid_type: GlobalSearchMvtTypesGridTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('grid')),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          with_labels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aggs: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description:
                "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            }),
          ),
          buffer: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))).annotate({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          }),
          fields: Schema.optionalKey(
            TypesFieldsSchema.annotate({
              description:
                'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The query DSL used to filter documents for the search.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesMapboxVectorTilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMvtFieldZoomXY: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          field: TypesFieldSchema,
          zoom: GlobalSearchMvtTypesZoomLevelSchema,
          x: GlobalSearchMvtTypesCoordinateSchema,
          y: GlobalSearchMvtTypesCoordinateSchema,
          exact_bounds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          extent: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(4096))),
          grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('geotile')),
          ),
          grid_precision: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(8))),
          grid_type: GlobalSearchMvtTypesGridTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('grid')),
          ),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          with_labels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          aggs: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description:
                "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            }),
          ),
          buffer: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))).annotate({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          }),
          fields: Schema.optionalKey(
            TypesFieldsSchema.annotate({
              description:
                'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            }),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The query DSL used to filter documents for the search.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
          sort: Schema.optionalKey(
            TypesSortSchema.annotate({
              description:
                "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesMapboxVectorTilesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, GlobalSearchShardsSearchShardsNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(TypesNodeShardSchema)),
          indices: Schema.Record(Schema.String, GlobalSearchShardsShardStoreIndexSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, GlobalSearchShardsSearchShardsNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(TypesNodeShardSchema)),
          indices: Schema.Record(Schema.String, GlobalSearchShardsShardStoreIndexSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          preference: Schema.optionalKey(Schema.String),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          preference: Schema.optionalKey(Schema.String),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchableSnapshotsCacheClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchableSnapshotsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          level: SearchableSnapshotsTypesStatsLevelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('indices')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stats: Schema.Struct({}), total: Schema.Struct({}) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermsEnum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          field: TypesFieldSchema.annotate({
            description:
              'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          }),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of matching terms to return.',
          }),
          timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ).annotate({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          }),
          case_insensitive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          }),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Filter an index shard if the provided query rewrites to `match_none`.',
            }),
          ),
          string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            }),
          ),
          search_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: TypesShardStatisticsSchema,
          terms: Schema.Array(Schema.String),
          complete: Schema.Boolean.annotate({
            description:
              'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermsEnum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          field: TypesFieldSchema.annotate({
            description:
              'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          }),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))).annotate({
            description: 'The number of matching terms to return.',
          }),
          timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ).annotate({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          }),
          case_insensitive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          }),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Filter an index shard if the provided query rewrites to `match_none`.',
            }),
          ),
          string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            }),
          ),
          search_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: TypesShardStatisticsSchema,
          terms: Schema.Array(Schema.String),
          complete: Schema.Boolean.annotate({
            description:
              'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(
            GlobalTermvectorsFilterSchema.annotate({
              description:
                'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(TypesIdSchema),
          _index: TypesIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalTermvectorsTermVectorSchema),
          ),
          took: Schema.Number,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(
            GlobalTermvectorsFilterSchema.annotate({
              description:
                'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(TypesIdSchema),
          _index: TypesIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalTermvectorsTermVectorSchema),
          ),
          took: Schema.Number,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(
            GlobalTermvectorsFilterSchema.annotate({
              description:
                'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(TypesIdSchema),
          _index: TypesIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalTermvectorsTermVectorSchema),
          ),
          took: Schema.Number,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(
            GlobalTermvectorsFilterSchema.annotate({
              description:
                'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(TypesIdSchema),
          _index: TypesIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, GlobalTermvectorsTermVectorSchema),
          ),
          took: Schema.Number,
          _version: TypesVersionNumberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          id: TypesIdSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(TypesSequenceNumberSchema),
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          lang: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('painless'))),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          retry_on_conflict: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          _source: GlobalSearchTypesSourceConfigParamSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          detect_noop: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          }),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
            }),
          ),
          doc_as_upsert: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          }),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({
              description: 'The script to run to update the document.',
            }),
          ),
          scripted_upsert: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If `true`, run the script whether or not the document exists.',
          }),
          upsert: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalUpdateUpdateWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          conflicts: TypesConflictsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('abort'))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_docs: Schema.optionalKey(Schema.Number),
          pipeline: Schema.optionalKey(Schema.String),
          preference: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          request_cache: Schema.optionalKey(Schema.Boolean),
          requests_per_second: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5m'))),
          scroll_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          search_timeout: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          slices: TypesSlicesSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          version: Schema.optionalKey(Schema.Boolean),
          version_type: Schema.optionalKey(Schema.Boolean),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The documents to update using the Query DSL.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({
              description:
                'The script to run to update the document source or metadata when updating.',
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Slice the request manually using the provided slice ID and total number of slices.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batches: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of scroll responses pulled back by the update by query.',
            }),
          ),
          failures: Schema.optionalKey(
            Schema.Array(TypesBulkByPaginatedSearchFailureSchema).annotate({
              description:
                'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
            }),
          ),
          noops: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully deleted.',
            }),
          ),
          requests_per_second: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of requests per second effectively run during the update by query.',
            }),
          ),
          retries: Schema.optionalKey(
            TypesRetriesSchema.annotate({
              description:
                'The number of retries attempted by update by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
            }),
          ),
          slices: Schema.optionalKey(
            Schema.Array(TypesReindexStatusSchema).annotate({
              description: 'Status of each slice if the update by query was sliced',
            }),
          ),
          task: Schema.optionalKey(TypesTaskIdSchema),
          timed_out: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, some requests timed out during the update by query.',
            }),
          ),
          took: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description: 'The number of milliseconds from start to end of the whole operation.',
            }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully processed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of documents that were successfully updated.',
            }),
          ),
          version_conflicts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of version conflicts that the update by query hit.',
            }),
          ),
          throttled: Schema.optionalKey(TypesDurationSchema),
          throttled_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'The number of milliseconds the request slept to conform to `requests_per_second`.',
            }),
          ),
          throttled_until: Schema.optionalKey(TypesDurationSchema),
          throttled_until_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'This field should always be equal to zero in an _update_by_query response.\nIt only has meaning when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
