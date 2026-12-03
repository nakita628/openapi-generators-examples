import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        cluster_name: CommonNameSchema,
        cluster_uuid: CommonUuidSchema,
        name: CommonNameSchema,
        tagline: z.string(),
        version: CommonOpenSearchVersionInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      z.object({
        alias: CommonIndexAliasSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          conditions: z.record(z.string(), z.boolean()),
          dry_run: z.boolean(),
          new_index: z.string(),
          old_index: z.string(),
          rolled_over: z.boolean(),
          shards_acknowledged: z.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRolloverNewIndex: t.procedure
    .input(
      z.object({
        alias: CommonIndexAliasSchema,
        new_index: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          conditions: z.record(z.string(), z.boolean()),
          dry_run: z.boolean(),
          new_index: z.string(),
          old_index: z.string(),
          rolled_over: z.boolean(),
          shards_acknowledged: z.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: IndicesCommonIndexSettingsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        index: CommonIndexNameSchema,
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
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAlias: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliases: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      z.object({
        index: z.string().meta({ description: 'The name of the index to scope the operation.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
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
        index: z.string().meta({ description: 'The name of the index to scope the operation.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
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
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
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
  putIndexBlockBlock: t.procedure
    .input(
      z.object({
        block: IndicesAddBlockIndicesBlockOptionsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          shards_acknowledged: z.boolean(),
          indices: z.array(IndicesAddBlockIndicesBlockStatusSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulk: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulkStream: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulkStream: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata: z.boolean().exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        file: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        query: z.boolean().exactOptional(),
        request: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCloneTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexClose: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          indices: z.record(z.string(), IndicesCloseCloseIndexResultSchema),
          shards_acknowledged: z.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexCount: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        min_score: z.float32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        min_score: z.float32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The document' }),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The document' }),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: z
          .array(z.string())
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .array(z.string())
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        from: z.int32().default(0).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_docs: z.int32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        request_cache: z.boolean().exactOptional(),
        requests_per_second: z.float32().default(0).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z.int32().default(100).exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        size: z
          .int32()
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        terminate_after: z.int32().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.boolean().exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        if_primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The document' }),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CoreGetGetResultBaseSchema,
        z.object({ _source: CommonTDocumentSchema.exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexDocId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The document' }),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The document' }),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexExplainId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.boolean().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _type: CommonTypeSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: z.boolean(),
        explanation: CoreExplainExplanationSchema.exactOptional(),
        get: z
          .intersection(
            CommonInlineGetSchema,
            z.object({ _source: CommonTDocumentSchema.exactOptional() }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexExplainId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.boolean().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _type: CommonTypeSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: z.boolean(),
        explanation: CoreExplainExplanationSchema.exactOptional(),
        get: z
          .intersection(
            CommonInlineGetSchema,
            z.object({ _source: CommonTDocumentSchema.exactOptional() }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFieldCaps: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFieldCaps: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flush: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        max_num_segments: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        only_expunge_deletes: z.boolean().exactOptional(),
        primary_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          })
          .exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          task: z
            .string()
            .meta({
              description:
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMapping: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexMapping: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
          })
          .exactOptional(),
        dynamic_templates: z
          .xor([
            z.record(z.string(), CommonMappingDynamicTemplateSchema),
            z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
          ])
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        numeric_detection: z
          .boolean()
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), CommonMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: CommonMappingRoutingFieldSchema.exactOptional(),
        _source: CommonMappingSourceFieldSchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
          })
          .exactOptional(),
        dynamic_templates: z
          .xor([
            z.record(z.string(), CommonMappingDynamicTemplateSchema),
            z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
          ])
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        numeric_detection: z
          .boolean()
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), CommonMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: CommonMappingRoutingFieldSchema.exactOptional(),
        _source: CommonMappingSourceFieldSchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      z.object({
        fields: CommonFieldsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_defaults: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_partial_results: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_partial_results: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z.array(CommonIdSchema).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z.array(CommonIdSchema).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.strictObject({ task: CommonTaskIdSchema.exactOptional() }),
        z.strictObject({ acknowledged: z.boolean(), shards_acknowledged: z.boolean() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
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
  postIndexRankEval: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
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
  getIndexRecovery: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        active_only: z.boolean().default(false).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRefresh: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z.int32().default(512).exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        from: z.int32().default(0).exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_named_queries_score: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        phase_took: z.boolean().default(false).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        size: z.int32().default(10).exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z.int32().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.int32().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        verbose_pipeline: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
          .meta({
            description:
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
          })
          .exactOptional(),
        post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          })
          .exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearch: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z.int32().default(512).exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        from: z.int32().default(0).exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_named_queries_score: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        phase_took: z.boolean().default(false).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        size: z.int32().default(10).exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z.int32().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.int32().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        verbose_pipeline: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
          .meta({
            description:
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
          })
          .exactOptional(),
        post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          })
          .exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchShards: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchShards: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchPointInTime: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_partial_pit_creation: z
          .boolean()
          .meta({ description: 'Allow if point in time can be created with partial failures.' })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        keep_alive: CommonDurationSchema.exactOptional(),
        preference: z
          .string()
          .default('random')
          .meta({ description: 'Specify the node or shard the operation should be performed on.' })
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        pit_id: z.string().exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        creation_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearchTemplate: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        phase_took: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchTemplate: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        phase_took: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSegments: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        preserve_existing: z.boolean().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        mode: z.string().exactOptional(),
        routing_path: CommonStringOrStringArraySchema.exactOptional(),
        soft_deletes: IndicesCommonSoftDeletesSchema.exactOptional(),
        'soft_deletes.retention_lease.period': CommonDurationSchema.exactOptional(),
        sort: IndicesCommonIndexSegmentSortSchema.exactOptional(),
        number_of_shards: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_replicas: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_routing_shards: CommonStringifiedIntegerSchema.exactOptional(),
        check_on_startup: IndicesCommonIndexCheckOnStartupSchema.exactOptional(),
        codec: z
          .string()
          .meta({ description: 'The compression type for stored data.' })
          .exactOptional(),
        routing_partition_size: CommonStringifiedIntegerSchema.exactOptional(),
        load_fixed_bitset_filters_eagerly: CommonStringifiedBooleanSchema.exactOptional(),
        hidden: CommonStringifiedBooleanSchema.exactOptional(),
        auto_expand_replicas: z
          .string()
          .meta({ description: 'The range of replicas to maintain.' })
          .exactOptional(),
        merge: IndicesCommonIndexSettingsMergeSchema.exactOptional(),
        'merge.scheduler.max_thread_count': CommonStringifiedIntegerSchema.exactOptional(),
        search: IndicesCommonIndexSettingsSearchSchema.exactOptional(),
        'search.idle.after': CommonDurationSchema.exactOptional(),
        refresh_interval: CommonDurationSchema.exactOptional(),
        max_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_inner_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_rescore_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_docvalue_fields_search: CommonStringifiedIntegerSchema.exactOptional(),
        max_script_fields: CommonStringifiedIntegerSchema.exactOptional(),
        max_ngram_diff: CommonStringifiedIntegerSchema.exactOptional(),
        max_shingle_diff: CommonStringifiedIntegerSchema.exactOptional(),
        blocks: IndicesCommonIndexSettingBlocksSchema.exactOptional(),
        'blocks.read_only': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read_only_allow_delete': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.write': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.metadata': CommonStringifiedBooleanSchema.exactOptional(),
        max_refresh_listeners: CommonStringifiedIntegerSchema.exactOptional(),
        analyze: IndicesCommonIndexSettingsAnalyzeSchema.exactOptional(),
        'analyze.max_token_count': CommonStringifiedIntegerSchema.exactOptional(),
        highlight: IndicesCommonIndexSettingsHighlightSchema.exactOptional(),
        'highlight.max_analyzed_offset': CommonStringifiedIntegerSchema.exactOptional(),
        max_terms_count: CommonStringifiedIntegerSchema.exactOptional(),
        max_regex_length: CommonStringifiedIntegerSchema.exactOptional(),
        routing: IndicesCommonIndexRoutingSchema.exactOptional(),
        gc_deletes: CommonDurationSchema.exactOptional(),
        default_pipeline: CommonPipelineNameSchema.exactOptional(),
        final_pipeline: CommonPipelineNameSchema.exactOptional(),
        lifecycle: IndicesCommonIndexSettingsLifecycleSchema.exactOptional(),
        'lifecycle.name': CommonNameSchema.exactOptional(),
        provided_name: CommonNameSchema.exactOptional(),
        creation_date: CommonStringifiedEpochTimeUnitMillisSchema.exactOptional(),
        creation_date_string: CommonDateTimeSchema.exactOptional(),
        uuid: CommonUuidSchema.exactOptional(),
        version: IndicesCommonIndexVersioningSchema.exactOptional(),
        verified_before_close: CommonStringifiedBooleanSchema.exactOptional(),
        format: CommonStringifiedIntegerSchema.exactOptional(),
        max_slices_per_scroll: CommonStringifiedIntegerSchema.exactOptional(),
        translog: IndicesCommonTranslogSchema.exactOptional(),
        'translog.durability': IndicesCommonTranslogDurabilitySchema.exactOptional(),
        'translog.flush_threshold_size': CommonHumanReadableByteCountSchema.exactOptional(),
        query_string: IndicesCommonIndexSettingsQueryStringSchema.exactOptional(),
        'query_string.lenient': CommonStringifiedBooleanSchema.exactOptional(),
        priority: CommonStringifiedIntegerSchema.exactOptional(),
        top_metrics_max_size: CommonStringifiedIntegerSchema.exactOptional(),
        analysis: IndicesCommonIndexSettingsAnalysisSchema.exactOptional(),
        settings: IndicesCommonIndexSettingsSchema.exactOptional(),
        queries: IndicesCommonIndexSettingsQueriesSchema.exactOptional(),
        similarity: IndicesCommonIndexSettingsSimilaritySchema.exactOptional(),
        mapping: IndicesCommonIndexSettingsMappingSchema.exactOptional(),
        indexing: IndicesCommonIndexSettingsIndexingSchema.exactOptional(),
        indexing_pressure: IndicesCommonIndexingPressureSchema.exactOptional(),
        store: IndicesCommonIndexSettingsStoreSchema.exactOptional(),
        knn: CommonStringifiedBooleanSchema.exactOptional(),
        'knn.algo_param.ef_search': CommonStringifiedIntegerSchema.exactOptional(),
        'composite_index.star_tree': IndicesCommonIndexSettingsStarTreeSchema.exactOptional(),
        ingestion_source: IndicesCommonIngestionSourceSchema.exactOptional(),
        'replication.type': IndicesCommonReplicationTypeSchema.meta({
          description: 'Defines the replication type.',
        }).exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        status: z
          .xor([
            IndicesShardStoresShardStoreStatusSchema,
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ])
          .default(['yellow', 'red'])
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexShrinkTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .boolean()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexShrinkTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .boolean()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSourceId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonTDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSplitTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .boolean()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.any())
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSplitTarget: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .boolean()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.any())
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStats: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexStatsMetric: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        metric: z.xor([IndicesStatsMetricSchema, z.array(IndicesStatsMetricSchema)]),
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectors: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectorsId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexTermvectorsId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: z.boolean().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: z
          .array(z.string())
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .array(z.string())
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        from: z.int32().default(0).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_docs: z.int32().exactOptional(),
        pipeline: z.string().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query in the Lucene query string syntax.' })
          .exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        request_cache: z.boolean().exactOptional(),
        requests_per_second: z.float32().default(0).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z.int32().default(100).exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        size: z
          .int32()
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        terminate_after: z.int32().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.boolean().exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        script: CommonScriptSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        if_primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        lang: z.string().default('painless').exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        retry_on_conflict: z.int32().default(0).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        detect_noop: z
          .boolean()
          .meta({
            description:
              'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
          })
          .exactOptional(),
        doc: z
          .object({})
          .meta({ description: 'A partial update to an existing document.' })
          .exactOptional(),
        doc_as_upsert: z
          .boolean()
          .meta({
            description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
          })
          .exactOptional(),
        script: CommonScriptSchema.exactOptional(),
        scripted_upsert: z
          .boolean()
          .meta({
            description: 'Set to `true` to execute the script whether or not the document exists.',
          })
          .exactOptional(),
        upsert: z
          .object({})
          .meta({
            description:
              "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
          })
          .exactOptional(),
      }),
    )
    .output(CoreUpdateUpdateWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexUpgrade: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpgrade: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        only_ancient_segments: z
          .boolean()
          .meta({
            description:
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
          })
          .exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          upgraded_indices: z
            .record(z.string(), IndicesCommonUpgradeVersionStatusSchema)
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexValidateQuery: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        all_shards: z.boolean().exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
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
        index: CommonIndicesSchema,
        all_shards: z.boolean().exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionPause: t.procedure
    .input(
      z.object({
        index: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IngestionCommonPauseIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionResume: t.procedure
    .input(
      z.object({
        index: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        reset_settings: z
          .array(IngestionCommonResetSettingsSchema)
          .meta({
            description:
              'Reset settings to be applied before resuming ingestion on a shard. This is optional.',
          })
          .exactOptional(),
      }),
    )
    .output(IngestionCommonResumeIngestionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIngestionState: t.procedure
    .input(
      z.object({
        index: z.string(),
        next_token: z.string().exactOptional(),
        size: z.int().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IngestionCommonGetIngestionStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
