import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        index: TypesIndicesSchema,
        wait_for_completion_timeout: TypesDurationSchema.default('1s').exactOptional(),
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
        keep_on_completion: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(5).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        request_cache: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({ description: 'Defines the approximate kNN search to run.' })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        include_source_on_error: z.boolean().default(true).exactOptional(),
        list_executed_pipelines: z.boolean().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.array(
          z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
        ),
      }),
    )
    .output(
      z.object({
        errors: z
          .boolean()
          .meta({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
        items: z
          .array(z.record(z.string(), GlobalBulkResponseItemSchema))
          .meta({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
        took: z
          .number()
          .meta({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
        ingest_took: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        include_source_on_error: z.boolean().default(true).exactOptional(),
        list_executed_pipelines: z.boolean().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.array(
          z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
        ),
      }),
    )
    .output(
      z.object({
        errors: z
          .boolean()
          .meta({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
        items: z
          .array(z.record(z.string(), GlobalBulkResponseItemSchema))
          .meta({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
        took: z
          .number()
          .meta({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
        ingest_took: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCcrFollow: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('0').exactOptional(),
        data_stream_name: z
          .string()
          .meta({
            description:
              'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
          })
          .exactOptional(),
        leader_index: TypesIndexNameSchema.meta({
          description: 'The name of the index in the leader cluster to follow.',
        }),
        max_outstanding_read_requests: z
          .number()
          .meta({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          })
          .exactOptional(),
        max_outstanding_write_requests: z
          .number()
          .meta({
            description: 'The maximum number of outstanding write requests on the follower.',
          })
          .exactOptional(),
        max_read_request_operation_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
          })
          .exactOptional(),
        max_read_request_size: TypesByteSizeSchema.meta({
          description:
            'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
        }).exactOptional(),
        max_retry_delay: TypesDurationSchema.meta({
          description:
            'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
        }).exactOptional(),
        max_write_buffer_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
          })
          .exactOptional(),
        max_write_buffer_size: TypesByteSizeSchema.meta({
          description:
            'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
        }).exactOptional(),
        max_write_request_operation_count: z
          .number()
          .meta({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
          })
          .exactOptional(),
        max_write_request_size: TypesByteSizeSchema.meta({
          description:
            'The maximum total bytes of operations per bulk write request executed on the follower.',
        }).exactOptional(),
        read_poll_timeout: TypesDurationSchema.meta({
          description:
            'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
        }).exactOptional(),
        remote_cluster: z
          .string()
          .meta({ description: 'The remote cluster containing the leader index.' }),
        settings: IndicesTypesIndexSettingsSchema.meta({
          description: 'Settings to override from the leader index.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        follow_index_created: z.boolean(),
        follow_index_shards_acked: z.boolean(),
        index_following_started: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrInfo: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ follower_indices: z.array(CcrFollowInfoFollowerIndexSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCcrStats: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z
          .array(CcrTypesFollowIndexStatsSchema)
          .meta({ description: 'An array of follower index statistics.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrForgetFollower: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        follower_cluster: z.string().exactOptional(),
        follower_index: TypesIndexNameSchema.exactOptional(),
        follower_index_uuid: TypesUuidSchema.exactOptional(),
        leader_remote_cluster: z.string().exactOptional(),
      }),
    )
    .output(z.object({ _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrPauseFollow: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrResumeFollow: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        max_outstanding_read_requests: z.number().exactOptional(),
        max_outstanding_write_requests: z.number().exactOptional(),
        max_read_request_operation_count: z.number().exactOptional(),
        max_read_request_size: z.string().exactOptional(),
        max_retry_delay: TypesDurationSchema.exactOptional(),
        max_write_buffer_count: z.number().exactOptional(),
        max_write_buffer_size: z.string().exactOptional(),
        max_write_request_operation_count: z.number().exactOptional(),
        max_write_request_size: z.string().exactOptional(),
        read_poll_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCcrUnfollow: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        min_score: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        terminate_after: z.number().exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        min_score: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        terminate_after: z.number().exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        include_source_on_error: z.boolean().default(true).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        body: z.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        include_source_on_error: z.boolean().default(true).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        body: z.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_exclude_vectors: z.boolean().default(false).exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    )
    .output(GlobalGetGetResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        include_source_on_error: z.boolean().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        include_source_on_error: z.boolean().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort').exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        from: z.number().default(0).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_docs: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        request_cache: z.boolean().exactOptional(),
        requests_per_second: z.number().default(-1).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        q: z.string().exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        scroll_size: z.number().default(1000).exactOptional(),
        search_timeout: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        slices: TypesSlicesSchema.default('1').exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: z.boolean().exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The documents to delete specified with Query DSL.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Slice the request manually using the provided slice ID and total number of slices.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        batches: z
          .number()
          .meta({
            description: 'The number of scroll responses pulled back by the delete by query.',
          })
          .exactOptional(),
        deleted: z
          .number()
          .meta({ description: 'The number of documents that were successfully deleted.' })
          .exactOptional(),
        failures: z
          .array(TypesBulkByPaginatedSearchFailureSchema)
          .meta({
            description:
              'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
          })
          .exactOptional(),
        noops: z
          .number()
          .meta({
            description:
              'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
          })
          .exactOptional(),
        requests_per_second: z
          .number()
          .meta({
            description:
              'The number of requests per second effectively run during the delete by query.',
          })
          .exactOptional(),
        retries: TypesRetriesSchema.meta({
          description:
            'The number of retries attempted by delete by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
        }).exactOptional(),
        slice_id: z.number().exactOptional(),
        slices: z
          .array(TypesReindexStatusSchema)
          .meta({ description: 'Status of each slice if the delete by query was sliced' })
          .exactOptional(),
        task: TypesTaskIdSchema.exactOptional(),
        throttled: TypesDurationSchema.exactOptional(),
        throttled_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
        }).exactOptional(),
        throttled_until: TypesDurationSchema.exactOptional(),
        throttled_until_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'This field should always be equal to zero in a `_delete_by_query` response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
        }).exactOptional(),
        timed_out: z
          .boolean()
          .meta({
            description:
              'If `true`, some requests run during the delete by query operation timed out.',
          })
          .exactOptional(),
        took: TypesDurationValueUnitMillisSchema.meta({
          description: 'The number of milliseconds from start to end of the whole operation.',
        }).exactOptional(),
        total: z
          .number()
          .meta({ description: 'The number of documents that were successfully processed.' })
          .exactOptional(),
        version_conflicts: z
          .number()
          .meta({ description: 'The number of version conflicts that the delete by query hit.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexEqlSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        allow_partial_sequence_results: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(true).exactOptional(),
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
        keep_on_completion: z.boolean().default(false).exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
        query: z.string().meta({ description: 'EQL query you wish to run.' }),
        case_sensitive: z.boolean().exactOptional(),
        event_category_field: TypesFieldSchema.default('event.category')
          .meta({
            description:
              'Field containing the event classification, such as process, file, or network.',
          })
          .exactOptional(),
        tiebreaker_field: TypesFieldSchema.meta({
          description: 'Field used to sort hits with the same timestamp in ascending order',
        }).exactOptional(),
        timestamp_field: TypesFieldSchema.default('@timestamp')
          .meta({ description: 'Field containing event timestamp.' })
          .exactOptional(),
        fetch_size: TypesUintSchema.default(1000)
          .meta({
            description: 'Maximum number of events to search at a time for sequence queries.',
          })
          .exactOptional(),
        filter: z
          .xor([TypesQueryDslQueryContainerSchema, z.array(TypesQueryDslQueryContainerSchema)])
          .meta({
            description:
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          })
          .exactOptional(),
        size: TypesUintSchema.meta({
          description:
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
        }).exactOptional(),
        fields: z
          .xor([TypesQueryDslFieldAndFormatSchema, z.array(TypesQueryDslFieldAndFormatSchema)])
          .meta({
            description:
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          })
          .exactOptional(),
        result_position: EqlSearchResultPositionSchema.default('tail').exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        max_samples_per_key: z
          .number()
          .default(1)
          .meta({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          })
          .exactOptional(),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexEqlSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        allow_partial_sequence_results: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(true).exactOptional(),
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
        keep_on_completion: z.boolean().default(false).exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
        query: z.string().meta({ description: 'EQL query you wish to run.' }),
        case_sensitive: z.boolean().exactOptional(),
        event_category_field: TypesFieldSchema.default('event.category')
          .meta({
            description:
              'Field containing the event classification, such as process, file, or network.',
          })
          .exactOptional(),
        tiebreaker_field: TypesFieldSchema.meta({
          description: 'Field used to sort hits with the same timestamp in ascending order',
        }).exactOptional(),
        timestamp_field: TypesFieldSchema.default('@timestamp')
          .meta({ description: 'Field containing event timestamp.' })
          .exactOptional(),
        fetch_size: TypesUintSchema.default(1000)
          .meta({
            description: 'Maximum number of events to search at a time for sequence queries.',
          })
          .exactOptional(),
        filter: z
          .xor([TypesQueryDslQueryContainerSchema, z.array(TypesQueryDslQueryContainerSchema)])
          .meta({
            description:
              'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          })
          .exactOptional(),
        size: TypesUintSchema.meta({
          description:
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
        }).exactOptional(),
        fields: z
          .xor([TypesQueryDslFieldAndFormatSchema, z.array(TypesQueryDslFieldAndFormatSchema)])
          .meta({
            description:
              'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          })
          .exactOptional(),
        result_position: EqlSearchResultPositionSchema.default('tail').exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        max_samples_per_key: z
          .number()
          .default(1)
          .meta({
            description:
              'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          })
          .exactOptional(),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: z.boolean(),
        explanation: GlobalExplainExplanationDetailSchema.exactOptional(),
        get: TypesInlineGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        q: z.string().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        _index: TypesIndexNameSchema,
        _id: TypesIdSchema,
        matched: z.boolean(),
        explanation: GlobalExplainExplanationDetailSchema.exactOptional(),
        get: TypesInlineGetSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        filters: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_empty_fields: z.boolean().default(true).exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: TypesIndicesSchema.meta({
          description:
            'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        }),
        fields: z.record(z.string(), z.record(z.string(), GlobalFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        filters: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_empty_fields: z.boolean().default(true).exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: TypesIndicesSchema.meta({
          description:
            'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        }),
        fields: z.record(z.string(), z.record(z.string(), GlobalFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetGlobalCheckpoints: t.procedure
    .input(
      z.object({
        index: z.xor([TypesIndexNameSchema, TypesIndexAliasSchema]),
        wait_for_advance: z.boolean().default(false).exactOptional(),
        wait_for_index: z.boolean().default(false).exactOptional(),
        checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({ global_checkpoints: z.array(FleetTypesCheckpointSchema), timed_out: z.boolean() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetMsearch: t.procedure
    .input(
      z.object({
        index: z.xor([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetMsearch: t.procedure
    .input(
      z.object({
        index: z.xor([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFleetFleetSearch: t.procedure
    .input(
      z.object({
        index: z.xor([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: z.boolean().exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().exactOptional(),
        batched_reduce_size: z.number().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().exactOptional(),
        from: z.number().exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        wait_for_checkpoints_timeout: TypesDurationSchema.default('30s').exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFleetFleetSearch: t.procedure
    .input(
      z.object({
        index: z.xor([TypesIndexNameSchema, TypesIndexAliasSchema]),
        allow_no_indices: z.boolean().exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().exactOptional(),
        batched_reduce_size: z.number().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.number().exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().exactOptional(),
        from: z.number().exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        wait_for_checkpoints_timeout: TypesDurationSchema.default('30s').exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexGraphExplore: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        connections: GraphTypesHopSchema.meta({
          description:
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        }).exactOptional(),
        controls: GraphTypesExploreControlsSchema.meta({
          description: 'Direct the Graph API how to build the graph.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        }).exactOptional(),
        vertices: z
          .array(GraphTypesVertexDefinitionSchema)
          .meta({
            description:
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(GraphTypesConnectionSchema),
        failures: z.array(TypesShardFailureSchema),
        timed_out: z.boolean(),
        took: z.number(),
        vertices: z.array(GraphTypesVertexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexGraphExplore: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        connections: GraphTypesHopSchema.meta({
          description:
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
        }).exactOptional(),
        controls: GraphTypesExploreControlsSchema.meta({
          description: 'Direct the Graph API how to build the graph.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description:
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
        }).exactOptional(),
        vertices: z
          .array(GraphTypesVertexDefinitionSchema)
          .meta({
            description:
              'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(GraphTypesConnectionSchema),
        failures: z.array(TypesShardFailureSchema),
        timed_out: z.boolean(),
        took: z.number(),
        vertices: z.array(GraphTypesVertexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIlmExplain: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        only_errors: z.boolean().exactOptional(),
        only_managed: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ indices: z.record(z.string(), IlmExplainLifecycleLifecycleExplainSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRemove: t.procedure
    .input(z.object({ index: TypesIndexNameSchema }))
    .output(z.object({ failed_indexes: z.array(TypesIndexNameSchema), has_failures: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIlmRetry: t.procedure
    .input(z.object({ index: TypesIndexNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        include_source_on_error: z.boolean().default(true).exactOptional(),
        op_type: TypesOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.object({}),
      }),
    )
    .output(TypesWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBlockBlock: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        shards_acknowledged: z.boolean(),
        indices: z.array(IndicesAddBlockAddIndicesBlockStatusSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexBlockBlock: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        block: IndicesTypesIndicesBlockOptionsSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        indices: z.array(IndicesRemoveBlockRemoveIndicesBlockStatusSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAnalyze: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        analyzer: z
          .string()
          .meta({
            description:
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(TypesAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: TypesFieldSchema.meta({
          description:
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
        }).exactOptional(),
        filter: z
          .array(TypesAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.meta({
          description:
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
        }).exactOptional(),
        tokenizer: TypesAnalysisTokenizerSchema.meta({
          description: 'Tokenizer to use to convert text into tokens.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata: z.boolean().exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        query: z.boolean().exactOptional(),
        request: z.boolean().exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        indices: z.record(z.string(), IndicesCloseCloseIndexResultSchema),
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        features: IndicesGetFeaturesSchema.default(
          "['aliases', 'mappings', 'settings']",
        ).exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
        }).exactOptional(),
        settings: IndicesTypesIndexSettingsSchema.meta({
          description: 'Configuration options for the index.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        index: TypesIndexNameSchema,
        shards_acknowledged: z.boolean(),
        acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query used to limit documents the alias can access.',
        }).exactOptional(),
        index_routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          })
          .exactOptional(),
        routing: z
          .string()
          .meta({
            description:
              'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
        search_routing: z
          .string()
          .meta({
            description:
              'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(IndicesTypesAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDiskUsage: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flush: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        run_expensive_tasks: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDownsampleTargetIndex: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target_index: TypesIndexNameSchema,
        fixed_interval: TypesDurationLargeSchema.meta({
          description: 'The interval at which to aggregate the original time series index.',
        }),
        sampling_method: IndicesTypesSamplingMethodSchema.meta({
          description:
            'The sampling method used to reduce the documents; it can be either `aggregate` or `last_value`. Defaults to `aggregate`.',
        }).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexLifecycleExplain: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldUsageStats: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
      }),
    )
    .output(IndicesFieldUsageStatsFieldsUsageBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        force: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        force: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flush: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        max_num_segments: z.number().exactOptional(),
        only_expunge_deletes: z.boolean().default(false).exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        fields: TypesFieldsSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        write_index_only: z.boolean().default(false).exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: TypesMappingDynamicMappingSchema.meta({
          description: 'Controls whether new fields are added dynamically.',
        }).exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          })
          .exactOptional(),
        dynamic_templates: z
          .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: TypesMappingFieldNamesFieldSchema.meta({
          description: 'Control whether field names are enabled for the index.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description:
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        }).exactOptional(),
        numeric_detection: z
          .boolean()
          .default(false)
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), TypesMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: TypesMappingRoutingFieldSchema.meta({
          description: 'Enable making a routing value required on indexed documents.',
        }).exactOptional(),
        _source: TypesMappingSourceFieldSchema.meta({
          description: 'Control whether the _source field is enabled on the index.',
        }).exactOptional(),
        runtime: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Mapping of runtime fields for the index.',
        }).exactOptional(),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        write_index_only: z.boolean().default(false).exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: TypesMappingDynamicMappingSchema.meta({
          description: 'Controls whether new fields are added dynamically.',
        }).exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          })
          .exactOptional(),
        dynamic_templates: z
          .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: TypesMappingFieldNamesFieldSchema.meta({
          description: 'Control whether field names are enabled for the index.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description:
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
        }).exactOptional(),
        numeric_detection: z
          .boolean()
          .default(false)
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), TypesMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: TypesMappingRoutingFieldSchema.meta({
          description: 'Enable making a routing value required on indexed documents.',
        }).exactOptional(),
        _source: TypesMappingSourceFieldSchema.meta({
          description: 'Control whether the _source field is enabled on the index.',
        }).exactOptional(),
        runtime: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Mapping of runtime fields for the index.',
        }).exactOptional(),
      }),
    )
    .output(TypesIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preserve_existing: z.boolean().default(false).exactOptional(),
        reopen: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        mode: z.string().exactOptional(),
        routing_path: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        soft_deletes: IndicesTypesSoftDeletesSchema.exactOptional(),
        sort: IndicesTypesIndexSegmentSortSchema.exactOptional(),
        number_of_shards: z.xor([z.number(), z.string()]).default(1).exactOptional(),
        number_of_replicas: z.xor([z.number(), z.string()]).default(0).exactOptional(),
        number_of_routing_shards: z.number().exactOptional(),
        check_on_startup: IndicesTypesIndexCheckOnStartupSchema.default('false').exactOptional(),
        codec: z.string().default('LZ4').exactOptional(),
        routing_partition_size: SpecUtilsStringifiedintegerSchema.default(1).exactOptional(),
        load_fixed_bitset_filters_eagerly: z.boolean().default(true).exactOptional(),
        hidden: z.xor([z.boolean(), z.string()]).default(false).exactOptional(),
        auto_expand_replicas: z
          .xor([z.string(), SpecUtilsNullValueSchema])
          .default('false')
          .exactOptional(),
        merge: IndicesTypesMergeSchema.exactOptional(),
        search: IndicesTypesSettingsSearchSchema.exactOptional(),
        refresh_interval: TypesDurationSchema.default('1s').exactOptional(),
        max_result_window: SpecUtilsStringifiedintegerSchema.default(10000).exactOptional(),
        max_inner_result_window: z.number().default(100).exactOptional(),
        max_rescore_window: z.number().default(10000).exactOptional(),
        max_docvalue_fields_search: z.number().default(100).exactOptional(),
        max_script_fields: z.number().default(32).exactOptional(),
        max_ngram_diff: z.number().default(1).exactOptional(),
        max_shingle_diff: z.number().default(3).exactOptional(),
        blocks: IndicesTypesIndexSettingBlocksSchema.exactOptional(),
        max_refresh_listeners: z.number().exactOptional(),
        analyze: IndicesTypesSettingsAnalyzeSchema.meta({
          description:
            'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices',
          },
        }).exactOptional(),
        highlight: IndicesTypesSettingsHighlightSchema.exactOptional(),
        max_terms_count: z.number().default(65536).exactOptional(),
        max_regex_length: z.number().default(1000).exactOptional(),
        routing: IndicesTypesIndexRoutingSchema.exactOptional(),
        unassigned: IndicesTypesIndexSettingsUnassignedSchema.exactOptional(),
        gc_deletes: TypesDurationSchema.default('60s').exactOptional(),
        default_pipeline: TypesPipelineNameSchema.default('_none').exactOptional(),
        final_pipeline: TypesPipelineNameSchema.default('_none').exactOptional(),
        lifecycle: IndicesTypesIndexSettingsLifecycleSchema.exactOptional(),
        provided_name: TypesNameSchema.exactOptional(),
        creation_date: SpecUtilsStringifiedEpochTimeUnitMillisSchema.exactOptional(),
        creation_date_string: TypesDateTimeSchema.exactOptional(),
        uuid: TypesUuidSchema.exactOptional(),
        version: IndicesTypesIndexVersioningSchema.exactOptional(),
        verified_before_close: z.xor([z.boolean(), z.string()]).exactOptional(),
        format: z.xor([z.string(), z.number()]).exactOptional(),
        max_slices_per_scroll: z.number().exactOptional(),
        translog: IndicesTypesTranslogSchema.exactOptional(),
        query_string: IndicesTypesSettingsQueryStringSchema.exactOptional(),
        priority: z.xor([z.number(), z.string()]).exactOptional(),
        top_metrics_max_size: z.number().exactOptional(),
        analysis: IndicesTypesIndexSettingsAnalysisSchema.exactOptional(),
        settings: IndicesTypesIndexSettingsSchema.exactOptional(),
        time_series: IndicesTypesIndexSettingsTimeSeriesSchema.exactOptional(),
        queries: IndicesTypesQueriesSchema.exactOptional(),
        requests: IndicesTypesRequestsSchema.exactOptional(),
        similarity: z
          .record(z.string(), IndicesTypesSettingsSimilaritySchema)
          .meta({
            description:
              'Configure custom similarity settings to customize how search results are scored.',
          })
          .exactOptional(),
        mapping: IndicesTypesMappingLimitSettingsSchema.meta({
          description: 'Enable or disable dynamic mapping for an index.',
        }).exactOptional(),
        'indexing.slowlog': IndicesTypesIndexingSlowlogSettingsSchema.exactOptional(),
        indexing_pressure: IndicesTypesIndexingPressureSchema.meta({
          description: 'Configure indexing back pressure limits.',
        }).exactOptional(),
        store: IndicesTypesStorageSchema.meta({
          description:
            'The store module allows you to control how index data is stored and accessed on disk.',
        }).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesTypesIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('closed').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean(), shards_acknowledged: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRecovery: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        active_only: z.boolean().default(false).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexReloadSearchAnalyzers: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexReloadSearchAnalyzers: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
      }),
    )
    .output(IndicesReloadSearchAnalyzersReloadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      z.object({
        alias: TypesIndexAliasSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        lazy: z.boolean().default(false).exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.meta({
          description:
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        }).exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        conditions: z.record(z.string(), z.boolean()),
        dry_run: z.boolean(),
        new_index: z.string(),
        old_index: z.string(),
        rolled_over: z.boolean(),
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      z.object({
        alias: TypesIndexAliasSchema,
        new_index: TypesIndexNameSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        lazy: z.boolean().default(false).exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.meta({
          description:
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
        }).exactOptional(),
        mappings: TypesMappingTypeMappingSchema.meta({
          description:
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        conditions: z.record(z.string(), z.boolean()),
        dry_run: z.boolean(),
        new_index: z.string(),
        old_index: z.string(),
        rolled_over: z.boolean(),
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        vector_formats: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        status: z
          .xor([
            IndicesShardStoresShardStoreStatusSchema,
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ])
          .exactOptional(),
      }),
    )
    .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        shards_acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        shards_acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        shards_acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        target: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        aliases: z
          .record(z.string(), IndicesTypesAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        shards_acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        metric: TypesCommonStatsFlagsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        all_shards: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        rewrite: z.boolean().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: TypesShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexValidateQuery: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        all_shards: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        rewrite: z.boolean().default(false).exactOptional(),
        q: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Query in the Lucene query string syntax.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: TypesShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .output(
      z.object({
        cluster_name: TypesNameSchema.meta({ description: "The responding cluster's name." }),
        cluster_uuid: TypesUuidSchema,
        name: TypesNameSchema.meta({ description: "The responding node's name." }),
        tagline: z.string(),
        version: TypesElasticsearchVersionInfoSchema.meta({
          description:
            'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
        }),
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
      z.object({
        index: TypesIndicesSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        field: TypesFieldSchema.meta({ description: 'The `dense_vector` field to evaluate.' }),
        k: z
          .number()
          .meta({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.meta({
          description: 'The source of the query vectors.',
        }),
        baseline: GlobalKnnEvalKnnEvalSettingsSchema.meta({
          description:
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        }).exactOptional(),
        knn_settings: z
          .array(GlobalKnnEvalKnnEvalSettingsSchema)
          .meta({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
        allow_exact_baseline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        query_source: GlobalKnnEvalKnnEvalQuerySourceSummarySchema.meta({
          description:
            'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline: GlobalKnnEvalKnnEvalReportedSettingsSchema.meta({
          description:
            'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline_took_ms: TypesDurationValueUnitMillisSchema.meta({
          description:
            'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline_vector_ops: z
          .number()
          .meta({
            description:
              'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        baseline_vector_ops_kind: GlobalKnnEvalKnnEvalVectorOpsKindSchema.meta({
          description:
            'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        results: z
          .array(GlobalKnnEvalKnnEvalResultSchema)
          .meta({
            description:
              'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        failures: z
          .record(z.string(), GlobalKnnEvalKnnEvalFailureSchema)
          .meta({
            description:
              'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        task: TypesTaskIdSchema.meta({
          description:
            'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexKnnEval: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        field: TypesFieldSchema.meta({ description: 'The `dense_vector` field to evaluate.' }),
        k: z
          .number()
          .meta({
            description:
              'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
          }),
        query_source: GlobalKnnEvalKnnEvalQuerySourceSchema.meta({
          description: 'The source of the query vectors.',
        }),
        baseline: GlobalKnnEvalKnnEvalSettingsSchema.meta({
          description:
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
        }).exactOptional(),
        knn_settings: z
          .array(GlobalKnnEvalKnnEvalSettingsSchema)
          .meta({
            description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
          }),
        allow_exact_baseline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        query_source: GlobalKnnEvalKnnEvalQuerySourceSummarySchema.meta({
          description:
            'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline: GlobalKnnEvalKnnEvalReportedSettingsSchema.meta({
          description:
            'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline_took_ms: TypesDurationValueUnitMillisSchema.meta({
          description:
            'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        baseline_vector_ops: z
          .number()
          .meta({
            description:
              'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        baseline_vector_ops_kind: GlobalKnnEvalKnnEvalVectorOpsKindSchema.meta({
          description:
            'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
        results: z
          .array(GlobalKnnEvalKnnEvalResultSchema)
          .meta({
            description:
              'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        failures: z
          .record(z.string(), GlobalKnnEvalKnnEvalFailureSchema)
          .meta({
            description:
              'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
          })
          .exactOptional(),
        task: TypesTaskIdSchema.meta({
          description:
            'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.default('false').exactOptional(),
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        docs: z
          .array(GlobalMgetResponseItemSchema)
          .meta({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.default('false').exactOptional(),
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        docs: z
          .array(GlobalMgetResponseItemSchema)
          .meta({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMigrationDeprecations: t.procedure
    .input(z.object({ index: TypesIndexNameSchema }))
    .output(
      z.object({
        cluster_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({ description: 'Cluster-level deprecation warnings.' }),
        index_settings: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({
            description:
              'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          }),
        data_streams: z.record(z.string(), z.array(MigrationDeprecationsDeprecationSchema)),
        node_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({
            description:
              'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          }),
        ml_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({ description: 'Machine learning-related deprecation warnings.' }),
        templates: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({
            description:
              'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          }),
        ilm_policies: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({ description: 'ILM policy warnings are sectioned off per policy.' }),
        repositories: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({ description: 'Snapshot repository warnings are sectioned off per repository.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        body: z.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        body: z.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        ids: z.array(TypesIdSchema).exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        ids: z.array(TypesIdSchema).exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPit: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        keep_alive: TypesDurationSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        allow_partial_search_results: z.boolean().default(false).exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Filter indices if the provided query rewrites to `match_none` on every shard.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: TypesShardStatisticsSchema.meta({ description: 'Shards used to create the PIT' }),
        id: TypesIdSchema,
        _clusters: TypesClusterStatisticsSchema.meta({
          description:
            'Metadata about the clusters involved in the request, returned when the request targets\none or more remote clusters.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), GlobalRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.record(z.string(), z.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRankEval: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), GlobalRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.record(z.string(), z.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupData: t.procedure
    .input(z.object({ index: TypesIdsSchema }))
    .output(z.record(z.string(), RollupGetRollupIndexCapsIndexCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRollupSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Specifies aggregations.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Specifies a DSL query that is subject to some limitations.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
          },
        }).exactOptional(),
        size: z
          .number()
          .meta({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        terminated_early: z.boolean().exactOptional(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRollupSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Specifies aggregations.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Specifies a DSL query that is subject to some limitations.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
          },
        }).exactOptional(),
        size: z
          .number()
          .meta({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        terminated_early: z.boolean().exactOptional(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(512).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().default(0).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        track_scores: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().default(false).exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_exclude_vectors: z.boolean().default(false).exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(512).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().default(0).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        track_scores: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().default(false).exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_exclude_vectors: z.boolean().default(false).exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMvtFieldZoomXY: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        exact_bounds: z.boolean().default(false).exactOptional(),
        extent: z.number().default(4096).exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.default('geotile').exactOptional(),
        grid_precision: z.number().default(8).exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid').exactOptional(),
        size: z.number().default(10000).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        with_labels: z.boolean().default(false).exactOptional(),
        aggs: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          })
          .exactOptional(),
        buffer: z
          .number()
          .default(5)
          .meta({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          })
          .exactOptional(),
        fields: TypesFieldsSchema.meta({
          description:
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The query DSL used to filter documents for the search.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description:
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        }).exactOptional(),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMvtFieldZoomXY: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema,
        zoom: GlobalSearchMvtTypesZoomLevelSchema,
        x: GlobalSearchMvtTypesCoordinateSchema,
        y: GlobalSearchMvtTypesCoordinateSchema,
        exact_bounds: z.boolean().default(false).exactOptional(),
        extent: z.number().default(4096).exactOptional(),
        grid_agg: GlobalSearchMvtTypesGridAggregationTypeSchema.default('geotile').exactOptional(),
        grid_precision: z.number().default(8).exactOptional(),
        grid_type: GlobalSearchMvtTypesGridTypeSchema.default('grid').exactOptional(),
        size: z.number().default(10000).exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        with_labels: z.boolean().default(false).exactOptional(),
        aggs: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          })
          .exactOptional(),
        buffer: z
          .number()
          .default(5)
          .meta({
            description:
              'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          })
          .exactOptional(),
        fields: TypesFieldsSchema.meta({
          description:
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
        }).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The query DSL used to filter documents for the search.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description:
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
        }).exactOptional(),
      }),
    )
    .output(TypesMapboxVectorTilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: z.array(z.array(TypesNodeShardSchema)),
        indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: z.array(z.array(TypesNodeShardSchema)),
        indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchableSnapshotsCacheClear: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchableSnapshotsStats: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(z.object({ stats: z.object({}), total: z.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermsEnum: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema.meta({
          description:
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        }),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of matching terms to return.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          })
          .exactOptional(),
        case_insensitive: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          })
          .exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Filter an index shard if the provided query rewrites to `match_none`.',
        }).exactOptional(),
        string: z
          .string()
          .meta({
            description:
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          })
          .exactOptional(),
        search_after: z
          .string()
          .meta({
            description:
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: TypesShardStatisticsSchema,
        terms: z.array(z.string()),
        complete: z
          .boolean()
          .meta({
            description:
              'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermsEnum: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        field: TypesFieldSchema.meta({
          description:
            'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        }),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of matching terms to return.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          })
          .exactOptional(),
        case_insensitive: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, the provided search string is matched against index terms without case sensitivity.',
          })
          .exactOptional(),
        index_filter: TypesQueryDslQueryContainerSchema.meta({
          description: 'Filter an index shard if the provided query rewrites to `match_none`.',
        }).exactOptional(),
        string: z
          .string()
          .meta({
            description:
              "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          })
          .exactOptional(),
        search_after: z
          .string()
          .meta({
            description:
              'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: TypesShardStatisticsSchema,
        terms: z.array(z.string()),
        complete: z
          .boolean()
          .meta({
            description:
              'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: TypesIdSchema.exactOptional(),
        _index: TypesIndexNameSchema,
        term_vectors: z.record(z.string(), GlobalTermvectorsTermVectorSchema).exactOptional(),
        took: z.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: TypesIdSchema.exactOptional(),
        _index: TypesIndexNameSchema,
        term_vectors: z.record(z.string(), GlobalTermvectorsTermVectorSchema).exactOptional(),
        took: z.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: TypesIdSchema.exactOptional(),
        _index: TypesIndexNameSchema,
        term_vectors: z.record(z.string(), GlobalTermvectorsTermVectorSchema).exactOptional(),
        took: z.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: GlobalTermvectorsFilterSchema.meta({
          description:
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
          },
        }).exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: TypesIdSchema.exactOptional(),
        _index: TypesIndexNameSchema,
        term_vectors: z.record(z.string(), GlobalTermvectorsTermVectorSchema).exactOptional(),
        took: z.number(),
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        id: TypesIdSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: TypesSequenceNumberSchema.exactOptional(),
        include_source_on_error: z.boolean().default(true).exactOptional(),
        lang: z.string().default('painless').exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        retry_on_conflict: z.number().default(0).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        detect_noop: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          })
          .exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
          })
          .exactOptional(),
        doc_as_upsert: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          })
          .exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The script to run to update the document.',
        }).exactOptional(),
        scripted_upsert: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, run the script whether or not the document exists.' })
          .exactOptional(),
        upsert: z
          .object({})
          .meta({
            description:
              "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
          })
          .exactOptional(),
      }),
    )
    .output(GlobalUpdateUpdateWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        conflicts: TypesConflictsSchema.default('abort').exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        from: z.number().default(0).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_docs: z.number().exactOptional(),
        pipeline: z.string().exactOptional(),
        preference: z.string().exactOptional(),
        q: z.string().exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        request_cache: z.boolean().exactOptional(),
        requests_per_second: z.number().default(-1).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.default('5m').exactOptional(),
        scroll_size: z.number().default(1000).exactOptional(),
        search_timeout: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        slices: TypesSlicesSchema.default('1').exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        version: z.boolean().exactOptional(),
        version_type: z.boolean().exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The documents to update using the Query DSL.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The script to run to update the document source or metadata when updating.',
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Slice the request manually using the provided slice ID and total number of slices.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        batches: z
          .number()
          .meta({
            description: 'The number of scroll responses pulled back by the update by query.',
          })
          .exactOptional(),
        failures: z
          .array(TypesBulkByPaginatedSearchFailureSchema)
          .meta({
            description:
              'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
          })
          .exactOptional(),
        noops: z
          .number()
          .meta({
            description:
              'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
          })
          .exactOptional(),
        deleted: z
          .number()
          .meta({ description: 'The number of documents that were successfully deleted.' })
          .exactOptional(),
        requests_per_second: z
          .number()
          .meta({
            description:
              'The number of requests per second effectively run during the update by query.',
          })
          .exactOptional(),
        retries: TypesRetriesSchema.meta({
          description:
            'The number of retries attempted by update by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
        }).exactOptional(),
        slices: z
          .array(TypesReindexStatusSchema)
          .meta({ description: 'Status of each slice if the update by query was sliced' })
          .exactOptional(),
        task: TypesTaskIdSchema.exactOptional(),
        timed_out: z
          .boolean()
          .meta({ description: 'If true, some requests timed out during the update by query.' })
          .exactOptional(),
        took: TypesDurationValueUnitMillisSchema.meta({
          description: 'The number of milliseconds from start to end of the whole operation.',
        }).exactOptional(),
        total: z
          .number()
          .meta({ description: 'The number of documents that were successfully processed.' })
          .exactOptional(),
        updated: z
          .number()
          .meta({ description: 'The number of documents that were successfully updated.' })
          .exactOptional(),
        version_conflicts: z
          .number()
          .meta({ description: 'The number of version conflicts that the update by query hit.' })
          .exactOptional(),
        throttled: TypesDurationSchema.exactOptional(),
        throttled_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
        }).exactOptional(),
        throttled_until: TypesDurationSchema.exactOptional(),
        throttled_until_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'This field should always be equal to zero in an _update_by_query response.\nIt only has meaning when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
