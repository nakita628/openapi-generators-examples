import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonBatchSizeSchema,
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonDateTimeSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonHumanReadableByteCountSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonIndicesResponseBaseSchema,
  CommonIndicesSchema,
  CommonInlineGetSchema,
  CommonLevelSchema,
  CommonMappingDynamicMappingSchema,
  CommonMappingDynamicTemplateSchema,
  CommonMappingFieldNamesFieldSchema,
  CommonMappingPropertySchema,
  CommonMappingRoutingFieldSchema,
  CommonMappingSourceFieldSchema,
  CommonMappingTypeMappingSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeAttributesSchema,
  CommonNodeShardSchema,
  CommonOpTypeSchema,
  CommonOpenSearchVersionInfoSchema,
  CommonPipelineNameSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonScriptFieldSchema,
  CommonScriptSchema,
  CommonSearchTypeSchema,
  CommonSequenceNumberSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonSlicedScrollSchema,
  CommonSlicesSchema,
  CommonSortResultsSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonStringifiedEpochTimeUnitMillisSchema,
  CommonStringifiedIntegerSchema,
  CommonSuggestModeSchema,
  CommonTDocumentSchema,
  CommonTaskIdSchema,
  CommonTypeSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CommonWaitForActiveShardsSchema,
  CommonWriteResponseBaseSchema,
  CoreBulkBulkResponseSchema,
  CoreExplainExplanationSchema,
  CoreFieldCapsFieldCapabilitySchema,
  CoreGetGetResultBaseSchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreMsearchMultiSearchResultSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSearchResponseSchema,
  CoreSearchSearchResultSchema,
  CoreSearchShardsShardStoreIndexSchema,
  CoreSearchSourceConfigParamSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  CoreTermvectorsFilterSchema,
  CoreTermvectorsTermVectorSchema,
  CoreUpdateUpdateWriteResponseBaseSchema,
  IndicesAddBlockIndicesBlockOptionsSchema,
  IndicesAddBlockIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesCommonAliasSchema,
  IndicesCommonIndexCheckOnStartupSchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonIndexRoutingSchema,
  IndicesCommonIndexSegmentSortSchema,
  IndicesCommonIndexSettingBlocksSchema,
  IndicesCommonIndexSettingsAnalysisSchema,
  IndicesCommonIndexSettingsAnalyzeSchema,
  IndicesCommonIndexSettingsHighlightSchema,
  IndicesCommonIndexSettingsIndexingSchema,
  IndicesCommonIndexSettingsLifecycleSchema,
  IndicesCommonIndexSettingsMappingSchema,
  IndicesCommonIndexSettingsMergeSchema,
  IndicesCommonIndexSettingsQueriesSchema,
  IndicesCommonIndexSettingsQueryStringSchema,
  IndicesCommonIndexSettingsSchema,
  IndicesCommonIndexSettingsSearchSchema,
  IndicesCommonIndexSettingsSimilaritySchema,
  IndicesCommonIndexSettingsStarTreeSchema,
  IndicesCommonIndexSettingsStoreSchema,
  IndicesCommonIndexStateSchema,
  IndicesCommonIndexVersioningSchema,
  IndicesCommonIndexingPressureSchema,
  IndicesCommonIngestionSourceSchema,
  IndicesCommonReplicationTypeSchema,
  IndicesCommonSoftDeletesSchema,
  IndicesCommonTranslogDurabilitySchema,
  IndicesCommonTranslogSchema,
  IndicesCommonUpgradeVersionStatusSchema,
  IndicesGetAliasIndexAliasesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsAllIndicesStatsSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesStatsMetricSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  IngestionCommonGetIngestionStateResponseSchema,
  IngestionCommonPauseIngestionResponseSchema,
  IngestionCommonResetSettingsSchema,
  IngestionCommonResumeIngestionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        cluster_name: CommonNameSchema,
        cluster_uuid: CommonUuidSchema,
        name: CommonNameSchema,
        tagline: v.string(),
        version: CommonOpenSearchVersionInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      v.object({
        alias: CommonIndexAliasSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
        ),
        conditions: v.optional(IndicesRolloverRolloverConditionsSchema),
        mappings: v.optional(CommonMappingTypeMappingSchema),
        settings: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({
          conditions: v.record(v.string(), v.boolean()),
          dry_run: v.boolean(),
          new_index: v.string(),
          old_index: v.string(),
          rolled_over: v.boolean(),
          shards_acknowledged: v.boolean(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      v.object({
        alias: CommonIndexAliasSchema,
        new_index: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description(
              'Aliases for the target index.\nData streams do not support this parameter.',
            ),
          ),
        ),
        conditions: v.optional(IndicesRolloverRolloverConditionsSchema),
        mappings: v.optional(CommonMappingTypeMappingSchema),
        settings: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Configuration options for the index.\nData streams do not support this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({
          conditions: v.record(v.string(), v.boolean()),
          dry_run: v.boolean(),
          new_index: v.string(),
          old_index: v.string(),
          rolled_over: v.boolean(),
          shards_acknowledged: v.boolean(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the index.'),
          ),
        ),
        mappings: v.optional(CommonMappingTypeMappingSchema),
        settings: v.optional(IndicesCommonIndexSettingsSchema),
      }),
    )
    .output(
      v.object({
        index: CommonIndexNameSchema,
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
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAlias: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliases: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        alias: v.optional(v.string()),
        filter: v.optional(CommonQueryDslQueryContainerSchema),
        index_routing: v.optional(CommonRoutingSchema),
        is_write_index: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            ),
          ),
        ),
        routing: v.optional(CommonRoutingSchema),
        search_routing: v.optional(CommonRoutingSchema),
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      v.object({
        index: v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
            v.array(CommonAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the response includes token attributes and additional details.',
            ),
          ),
        ),
        field: v.optional(CommonFieldSchema),
        filter: v.optional(
          v.pipe(
            v.array(CommonAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(IndicesAnalyzeTextToAnalyzeSchema),
        tokenizer: v.optional(CommonAnalysisTokenizerSchema),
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
        index: v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
            v.array(CommonAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the response includes token attributes and additional details.',
            ),
          ),
        ),
        field: v.optional(CommonFieldSchema),
        filter: v.optional(
          v.pipe(
            v.array(CommonAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(IndicesAnalyzeTextToAnalyzeSchema),
        tokenizer: v.optional(CommonAnalysisTokenizerSchema),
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
  putIndexBlockBlock: t.procedure
    .input(
      v.object({
        block: IndicesAddBlockIndicesBlockOptionsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({
          shards_acknowledged: v.boolean(),
          indices: v.array(IndicesAddBlockIndicesBlockStatusSchema),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulkStream: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(CommonBatchSizeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulkStream: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(CommonBatchSizeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata: v.optional(v.boolean()),
        fields: v.optional(CommonFieldsSchema),
        file: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        query: v.optional(v.boolean()),
        request: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the target index.')),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the target index.')),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({
          indices: v.record(v.string(), IndicesCloseCloseIndexResultSchema),
          shards_acknowledged: v.boolean(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        min_score: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        terminated_early: v.optional(v.boolean()),
        count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        min_score: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        terminated_early: v.optional(v.boolean()),
        count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The document')),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The document')),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        conflicts: v.optional(CommonConflictsSchema),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_docs: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        request_cache: v.optional(v.boolean()),
        requests_per_second: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        scroll_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        search_timeout: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Deprecated, use `max_docs` instead.'),
          ),
        ),
        slices: v.optional(CommonSlicesSchema),
        sort: v.optional(v.array(v.string())),
        stats: v.optional(v.array(v.string())),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(v.boolean()),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.union([
        CommonBulkByScrollResponseBaseSchema,
        v.partial(v.object({ task: CommonTaskIdSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        if_primary_term: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The document')),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CoreGetGetResultBaseSchema,
        v.partial(v.object({ _source: CommonTDocumentSchema })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The document')),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The document')),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string(), '_all'),
        lenient: v.optional(v.boolean()),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        _type: v.optional(CommonTypeSchema),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: v.boolean(),
        explanation: v.optional(CoreExplainExplanationSchema),
        get: v.optional(
          v.intersect([
            CommonInlineGetSchema,
            v.partial(v.object({ _source: CommonTDocumentSchema })),
          ]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string(), '_all'),
        lenient: v.optional(v.boolean()),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        _type: v.optional(CommonTypeSchema),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: v.boolean(),
        explanation: v.optional(CoreExplainExplanationSchema),
        get: v.optional(
          v.intersect([
            CommonInlineGetSchema,
            v.partial(v.object({ _source: CommonTDocumentSchema })),
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fields: v.optional(CommonFieldsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        include_unmapped: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index_filter: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        indices: CommonIndicesSchema,
        fields: v.record(v.string(), v.record(v.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fields: v.optional(CommonFieldsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        include_unmapped: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index_filter: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        indices: CommonIndicesSchema,
        fields: v.record(v.string(), v.record(v.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        force: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        wait_if_ongoing: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        force: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        wait_if_ongoing: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flush: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean()),
        max_num_segments: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        only_expunge_deletes: v.optional(v.boolean()),
        primary_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
          ),
        ),
        wait_for_completion: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonShardsOperationResponseBaseSchema,
        v.partial(
          v.object({
            task: v.pipe(
              v.string(),
              v.description(
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        write_index_only: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(CommonMappingDynamicMappingSchema),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.union([
              v.record(v.string(), CommonMappingDynamicTemplateSchema),
              v.array(v.record(v.string(), CommonMappingDynamicTemplateSchema)),
            ]),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(CommonMappingFieldNamesFieldSchema),
        _meta: v.optional(CommonMetadataSchema),
        numeric_detection: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically map strings into numeric data types for all fields.'),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), CommonMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(CommonMappingRoutingFieldSchema),
        _source: v.optional(CommonMappingSourceFieldSchema),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        write_index_only: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        date_detection: v.optional(
          v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
        ),
        dynamic: v.optional(CommonMappingDynamicMappingSchema),
        dynamic_date_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            ),
          ),
        ),
        dynamic_templates: v.optional(
          v.pipe(
            v.union([
              v.record(v.string(), CommonMappingDynamicTemplateSchema),
              v.array(v.record(v.string(), CommonMappingDynamicTemplateSchema)),
            ]),
            v.description('Specify dynamic templates for the mapping.'),
          ),
        ),
        _field_names: v.optional(CommonMappingFieldNamesFieldSchema),
        _meta: v.optional(CommonMetadataSchema),
        numeric_detection: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically map strings into numeric data types for all fields.'),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), CommonMappingPropertySchema),
            v.description(
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            ),
          ),
        ),
        _routing: v.optional(CommonMappingRoutingFieldSchema),
        _source: v.optional(CommonMappingSourceFieldSchema),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      v.object({
        fields: CommonFieldsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        include_defaults: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(CommonIdsSchema),
      }),
    )
    .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(CommonIdsSchema),
      }),
    )
    .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_partial_results: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_partial_results: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        ids: v.optional(v.array(CommonIdSchema)),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMtermvectorsOperationSchema),
            v.description('Array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        ids: v.optional(v.array(CommonIdSchema)),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMtermvectorsOperationSchema),
            v.description('Array of existing or artificial documents.'),
          ),
        ),
      }),
    )
    .output(v.object({ docs: v.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.union([
        v.partial(v.strictObject({ task: CommonTaskIdSchema })),
        v.strictObject({ acknowledged: v.boolean(), shards_acknowledged: v.boolean() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRankEval: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRecovery: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        active_only: v.optional(v.boolean(), false),
        detailed: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          512,
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        include_named_queries_score: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        phase_took: v.optional(v.boolean(), false),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sort: v.optional(CommonStringOrStringArraySchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(CommonFieldsSchema),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(v.boolean()),
        track_total_hits: v.optional(CoreSearchTrackHitsSchema),
        typed_keys: v.optional(v.boolean()),
        verbose_pipeline: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        collapse: v.optional(CoreSearchFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.any(),
            v.description('Configuration of search extensions defined by OpenSearch plugins.'),
          ),
        ),
        highlight: v.optional(CoreSearchHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              ),
            ),
            v.description('Boosts the `_score` of documents from specified indexes.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            ),
          ),
        ),
        post_filter: v.optional(CommonQueryDslQueryContainerSchema),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            ),
          ),
        ),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        rescore: v.optional(
          v.pipe(
            v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), CommonScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(CommonSortResultsSchema),
        slice: v.optional(CommonSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(CoreSearchSuggesterSchema),
        pit: v.optional(CoreSearchPointInTimeReferenceSchema),
        derived: v.optional(v.record(v.string(), CommonDerivedFieldSchema)),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          512,
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        include_named_queries_score: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        phase_took: v.optional(v.boolean(), false),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sort: v.optional(CommonStringOrStringArraySchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(CommonFieldsSchema),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(v.boolean()),
        track_total_hits: v.optional(CoreSearchTrackHitsSchema),
        typed_keys: v.optional(v.boolean()),
        verbose_pipeline: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        collapse: v.optional(CoreSearchFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.any(),
            v.description('Configuration of search extensions defined by OpenSearch plugins.'),
          ),
        ),
        highlight: v.optional(CoreSearchHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              ),
            ),
            v.description('Boosts the `_score` of documents from specified indexes.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            ),
          ),
        ),
        post_filter: v.optional(CommonQueryDslQueryContainerSchema),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            ),
          ),
        ),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        rescore: v.optional(
          v.pipe(
            v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), CommonScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(CommonSortResultsSchema),
        slice: v.optional(CommonSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(CoreSearchSuggesterSchema),
        pit: v.optional(CoreSearchPointInTimeReferenceSchema),
        derived: v.optional(v.record(v.string(), CommonDerivedFieldSchema)),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(CommonStringOrStringArraySchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), CommonNodeAttributesSchema),
        shards: v.array(v.array(CommonNodeShardSchema)),
        indices: v.record(v.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(CommonStringOrStringArraySchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), CommonNodeAttributesSchema),
        shards: v.array(v.array(CommonNodeShardSchema)),
        indices: v.record(v.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchPointInTime: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
        allow_partial_pit_creation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Allow if point in time can be created with partial failures.'),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        keep_alive: v.optional(CommonDurationSchema),
        preference: v.pipe(
          v.optional(v.string(), 'random'),
          v.description('Specify the node or shard the operation should be performed on.'),
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          pit_id: v.string(),
          _shards: CommonShardStatisticsSchema,
          creation_time: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        phase_took: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        id: v.optional(CommonIdSchema),
        params: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CoreSearchSearchResultSchema,
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        phase_took: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        id: v.optional(CommonIdSchema),
        params: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CoreSearchSearchResultSchema,
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        verbose: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        indices: v.record(v.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        preserve_existing: v.optional(v.boolean(), false),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        mode: v.optional(v.string()),
        routing_path: v.optional(CommonStringOrStringArraySchema),
        soft_deletes: v.optional(IndicesCommonSoftDeletesSchema),
        'soft_deletes.retention_lease.period': v.optional(CommonDurationSchema),
        sort: v.optional(IndicesCommonIndexSegmentSortSchema),
        number_of_shards: v.optional(CommonStringifiedIntegerSchema),
        number_of_replicas: v.optional(CommonStringifiedIntegerSchema),
        number_of_routing_shards: v.optional(CommonStringifiedIntegerSchema),
        check_on_startup: v.optional(IndicesCommonIndexCheckOnStartupSchema),
        codec: v.optional(
          v.pipe(v.string(), v.description('The compression type for stored data.')),
        ),
        routing_partition_size: v.optional(CommonStringifiedIntegerSchema),
        load_fixed_bitset_filters_eagerly: v.optional(CommonStringifiedBooleanSchema),
        hidden: v.optional(CommonStringifiedBooleanSchema),
        auto_expand_replicas: v.optional(
          v.pipe(v.string(), v.description('The range of replicas to maintain.')),
        ),
        merge: v.optional(IndicesCommonIndexSettingsMergeSchema),
        'merge.scheduler.max_thread_count': v.optional(CommonStringifiedIntegerSchema),
        search: v.optional(IndicesCommonIndexSettingsSearchSchema),
        'search.idle.after': v.optional(CommonDurationSchema),
        refresh_interval: v.optional(CommonDurationSchema),
        max_result_window: v.optional(CommonStringifiedIntegerSchema),
        max_inner_result_window: v.optional(CommonStringifiedIntegerSchema),
        max_rescore_window: v.optional(CommonStringifiedIntegerSchema),
        max_docvalue_fields_search: v.optional(CommonStringifiedIntegerSchema),
        max_script_fields: v.optional(CommonStringifiedIntegerSchema),
        max_ngram_diff: v.optional(CommonStringifiedIntegerSchema),
        max_shingle_diff: v.optional(CommonStringifiedIntegerSchema),
        blocks: v.optional(IndicesCommonIndexSettingBlocksSchema),
        'blocks.read_only': v.optional(CommonStringifiedBooleanSchema),
        'blocks.read_only_allow_delete': v.optional(CommonStringifiedBooleanSchema),
        'blocks.read': v.optional(CommonStringifiedBooleanSchema),
        'blocks.write': v.optional(CommonStringifiedBooleanSchema),
        'blocks.metadata': v.optional(CommonStringifiedBooleanSchema),
        max_refresh_listeners: v.optional(CommonStringifiedIntegerSchema),
        analyze: v.optional(IndicesCommonIndexSettingsAnalyzeSchema),
        'analyze.max_token_count': v.optional(CommonStringifiedIntegerSchema),
        highlight: v.optional(IndicesCommonIndexSettingsHighlightSchema),
        'highlight.max_analyzed_offset': v.optional(CommonStringifiedIntegerSchema),
        max_terms_count: v.optional(CommonStringifiedIntegerSchema),
        max_regex_length: v.optional(CommonStringifiedIntegerSchema),
        routing: v.optional(IndicesCommonIndexRoutingSchema),
        gc_deletes: v.optional(CommonDurationSchema),
        default_pipeline: v.optional(CommonPipelineNameSchema),
        final_pipeline: v.optional(CommonPipelineNameSchema),
        lifecycle: v.optional(IndicesCommonIndexSettingsLifecycleSchema),
        'lifecycle.name': v.optional(CommonNameSchema),
        provided_name: v.optional(CommonNameSchema),
        creation_date: v.optional(CommonStringifiedEpochTimeUnitMillisSchema),
        creation_date_string: v.optional(CommonDateTimeSchema),
        uuid: v.optional(CommonUuidSchema),
        version: v.optional(IndicesCommonIndexVersioningSchema),
        verified_before_close: v.optional(CommonStringifiedBooleanSchema),
        format: v.optional(CommonStringifiedIntegerSchema),
        max_slices_per_scroll: v.optional(CommonStringifiedIntegerSchema),
        translog: v.optional(IndicesCommonTranslogSchema),
        'translog.durability': v.optional(IndicesCommonTranslogDurabilitySchema),
        'translog.flush_threshold_size': v.optional(CommonHumanReadableByteCountSchema),
        query_string: v.optional(IndicesCommonIndexSettingsQueryStringSchema),
        'query_string.lenient': v.optional(CommonStringifiedBooleanSchema),
        priority: v.optional(CommonStringifiedIntegerSchema),
        top_metrics_max_size: v.optional(CommonStringifiedIntegerSchema),
        analysis: v.optional(IndicesCommonIndexSettingsAnalysisSchema),
        settings: v.optional(IndicesCommonIndexSettingsSchema),
        queries: v.optional(IndicesCommonIndexSettingsQueriesSchema),
        similarity: v.optional(IndicesCommonIndexSettingsSimilaritySchema),
        mapping: v.optional(IndicesCommonIndexSettingsMappingSchema),
        indexing: v.optional(IndicesCommonIndexSettingsIndexingSchema),
        indexing_pressure: v.optional(IndicesCommonIndexingPressureSchema),
        store: v.optional(IndicesCommonIndexSettingsStoreSchema),
        knn: v.optional(CommonStringifiedBooleanSchema),
        'knn.algo_param.ef_search': v.optional(CommonStringifiedIntegerSchema),
        'composite_index.star_tree': v.optional(IndicesCommonIndexSettingsStarTreeSchema),
        ingestion_source: v.optional(IndicesCommonIngestionSourceSchema),
        'replication.type': v.optional(
          v.pipe(
            IndicesCommonReplicationTypeSchema,
            v.description('Defines the replication type.'),
          ),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        include_defaults: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ]),
          ['yellow', 'red'],
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the target index.')),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('The key is the alias name.\nIndex alias names support date math.'),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the target index.')),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonTDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the resulting index.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Configuration options for the target index.'),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CommonAcknowledgedResponseBaseSchema,
        v.object({ shards_acknowledged: v.boolean(), index: CommonIndexNameSchema }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        completion_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(CommonStringOrStringArraySchema),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        metric: v.union([IndicesStatsMetricSchema, v.array(IndicesStatsMetricSchema)]),
        completion_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(CommonStringOrStringArraySchema),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(CoreTermvectorsFilterSchema),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Overrides the default per-field analyzer.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(CommonIdSchema),
        _index: CommonIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), CoreTermvectorsTermVectorSchema)),
        took: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _version: CommonVersionNumberSchema,
        _type: v.optional(CommonTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(CoreTermvectorsFilterSchema),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Overrides the default per-field analyzer.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(CommonIdSchema),
        _index: CommonIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), CoreTermvectorsTermVectorSchema)),
        took: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _version: CommonVersionNumberSchema,
        _type: v.optional(CommonTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(CoreTermvectorsFilterSchema),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Overrides the default per-field analyzer.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(CommonIdSchema),
        _index: CommonIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), CoreTermvectorsTermVectorSchema)),
        took: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _version: CommonVersionNumberSchema,
        _type: v.optional(CommonTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: v.optional(v.boolean(), true),
        fields: v.optional(CommonFieldsSchema),
        offsets: v.optional(v.boolean(), true),
        payloads: v.optional(v.boolean(), true),
        positions: v.optional(v.boolean(), true),
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        routing: v.optional(CommonStringOrStringArraySchema),
        term_statistics: v.optional(v.boolean(), false),
        version: v.optional(CommonVersionNumberSchema),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        doc: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            ),
          ),
        ),
        filter: v.optional(CoreTermvectorsFilterSchema),
        per_field_analyzer: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Overrides the default per-field analyzer.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        found: v.boolean(),
        _id: v.optional(CommonIdSchema),
        _index: CommonIndexNameSchema,
        term_vectors: v.optional(v.record(v.string(), CoreTermvectorsTermVectorSchema)),
        took: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        _version: CommonVersionNumberSchema,
        _type: v.optional(CommonTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        conflicts: v.optional(CommonConflictsSchema),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_docs: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pipeline: v.optional(v.string()),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(
          v.pipe(v.string(), v.description('Query in the Lucene query string syntax.')),
        ),
        refresh: v.optional(CommonRefreshSchema),
        request_cache: v.optional(v.boolean()),
        requests_per_second: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        scroll_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        search_timeout: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Deprecated, use `max_docs` instead.'),
          ),
        ),
        slices: v.optional(CommonSlicesSchema),
        sort: v.optional(v.array(v.string())),
        stats: v.optional(v.array(v.string())),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(v.boolean()),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        script: v.optional(CommonScriptSchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.union([
        CommonBulkByScrollResponseBaseSchema,
        v.partial(v.object({ task: CommonTaskIdSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        if_primary_term: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        lang: v.optional(v.string(), 'painless'),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        retry_on_conflict: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        detect_noop: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
            ),
          ),
        ),
        doc: v.optional(
          v.pipe(v.object({}), v.description('A partial update to an existing document.')),
        ),
        doc_as_upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set to `true` to use the contents of 'doc' as the value of 'upsert'"),
          ),
        ),
        script: v.optional(CommonScriptSchema),
        scripted_upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to execute the script whether or not the document exists.',
            ),
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
            ),
          ),
        ),
      }),
    )
    .output(CoreUpdateUpdateWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexUpgrade: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpgrade: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        only_ancient_segments: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonShardsOperationResponseBaseSchema,
        v.partial(
          v.object({
            upgraded_indices: v.record(v.string(), IndicesCommonUpgradeVersionStatusSchema),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        all_shards: v.optional(v.boolean()),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        q: v.optional(v.string()),
        rewrite: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(CommonShardStatisticsSchema),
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
        index: CommonIndicesSchema,
        all_shards: v.optional(v.boolean()),
        allow_no_indices: v.optional(v.boolean()),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        q: v.optional(v.string()),
        rewrite: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
        _shards: v.optional(CommonShardStatisticsSchema),
        valid: v.boolean(),
        error: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionPause: t.procedure
    .input(
      v.object({
        index: v.string(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IngestionCommonPauseIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionResume: t.procedure
    .input(
      v.object({
        index: v.string(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        reset_settings: v.optional(
          v.pipe(
            v.array(IngestionCommonResetSettingsSchema),
            v.description(
              'Reset settings to be applied before resuming ingestion on a shard. This is optional.',
            ),
          ),
        ),
      }),
    )
    .output(IngestionCommonResumeIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIngestionState: t.procedure
    .input(
      v.object({
        index: v.string(),
        next_token: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IngestionCommonGetIngestionStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
