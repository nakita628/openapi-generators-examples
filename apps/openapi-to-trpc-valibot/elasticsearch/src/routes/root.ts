import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        index: TypesIndicesSchema,
        wait_for_completion_timeout: v.optional(TypesDurationSchema, '1s'),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 5),
        ccs_minimize_roundtrips: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string(), 'random'),
        request_cache: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
        track_scores: v.optional(v.boolean()),
        typed_keys: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean()),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('Defines the approximate kNN search to run.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        slice: v.optional(TypesSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        include_source_on_error: v.optional(v.boolean(), true),
        list_executed_pipelines: v.optional(v.boolean(), false),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.array(
          v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          ),
        ),
        items: v.pipe(
          v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
          v.description(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        ),
        took: v.pipe(
          v.number(),
          v.description(
            'The length of time, in milliseconds, it took to process the bulk request.',
          ),
        ),
        ingest_took: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        include_source_on_error: v.optional(v.boolean(), true),
        list_executed_pipelines: v.optional(v.boolean(), false),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.array(
          v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          ),
        ),
        items: v.pipe(
          v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
          v.description(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        ),
        took: v.pipe(
          v.number(),
          v.description(
            'The length of time, in milliseconds, it took to process the bulk request.',
          ),
        ),
        ingest_took: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCcrFollow: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '0'),
        data_stream_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
            ),
          ),
        ),
        leader_index: v.pipe(
          TypesIndexNameSchema,
          v.description('The name of the index in the leader cluster to follow.'),
        ),
        max_outstanding_read_requests: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of outstanding reads requests from the remote cluster.',
            ),
          ),
        ),
        max_outstanding_write_requests: v.optional(
          v.pipe(
            v.number(),
            v.description('The maximum number of outstanding write requests on the follower.'),
          ),
        ),
        max_read_request_operation_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations to pull per read from the remote cluster.',
            ),
          ),
        ),
        max_read_request_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
            ),
          ),
        ),
        max_retry_delay: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
            ),
          ),
        ),
        max_write_buffer_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
            ),
          ),
        ),
        max_write_buffer_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
            ),
          ),
        ),
        max_write_request_operation_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The maximum number of operations per bulk write request executed on the follower.',
            ),
          ),
        ),
        max_write_request_size: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'The maximum total bytes of operations per bulk write request executed on the follower.',
            ),
          ),
        ),
        read_poll_timeout: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
            ),
          ),
        ),
        remote_cluster: v.pipe(
          v.string(),
          v.description('The remote cluster containing the leader index.'),
        ),
        settings: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Settings to override from the leader index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        follow_index_created: v.boolean(),
        follow_index_shards_acked: v.boolean(),
        index_following_started: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrInfo: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ follower_indices: v.array(CcrFollowInfoFollowerIndexSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrStats: t.procedure
    .input(v.object({ index: TypesIndicesSchema, timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        indices: v.pipe(
          v.array(CcrTypesFollowIndexStatsSchema),
          v.description('An array of follower index statistics.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrForgetFollower: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        follower_cluster: v.optional(v.string()),
        follower_index: v.optional(TypesIndexNameSchema),
        follower_index_uuid: v.optional(TypesUuidSchema),
        leader_remote_cluster: v.optional(v.string()),
      }),
    )
    .output(v.object({ _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrPauseFollow: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrResumeFollow: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        max_outstanding_read_requests: v.optional(v.number()),
        max_outstanding_write_requests: v.optional(v.number()),
        max_read_request_operation_count: v.optional(v.number()),
        max_read_request_size: v.optional(v.string()),
        max_retry_delay: v.optional(TypesDurationSchema),
        max_write_buffer_count: v.optional(v.number()),
        max_write_buffer_size: v.optional(v.string()),
        max_write_request_operation_count: v.optional(v.number()),
        max_write_request_size: v.optional(v.string()),
        read_poll_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrUnfollow: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        min_score: v.optional(v.number()),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        terminate_after: v.optional(v.number()),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        min_score: v.optional(v.number()),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        terminate_after: v.optional(v.number()),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        include_source_on_error: v.optional(v.boolean(), true),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        body: v.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        include_source_on_error: v.optional(v.boolean(), true),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        body: v.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_exclude_vectors: v.optional(v.boolean(), false),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    )
    .output(GlobalGetGetResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        include_source_on_error: v.optional(v.boolean(), true),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        include_source_on_error: v.optional(v.boolean(), true),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        conflicts: v.optional(TypesConflictsSchema, 'abort'),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        from: v.optional(v.number(), 0),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_docs: v.optional(v.number()),
        preference: v.optional(v.string()),
        refresh: v.optional(v.boolean(), false),
        request_cache: v.optional(v.boolean()),
        requests_per_second: v.optional(v.number(), -1),
        routing: v.optional(TypesRoutingSchema),
        q: v.optional(v.string()),
        scroll: v.optional(TypesDurationSchema),
        scroll_size: v.optional(v.number(), 1000),
        search_timeout: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        slices: v.optional(TypesSlicesSchema, '1'),
        sort: v.optional(v.array(v.string())),
        stats: v.optional(v.array(v.string())),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(v.boolean()),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        wait_for_completion: v.optional(v.boolean(), true),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The documents to delete specified with Query DSL.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Slice the request manually using the provided slice ID and total number of slices.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          batches: v.pipe(
            v.number(),
            v.description('The number of scroll responses pulled back by the delete by query.'),
          ),
          deleted: v.pipe(
            v.number(),
            v.description('The number of documents that were successfully deleted.'),
          ),
          failures: v.pipe(
            v.array(TypesBulkByPaginatedSearchFailureSchema),
            v.description(
              'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
            ),
          ),
          noops: v.pipe(
            v.number(),
            v.description(
              'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
            ),
          ),
          requests_per_second: v.pipe(
            v.number(),
            v.description(
              'The number of requests per second effectively run during the delete by query.',
            ),
          ),
          retries: v.pipe(
            TypesRetriesSchema,
            v.description(
              'The number of retries attempted by delete by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
            ),
          ),
          slice_id: v.number(),
          slices: v.pipe(
            v.array(TypesReindexStatusSchema),
            v.description('Status of each slice if the delete by query was sliced'),
          ),
          task: TypesTaskIdSchema,
          throttled: TypesDurationSchema,
          throttled_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'The number of milliseconds the request slept to conform to `requests_per_second`.',
            ),
          ),
          throttled_until: TypesDurationSchema,
          throttled_until_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'This field should always be equal to zero in a `_delete_by_query` response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
            ),
          ),
          timed_out: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, some requests run during the delete by query operation timed out.',
            ),
          ),
          took: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description('The number of milliseconds from start to end of the whole operation.'),
          ),
          total: v.pipe(
            v.number(),
            v.description('The number of documents that were successfully processed.'),
          ),
          version_conflicts: v.pipe(
            v.number(),
            v.description('The number of version conflicts that the delete by query hit.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexEqlSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        allow_partial_sequence_results: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), true),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(v.boolean(), false),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
        query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
        case_sensitive: v.optional(v.boolean()),
        event_category_field: v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
        tiebreaker_field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description('Field used to sort hits with the same timestamp in ascending order'),
          ),
        ),
        timestamp_field: v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
        fetch_size: v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslQueryContainerSchema,
              v.array(TypesQueryDslQueryContainerSchema),
            ]),
            v.description(
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            TypesUintSchema,
            v.description(
              'For basic queries, the maximum number of matching events to return. Defaults to 10',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslFieldAndFormatSchema,
              v.array(TypesQueryDslFieldAndFormatSchema),
            ]),
            v.description(
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            ),
          ),
        ),
        result_position: v.optional(EqlSearchResultPositionSchema, 'tail'),
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        max_samples_per_key: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexEqlSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        allow_partial_sequence_results: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), true),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(v.boolean(), false),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
        query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
        case_sensitive: v.optional(v.boolean()),
        event_category_field: v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
        tiebreaker_field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description('Field used to sort hits with the same timestamp in ascending order'),
          ),
        ),
        timestamp_field: v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
        fetch_size: v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslQueryContainerSchema,
              v.array(TypesQueryDslQueryContainerSchema),
            ]),
            v.description(
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            TypesUintSchema,
            v.description(
              'For basic queries, the maximum number of matching events to return. Defaults to 10',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              TypesQueryDslFieldAndFormatSchema,
              v.array(TypesQueryDslFieldAndFormatSchema),
            ]),
            v.description(
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
            ),
          ),
        ),
        result_position: v.optional(EqlSearchResultPositionSchema, 'tail'),
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        max_samples_per_key: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        lenient: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: v.boolean(),
        explanation: v.optional(GlobalExplainExplanationDetailSchema),
        get: v.optional(TypesInlineGetSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        lenient: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema),
        q: v.optional(v.string()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: v.boolean(),
        explanation: v.optional(GlobalExplainExplanationDetailSchema),
        get: v.optional(TypesInlineGetSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_unmapped: v.optional(v.boolean(), false),
        filters: v.optional(v.union([v.string(), v.array(v.string())])),
        types: v.optional(v.array(v.string())),
        include_empty_fields: v.optional(v.boolean(), true),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        indices: v.pipe(
          TypesIndicesSchema,
          v.description(
            'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          ),
        ),
        fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_unmapped: v.optional(v.boolean(), false),
        filters: v.optional(v.union([v.string(), v.array(v.string())])),
        types: v.optional(v.array(v.string())),
        include_empty_fields: v.optional(v.boolean(), true),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        indices: v.pipe(
          TypesIndicesSchema,
          v.description(
            'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          ),
        ),
        fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetGlobalCheckpoints: t.procedure
    .input(
      v.object({
        index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
        wait_for_advance: v.optional(v.boolean(), false),
        wait_for_index: v.optional(v.boolean(), false),
        checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({ global_checkpoints: v.array(FleetTypesCheckpointSchema), timed_out: v.boolean() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetMsearch: t.procedure
    .input(
      v.object({
        index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean()),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        allow_partial_search_results: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetMsearch: t.procedure
    .input(
      v.object({
        index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean()),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        allow_partial_search_results: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetSearch: t.procedure
    .input(
      v.object({
        index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: v.optional(v.boolean()),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean()),
        batched_reduce_size: v.optional(v.number()),
        ccs_minimize_roundtrips: v.optional(v.boolean()),
        default_operator: v.optional(TypesQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(v.number()),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
        track_scores: v.optional(v.boolean()),
        typed_keys: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number()),
        from: v.optional(v.number()),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        wait_for_checkpoints_timeout: v.optional(TypesDurationSchema, '30s'),
        allow_partial_search_results: v.optional(v.boolean()),
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        slice: v.optional(TypesSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetSearch: t.procedure
    .input(
      v.object({
        index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: v.optional(v.boolean()),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean()),
        batched_reduce_size: v.optional(v.number()),
        ccs_minimize_roundtrips: v.optional(v.boolean()),
        default_operator: v.optional(TypesQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(v.number()),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
        track_scores: v.optional(v.boolean()),
        typed_keys: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number()),
        from: v.optional(v.number()),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        wait_for_checkpoints_timeout: v.optional(TypesDurationSchema, '30s'),
        allow_partial_search_results: v.optional(v.boolean()),
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        slice: v.optional(TypesSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexGraphExplore: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema),
        connections: v.optional(
          v.pipe(
            GraphTypesHopSchema,
            v.description(
              'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            ),
          ),
        ),
        controls: v.optional(
          v.pipe(
            GraphTypesExploreControlsSchema,
            v.description('Direct the Graph API how to build the graph.'),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            ),
          ),
        ),
        vertices: v.optional(
          v.pipe(
            v.array(GraphTypesVertexDefinitionSchema),
            v.description(
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        connections: v.array(GraphTypesConnectionSchema),
        failures: v.array(TypesShardFailureSchema),
        timed_out: v.boolean(),
        took: v.number(),
        vertices: v.array(GraphTypesVertexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexGraphExplore: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema),
        connections: v.optional(
          v.pipe(
            GraphTypesHopSchema,
            v.description(
              'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
            ),
          ),
        ),
        controls: v.optional(
          v.pipe(
            GraphTypesExploreControlsSchema,
            v.description('Direct the Graph API how to build the graph.'),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
            ),
          ),
        ),
        vertices: v.optional(
          v.pipe(
            v.array(GraphTypesVertexDefinitionSchema),
            v.description(
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        connections: v.array(GraphTypesConnectionSchema),
        failures: v.array(TypesShardFailureSchema),
        timed_out: v.boolean(),
        took: v.number(),
        vertices: v.array(GraphTypesVertexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIlmExplain: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        only_errors: v.optional(v.boolean()),
        only_managed: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ indices: v.record(v.string(), IlmExplainLifecycleLifecycleExplainSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRemove: t.procedure
    .input(v.object({ index: TypesIndexNameSchema }))
    .output(v.object({ failed_indexes: v.array(TypesIndexNameSchema), has_failures: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRetry: t.procedure
    .input(v.object({ index: TypesIndexNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        include_source_on_error: v.optional(v.boolean(), true),
        op_type: v.optional(TypesOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBlockBlock: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        shards_acknowledged: v.boolean(),
        indices: v.array(IndicesAddBlockAddIndicesBlockStatusSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexBlockBlock: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        indices: v.array(IndicesRemoveBlockRemoveIndicesBlockStatusSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          detail: IndicesAnalyzeAnalyzeDetailSchema,
          tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAnalyze: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          detail: IndicesAnalyzeAnalyzeDetailSchema,
          tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata: v.optional(v.boolean()),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        query: v.optional(v.boolean()),
        request: v.optional(v.boolean()),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        indices: v.record(v.string(), IndicesCloseCloseIndexResultSchema),
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        features: v.optional(IndicesGetFeaturesSchema, "['aliases', 'mappings', 'settings']"),
      }),
    )
    .output(v.record(v.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the index.'),
          ),
        ),
        mappings: v.optional(
          v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Configuration options for the index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        index: TypesIndexNameSchema,
        shards_acknowledged: v.boolean(),
        acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open,closed'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
        ),
        index_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        search_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
        ),
        index_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        search_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
        ),
        index_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        search_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query used to limit documents the alias can access.'),
          ),
        ),
        index_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
            ),
          ),
        ),
        routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
        search_routing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDiskUsage: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flush: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        run_expensive_tasks: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDownsampleTargetIndex: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target_index: TypesIndexNameSchema,
        fixed_interval: v.pipe(
          TypesDurationLargeSchema,
          v.description('The interval at which to aggregate the original time series index.'),
        ),
        sampling_method: v.optional(
          v.pipe(
            IndicesTypesSamplingMethodSchema,
            v.description(
              'The sampling method used to reduce the documents; it can be either `aggregate` or `last_value`. Defaults to `aggregate`.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexLifecycleExplain: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        indices: v.record(v.string(), IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldUsageStats: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        fields: v.optional(TypesFieldsSchema),
      }),
    )
    .output(IndicesFieldUsageStatsFieldsUsageBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        force: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        wait_if_ongoing: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        force: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        wait_if_ongoing: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flush: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean()),
        max_num_segments: v.optional(v.number()),
        only_expunge_deletes: v.optional(v.boolean(), false),
        wait_for_completion: v.optional(v.boolean(), true),
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        fields: TypesFieldsSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
      }),
    )
    .output(v.record(v.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        write_index_only: v.optional(v.boolean(), false),
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(
          v.pipe(
            TypesMappingDynamicMappingSchema,
            v.description('Controls whether new fields are added dynamically.'),
          ),
        ),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(
          v.pipe(
            TypesMappingFieldNamesFieldSchema,
            v.description('Control whether field names are enabled for the index.'),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            ),
          ),
        ),
        numeric_detection: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), TypesMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(
          v.pipe(
            TypesMappingRoutingFieldSchema,
            v.description('Enable making a routing value required on indexed documents.'),
          ),
        ),
        _source: v.optional(
          v.pipe(
            TypesMappingSourceFieldSchema,
            v.description('Control whether the _source field is enabled on the index.'),
          ),
        ),
        runtime: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Mapping of runtime fields for the index.'),
          ),
        ),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        write_index_only: v.optional(v.boolean(), false),
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(
          v.pipe(
            TypesMappingDynamicMappingSchema,
            v.description('Controls whether new fields are added dynamically.'),
          ),
        ),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(
          v.pipe(
            TypesMappingFieldNamesFieldSchema,
            v.description('Control whether field names are enabled for the index.'),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
            ),
          ),
        ),
        numeric_detection: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), TypesMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(
          v.pipe(
            TypesMappingRoutingFieldSchema,
            v.description('Enable making a routing value required on indexed documents.'),
          ),
        ),
        _source: v.optional(
          v.pipe(
            TypesMappingSourceFieldSchema,
            v.description('Control whether the _source field is enabled on the index.'),
          ),
        ),
        runtime: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Mapping of runtime fields for the index.'),
          ),
        ),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preserve_existing: v.optional(v.boolean(), false),
        reopen: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
        mode: v.optional(v.string()),
        routing_path: v.optional(v.union([v.string(), v.array(v.string())])),
        soft_deletes: v.optional(IndicesTypesSoftDeletesSchema),
        sort: v.optional(IndicesTypesIndexSegmentSortSchema),
        number_of_shards: v.optional(v.union([v.number(), v.string()]), 1),
        number_of_replicas: v.optional(v.union([v.number(), v.string()]), 0),
        number_of_routing_shards: v.optional(v.number()),
        check_on_startup: v.optional(IndicesTypesIndexCheckOnStartupSchema, 'false'),
        codec: v.optional(v.string(), 'LZ4'),
        routing_partition_size: v.optional(SpecUtilsStringifiedintegerSchema, 1),
        load_fixed_bitset_filters_eagerly: v.optional(v.boolean(), true),
        hidden: v.optional(v.union([v.boolean(), v.string()]), false),
        auto_expand_replicas: v.optional(v.union([v.string(), SpecUtilsNullValueSchema]), 'false'),
        merge: v.optional(IndicesTypesMergeSchema),
        search: v.optional(IndicesTypesSettingsSearchSchema),
        refresh_interval: v.optional(TypesDurationSchema, '1s'),
        max_result_window: v.optional(SpecUtilsStringifiedintegerSchema, 10000),
        max_inner_result_window: v.optional(v.number(), 100),
        max_rescore_window: v.optional(v.number(), 10000),
        max_docvalue_fields_search: v.optional(v.number(), 100),
        max_script_fields: v.optional(v.number(), 32),
        max_ngram_diff: v.optional(v.number(), 1),
        max_shingle_diff: v.optional(v.number(), 3),
        blocks: v.optional(IndicesTypesIndexSettingBlocksSchema),
        max_refresh_listeners: v.optional(v.number()),
        analyze: v.optional(
          v.pipe(
            IndicesTypesSettingsAnalyzeSchema,
            v.description(
              'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices',
              },
            }),
          ),
        ),
        highlight: v.optional(IndicesTypesSettingsHighlightSchema),
        max_terms_count: v.optional(v.number(), 65536),
        max_regex_length: v.optional(v.number(), 1000),
        routing: v.optional(IndicesTypesIndexRoutingSchema),
        unassigned: v.optional(IndicesTypesIndexSettingsUnassignedSchema),
        gc_deletes: v.optional(TypesDurationSchema, '60s'),
        default_pipeline: v.optional(TypesPipelineNameSchema, '_none'),
        final_pipeline: v.optional(TypesPipelineNameSchema, '_none'),
        lifecycle: v.optional(IndicesTypesIndexSettingsLifecycleSchema),
        provided_name: v.optional(TypesNameSchema),
        creation_date: v.optional(SpecUtilsStringifiedEpochTimeUnitMillisSchema),
        creation_date_string: v.optional(TypesDateTimeSchema),
        uuid: v.optional(TypesUuidSchema),
        version: v.optional(IndicesTypesIndexVersioningSchema),
        verified_before_close: v.optional(v.union([v.boolean(), v.string()])),
        format: v.optional(v.union([v.string(), v.number()])),
        max_slices_per_scroll: v.optional(v.number()),
        translog: v.optional(IndicesTypesTranslogSchema),
        query_string: v.optional(IndicesTypesSettingsQueryStringSchema),
        priority: v.optional(v.union([v.number(), v.string()])),
        top_metrics_max_size: v.optional(v.number()),
        analysis: v.optional(IndicesTypesIndexSettingsAnalysisSchema),
        settings: v.optional(IndicesTypesIndexSettingsSchema),
        time_series: v.optional(IndicesTypesIndexSettingsTimeSeriesSchema),
        queries: v.optional(IndicesTypesQueriesSchema),
        requests: v.optional(IndicesTypesRequestsSchema),
        similarity: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesSettingsSimilaritySchema),
            v.description(
              'Configure custom similarity settings to customize how search results are scored.',
            ),
          ),
        ),
        mapping: v.optional(
          v.pipe(
            IndicesTypesMappingLimitSettingsSchema,
            v.description('Enable or disable dynamic mapping for an index.'),
          ),
        ),
        'indexing.slowlog': v.optional(IndicesTypesIndexingSlowlogSettingsSchema),
        indexing_pressure: v.optional(
          v.pipe(
            IndicesTypesIndexingPressureSchema,
            v.description('Configure indexing back pressure limits.'),
          ),
        ),
        store: v.optional(
          v.pipe(
            IndicesTypesStorageSchema,
            v.description(
              'The store module allows you to control how index data is stored and accessed on disk.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'closed'),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
      }),
    )
    .output(v.object({ acknowledged: v.boolean(), shards_acknowledged: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRecovery: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        active_only: v.optional(v.boolean(), false),
        detailed: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(v.record(v.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexReloadSearchAnalyzers: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean()),
        resource: v.optional(v.string()),
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexReloadSearchAnalyzers: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean()),
        resource: v.optional(v.string()),
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      v.object({
        alias: TypesIndexAliasSchema,
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        lazy: v.optional(v.boolean(), false),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            IndicesRolloverRolloverConditionsSchema,
            v.description(
              'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            ),
          ),
        ),
        mappings: v.optional(
          v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        conditions: v.record(v.string(), v.boolean()),
        dry_run: v.boolean(),
        new_index: v.string(),
        old_index: v.string(),
        rolled_over: v.boolean(),
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      v.object({
        alias: TypesIndexAliasSchema,
        new_index: TypesIndexNameSchema,
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        lazy: v.optional(v.boolean(), false),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            IndicesRolloverRolloverConditionsSchema,
            v.description(
              'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
            ),
          ),
        ),
        mappings: v.optional(
          v.pipe(
            TypesMappingTypeMappingSchema,
            v.description(
              'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        conditions: v.record(v.string(), v.boolean()),
        dry_run: v.boolean(),
        new_index: v.string(),
        old_index: v.string(),
        rolled_over: v.boolean(),
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_auto_calibration: v.optional(v.boolean(), false),
        vector_formats: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        indices: v.record(v.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ]),
        ),
      }),
    )
    .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        shards_acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        shards_acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        shards_acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        shards_acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(v.union([v.string(), v.array(v.string())])),
        include_auto_calibration: v.optional(v.boolean(), false),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    )
    .output(
      v.object({
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        metric: TypesCommonStatsFlagsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(v.union([v.string(), v.array(v.string())])),
        include_auto_calibration: v.optional(v.boolean(), false),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    )
    .output(
      v.object({
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        all_shards: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        rewrite: v.optional(v.boolean(), false),
        q: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(TypesShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexValidateQuery: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        all_shards: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        rewrite: v.optional(v.boolean(), false),
        q: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Query in the Lucene query string syntax.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(TypesShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .output(
      v.object({
        cluster_name: v.pipe(TypesNameSchema, v.description("The responding cluster's name.")),
        cluster_uuid: TypesUuidSchema,
        name: v.pipe(TypesNameSchema, v.description("The responding node's name.")),
        tagline: v.string(),
        version: v.pipe(
          TypesElasticsearchVersionInfoSchema,
          v.description(
            'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexKnnEval: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        wait_for_completion: v.optional(v.boolean(), true),
        field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
        k: v.pipe(
          v.number(),
          v.description(
            'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          ),
        ),
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSchema,
          v.description('The source of the query vectors.'),
        ),
        baseline: v.optional(
          v.pipe(
            GlobalKnnEvalKnnEvalSettingsSchema,
            v.description(
              'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            ),
          ),
        ),
        knn_settings: v.pipe(
          v.array(GlobalKnnEvalKnnEvalSettingsSchema),
          v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        ),
        allow_exact_baseline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          query_source: v.pipe(
            GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
            v.description(
              'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline: v.pipe(
            GlobalKnnEvalKnnEvalReportedSettingsSchema,
            v.description(
              'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_took_ms: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_vector_ops: v.pipe(
            v.number(),
            v.description(
              'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_vector_ops_kind: v.pipe(
            GlobalKnnEvalKnnEvalVectorOpsKindSchema,
            v.description(
              'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          results: v.pipe(
            v.array(GlobalKnnEvalKnnEvalResultSchema),
            v.description(
              'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          failures: v.pipe(
            v.record(v.string(), GlobalKnnEvalKnnEvalFailureSchema),
            v.description(
              'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          task: v.pipe(
            TypesTaskIdSchema,
            v.description(
              'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexKnnEval: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        wait_for_completion: v.optional(v.boolean(), true),
        field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
        k: v.pipe(
          v.number(),
          v.description(
            'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          ),
        ),
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSchema,
          v.description('The source of the query vectors.'),
        ),
        baseline: v.optional(
          v.pipe(
            GlobalKnnEvalKnnEvalSettingsSchema,
            v.description(
              'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
            ),
          ),
        ),
        knn_settings: v.pipe(
          v.array(GlobalKnnEvalKnnEvalSettingsSchema),
          v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
        ),
        allow_exact_baseline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          query_source: v.pipe(
            GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
            v.description(
              'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline: v.pipe(
            GlobalKnnEvalKnnEvalReportedSettingsSchema,
            v.description(
              'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_took_ms: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_vector_ops: v.pipe(
            v.number(),
            v.description(
              'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          baseline_vector_ops_kind: v.pipe(
            GlobalKnnEvalKnnEvalVectorOpsKindSchema,
            v.description(
              'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          results: v.pipe(
            v.array(GlobalKnnEvalKnnEvalResultSchema),
            v.description(
              'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          failures: v.pipe(
            v.record(v.string(), GlobalKnnEvalKnnEvalFailureSchema),
            v.description(
              'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
            ),
          ),
          task: v.pipe(
            TypesTaskIdSchema,
            v.description(
              'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema, 'false'),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        docs: v.pipe(
          v.array(GlobalMgetResponseItemSchema),
          v.description(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema, 'false'),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        docs: v.pipe(
          v.array(GlobalMgetResponseItemSchema),
          v.description(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMigrationDeprecations: t.procedure
    .input(v.object({ index: TypesIndexNameSchema }))
    .output(
      v.object({
        cluster_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description('Cluster-level deprecation warnings.'),
        ),
        index_settings: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description(
            'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          ),
        ),
        data_streams: v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        node_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description(
            'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          ),
        ),
        ml_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description('Machine learning-related deprecation warnings.'),
        ),
        templates: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description(
            'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          ),
        ),
        ilm_policies: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description('ILM policy warnings are sectioned off per policy.'),
        ),
        repositories: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description('Snapshot repository warnings are sectioned off per repository.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        body: v.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        body: v.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        ids: v.optional(v.array(TypesIdSchema)),
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        ids: v.optional(v.array(TypesIdSchema)),
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMtermvectorsOperationSchema),
            v.description('An array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPit: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        keep_alive: TypesDurationSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        allow_partial_search_results: v.optional(v.boolean(), false),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Filter indices if the provided query rewrites to `match_none` on every shard.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _shards: v.pipe(TypesShardStatisticsSchema, v.description('Shards used to create the PIT')),
        id: TypesIdSchema,
        _clusters: v.optional(
          v.pipe(
            TypesClusterStatisticsSchema,
            v.description(
              'Metadata about the clusters involved in the request, returned when the request targets\none or more remote clusters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRankEval: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupData: t.procedure
    .input(v.object({ index: TypesIdsSchema }))
    .output(v.record(v.string(), RollupGetRollupIndexCapsIndexCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Specifies aggregations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Specifies a DSL query that is subject to some limitations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.number(),
            v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        terminated_early: v.optional(v.boolean()),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRollupSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Specifies aggregations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
              },
            }),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Specifies a DSL query that is subject to some limitations.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
              },
            }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.number(),
            v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        terminated_early: v.optional(v.boolean()),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 512),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number(), 0),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        track_scores: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean(), false),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true'),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_exclude_vectors: v.optional(v.boolean(), false),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 512),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number(), 0),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        track_scores: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean(), false),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true'),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_exclude_vectors: v.optional(v.boolean(), false),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMvtFieldZoomXY: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        exact_bounds: v.optional(v.boolean(), false),
        extent: v.optional(v.number(), 4096),
        grid_agg: v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile'),
        grid_precision: v.optional(v.number(), 8),
        grid_type: v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
        size: v.optional(v.number(), 10000),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        with_labels: v.optional(v.boolean(), false),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            ),
          ),
        ),
        buffer: v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The query DSL used to filter documents for the search.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description(
              "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            ),
          ),
        ),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMvtFieldZoomXY: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        exact_bounds: v.optional(v.boolean(), false),
        extent: v.optional(v.number(), 4096),
        grid_agg: v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile'),
        grid_precision: v.optional(v.number(), 8),
        grid_type: v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid'),
        size: v.optional(v.number(), 10000),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        with_labels: v.optional(v.boolean(), false),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
            ),
          ),
        ),
        buffer: v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            TypesFieldsSchema,
            v.description(
              'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The query DSL used to filter documents for the search.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description(
              "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
            ),
          ),
        ),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: v.array(v.array(TypesNodeShardSchema)),
        indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: v.array(v.array(TypesNodeShardSchema)),
        indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        profile: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        profile: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchableSnapshotsCacheClear: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        allow_no_indices: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchableSnapshotsStats: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        level: v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices'),
      }),
    )
    .output(v.object({ stats: v.object({}), total: v.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermsEnum: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        field: v.pipe(
          TypesFieldSchema,
          v.description(
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
        timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
        case_insensitive: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
          ),
        ),
        string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            ),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _shards: TypesShardStatisticsSchema,
        terms: v.array(v.string()),
        complete: v.pipe(
          v.boolean(),
          v.description(
            'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermsEnum: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        field: v.pipe(
          TypesFieldSchema,
          v.description(
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
          ),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
        timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
        case_insensitive: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
        index_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
          ),
        ),
        string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
            ),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        _shards: TypesShardStatisticsSchema,
        terms: v.array(v.string()),
        complete: v.pipe(
          v.boolean(),
          v.description(
            'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(TypesIdSchema),
        _index: TypesIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
        took: v.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(TypesIdSchema),
        _index: TypesIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
        took: v.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(TypesIdSchema),
        _index: TypesIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
        took: v.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        fields: v.optional(TypesFieldsSchema),
        field_statistics: v.optional(v.boolean(), true),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(TypesVersionNumberSchema),
        version_type: v.optional(TypesVersionTypeSchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            GlobalTermvectorsFilterSchema,
            v.description(
              'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
              },
            }),
          ),
        ),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(TypesIdSchema),
        _index: TypesIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
        took: v.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(TypesSequenceNumberSchema),
        include_source_on_error: v.optional(v.boolean(), true),
        lang: v.optional(v.string(), 'painless'),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        require_alias: v.optional(v.boolean(), false),
        retry_on_conflict: v.optional(v.number(), 0),
        routing: v.optional(TypesRoutingSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true'),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        detect_noop: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          ),
        ),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
            ),
          ),
        ),
        doc_as_upsert: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          ),
        ),
        script: v.optional(
          v.pipe(TypesScriptSchema, v.description('The script to run to update the document.')),
        ),
        scripted_upsert: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, run the script whether or not the document exists.'),
        ),
        upsert: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
            ),
          ),
        ),
      }),
    )
    .output(GlobalUpdateUpdateWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        conflicts: v.optional(TypesConflictsSchema, 'abort'),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        from: v.optional(v.number(), 0),
        ignore_unavailable: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_docs: v.optional(v.number()),
        pipeline: v.optional(v.string()),
        preference: v.optional(v.string()),
        q: v.optional(v.string()),
        refresh: v.optional(v.boolean(), false),
        request_cache: v.optional(v.boolean()),
        requests_per_second: v.optional(v.number(), -1),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema, '5m'),
        scroll_size: v.optional(v.number(), 1000),
        search_timeout: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        slices: v.optional(TypesSlicesSchema, '1'),
        sort: v.optional(v.array(v.string())),
        stats: v.optional(v.array(v.string())),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '1m'),
        version: v.optional(v.boolean()),
        version_type: v.optional(v.boolean()),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        wait_for_completion: v.optional(v.boolean(), true),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The documents to update using the Query DSL.'),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
        script: v.optional(
          v.pipe(
            TypesScriptSchema,
            v.description(
              'The script to run to update the document source or metadata when updating.',
            ),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Slice the request manually using the provided slice ID and total number of slices.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          batches: v.pipe(
            v.number(),
            v.description('The number of scroll responses pulled back by the update by query.'),
          ),
          failures: v.pipe(
            v.array(TypesBulkByPaginatedSearchFailureSchema),
            v.description(
              'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
            ),
          ),
          noops: v.pipe(
            v.number(),
            v.description(
              'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
            ),
          ),
          deleted: v.pipe(
            v.number(),
            v.description('The number of documents that were successfully deleted.'),
          ),
          requests_per_second: v.pipe(
            v.number(),
            v.description(
              'The number of requests per second effectively run during the update by query.',
            ),
          ),
          retries: v.pipe(
            TypesRetriesSchema,
            v.description(
              'The number of retries attempted by update by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
            ),
          ),
          slices: v.pipe(
            v.array(TypesReindexStatusSchema),
            v.description('Status of each slice if the update by query was sliced'),
          ),
          task: TypesTaskIdSchema,
          timed_out: v.pipe(
            v.boolean(),
            v.description('If true, some requests timed out during the update by query.'),
          ),
          took: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description('The number of milliseconds from start to end of the whole operation.'),
          ),
          total: v.pipe(
            v.number(),
            v.description('The number of documents that were successfully processed.'),
          ),
          updated: v.pipe(
            v.number(),
            v.description('The number of documents that were successfully updated.'),
          ),
          version_conflicts: v.pipe(
            v.number(),
            v.description('The number of version conflicts that the update by query hit.'),
          ),
          throttled: TypesDurationSchema,
          throttled_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'The number of milliseconds the request slept to conform to `requests_per_second`.',
            ),
          ),
          throttled_until: TypesDurationSchema,
          throttled_until_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'This field should always be equal to zero in an _update_by_query response.\nIt only has meaning when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
