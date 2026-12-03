import { os } from '@orpc/server'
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

export const get = os
  .route({ method: 'GET', path: '/', description: 'Returns basic information about the cluster.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasRollover = os
  .route({
    method: 'POST',
    path: '/{alias}/_rollover',
    description:
      'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
  })
  .input(
    z.object({
      alias: CommonIndexAliasSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      dry_run: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aliases: z
        .record(z.string(), IndicesCommonAliasSchema)
        .meta({
          description: 'Aliases for the target index.\nData streams do not support this parameter.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasRolloverNewIndex = os
  .route({
    method: 'POST',
    path: '/{alias}/_rollover/{new_index}',
    description:
      'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
  })
  .input(
    z.object({
      alias: CommonIndexAliasSchema,
      new_index: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      dry_run: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aliases: z
        .record(z.string(), IndicesCommonAliasSchema)
        .meta({
          description: 'Aliases for the target index.\nData streams do not support this parameter.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndex = os
  .route({
    method: 'GET',
    path: '/{index}',
    description: 'Returns information about one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesCommonIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndex = os
  .route({
    method: 'PUT',
    path: '/{index}',
    description: 'Creates an index with optional settings and mappings.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndex = os
  .route({ method: 'DELETE', path: '/{index}', description: 'Deletes an index.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonIndicesResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAlias = os
  .route({ method: 'GET', path: '/{index}/_alias', description: 'Returns an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAlias = os
  .route({ method: 'PUT', path: '/{index}/_alias', description: 'Creates or updates an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAliasName = os
  .route({ method: 'GET', path: '/{index}/_alias/{name}', description: 'Returns an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNamesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAliasName = os
  .route({
    method: 'POST',
    path: '/{index}/_alias/{name}',
    description: 'Creates or updates an alias.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAliasName = os
  .route({
    method: 'PUT',
    path: '/{index}/_alias/{name}',
    description: 'Creates or updates an alias.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexAliasName = os
  .route({ method: 'DELETE', path: '/{index}/_alias/{name}', description: 'Deletes an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNamesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAliases = os
  .route({ method: 'PUT', path: '/{index}/_aliases', description: 'Creates or updates an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAliasesName = os
  .route({
    method: 'POST',
    path: '/{index}/_aliases/{name}',
    description: 'Creates or updates an alias.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAliasesName = os
  .route({
    method: 'PUT',
    path: '/{index}/_aliases/{name}',
    description: 'Creates or updates an alias.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexAliasesName = os
  .route({ method: 'DELETE', path: '/{index}/_aliases/{name}', description: 'Deletes an alias.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNamesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAnalyze = os
  .route({
    method: 'GET',
    path: '/{index}/_analyze',
    description:
      'Performs the analysis process on a text and return the tokens breakdown of the text.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
          description: 'If `true`, the response includes token attributes and additional details.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAnalyze = os
  .route({
    method: 'POST',
    path: '/{index}/_analyze',
    description:
      'Performs the analysis process on a text and return the tokens breakdown of the text.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
          description: 'If `true`, the response includes token attributes and additional details.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexBlockBlock = os
  .route({
    method: 'PUT',
    path: '/{index}/_block/{block}',
    description: 'Adds a block to an index.',
  })
  .input(
    z.object({
      block: IndicesAddBlockIndicesBlockOptionsSchema,
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexBulk = os
  .route({
    method: 'POST',
    path: '/{index}/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexBulk = os
  .route({
    method: 'PUT',
    path: '/{index}/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexBulkStream = os
  .route({
    method: 'POST',
    path: '/{index}/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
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
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexBulkStream = os
  .route({
    method: 'PUT',
    path: '/{index}/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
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
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCacheClear = os
  .route({
    method: 'POST',
    path: '/{index}/_cache/clear',
    description: 'Clears all or specific caches for one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata: z.stringbool().exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      file: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCloneTarget = os
  .route({ method: 'POST', path: '/{index}/_clone/{target}', description: 'Clones an index.' })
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
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexCloneTarget = os
  .route({ method: 'PUT', path: '/{index}/_clone/{target}', description: 'Clones an index.' })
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
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexClose = os
  .route({ method: 'POST', path: '/{index}/_close', description: 'Closes an index.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexCount = os
  .route({
    method: 'GET',
    path: '/{index}/_count',
    description: 'Returns number of documents matching a query.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCount = os
  .route({
    method: 'POST',
    path: '/{index}/_count',
    description: 'Returns number of documents matching a query.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCreateId = os
  .route({
    method: 'POST',
    path: '/{index}/_create/{id}',
    description:
      'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
    successStatus: 201,
  })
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
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexCreateId = os
  .route({
    method: 'PUT',
    path: '/{index}/_create/{id}',
    description:
      'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
    successStatus: 201,
  })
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
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDeleteByQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_delete_by_query',
    description: 'Deletes documents matching the provided query.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
        .exactOptional(),
      _source_includes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'List of fields to extract and return from the `_source` field.' })
        .exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      conflicts: CommonConflictsSchema.exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_docs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      requests_per_second: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      scroll_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      search_timeout: CommonDurationSchema.exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Deprecated, use `max_docs` instead.' })
        .exactOptional(),
      slices: CommonSlicesSchema.exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: z.stringbool().exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDoc = os
  .route({
    method: 'POST',
    path: '/{index}/_doc',
    description: 'Creates or updates a document in an index.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      op_type: CommonOpTypeSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexDocId = os
  .route({ method: 'GET', path: '/{index}/_doc/{id}', description: 'Returns a document.' })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDocId = os
  .route({
    method: 'POST',
    path: '/{index}/_doc/{id}',
    description: 'Creates or updates a document in an index.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      op_type: CommonOpTypeSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexDocId = os
  .route({
    method: 'PUT',
    path: '/{index}/_doc/{id}',
    description: 'Creates or updates a document in an index.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      op_type: CommonOpTypeSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexDocId = os
  .route({
    method: 'DELETE',
    path: '/{index}/_doc/{id}',
    description: 'Removes a document from the index.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexExplainId = os
  .route({
    method: 'GET',
    path: '/{index}/_explain/{id}',
    description:
      "Returns information about why a specific document matches (or doesn't match) a query.",
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().default('_all').exactOptional(),
      lenient: z.stringbool().exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexExplainId = os
  .route({
    method: 'POST',
    path: '/{index}/_explain/{id}',
    description:
      "Returns information about why a specific document matches (or doesn't match) a query.",
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().default('_all').exactOptional(),
      lenient: z.stringbool().exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFieldCaps = os
  .route({
    method: 'GET',
    path: '/{index}/_field_caps',
    description: 'Returns the information about the capabilities of fields among multiple indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFieldCaps = os
  .route({
    method: 'POST',
    path: '/{index}/_field_caps',
    description: 'Returns the information about the capabilities of fields among multiple indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFlush = os
  .route({
    method: 'GET',
    path: '/{index}/_flush',
    description: 'Performs the flush operation on one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      force: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFlush = os
  .route({
    method: 'POST',
    path: '/{index}/_flush',
    description: 'Performs the flush operation on one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      force: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexForcemerge = os
  .route({
    method: 'POST',
    path: '/{index}/_forcemerge',
    description: 'Performs the force merge operation on one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flush: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      only_expunge_deletes: z.stringbool().exactOptional(),
      primary_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
        })
        .exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMapping = os
  .route({
    method: 'GET',
    path: '/{index}/_mapping',
    description: 'Returns mappings for one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMapping = os
  .route({ method: 'POST', path: '/{index}/_mapping', description: 'Updates the index mappings.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      write_index_only: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
        .meta({ description: 'Automatically map strings into numeric data types for all fields.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexMapping = os
  .route({ method: 'PUT', path: '/{index}/_mapping', description: 'Updates the index mappings.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      write_index_only: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
        .meta({ description: 'Automatically map strings into numeric data types for all fields.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMappingFieldFields = os
  .route({
    method: 'GET',
    path: '/{index}/_mapping/field/{fields}',
    description: 'Returns mapping for one or more fields.',
  })
  .input(
    z.object({
      fields: CommonFieldsSchema,
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_defaults: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMget = os
  .route({
    method: 'GET',
    path: '/{index}/_mget',
    description: 'Allows to get multiple documents in one request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMget = os
  .route({
    method: 'POST',
    path: '/{index}/_mget',
    description: 'Allows to get multiple documents in one request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMsearch = os
  .route({
    method: 'GET',
    path: '/{index}/_msearch',
    description: 'Allows to execute several search operations in one request.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_partial_results: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMsearch = os
  .route({
    method: 'POST',
    path: '/{index}/_msearch',
    description: 'Allows to execute several search operations in one request.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_partial_results: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMsearchTemplate = os
  .route({
    method: 'GET',
    path: '/{index}/_msearch/template',
    description: 'Allows to execute several search template operations in one request.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMsearchTemplate = os
  .route({
    method: 'POST',
    path: '/{index}/_msearch/template',
    description: 'Allows to execute several search template operations in one request.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      max_concurrent_searches: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMtermvectors = os
  .route({
    method: 'GET',
    path: '/{index}/_mtermvectors',
    description: 'Returns multiple termvectors in one request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommonIdSchema),
        )
        .exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMtermvectorsOperationSchema)
        .meta({ description: 'Array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMtermvectors = os
  .route({
    method: 'POST',
    path: '/{index}/_mtermvectors',
    description: 'Returns multiple termvectors in one request.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommonIdSchema),
        )
        .exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMtermvectorsOperationSchema)
        .meta({ description: 'Array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexOpen = os
  .route({ method: 'POST', path: '/{index}/_open', description: 'Opens an index.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      task_execution_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRankEval = os
  .route({
    method: 'GET',
    path: '/{index}/_rank_eval',
    description:
      'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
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

export const postIndexRankEval = os
  .route({
    method: 'POST',
    path: '/{index}/_rank_eval',
    description:
      'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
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

export const getIndexRecovery = os
  .route({
    method: 'GET',
    path: '/{index}/_recovery',
    description: 'Returns information about ongoing index shard recoveries.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRefresh = os
  .route({
    method: 'GET',
    path: '/{index}/_refresh',
    description: 'Performs the refresh operation in one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexRefresh = os
  .route({
    method: 'POST',
    path: '/{index}/_refresh',
    description: 'Performs the refresh operation in one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearch = os
  .route({
    method: 'GET',
    path: '/{index}/_search',
    description: 'Returns results matching a query.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(512)
        .exactOptional(),
      cancel_after_time_interval: CommonDurationSchema.exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_named_queries_score: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        })
        .exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      sort: CommonStringOrStringArraySchema.exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      suggest_field: CommonFieldSchema.exactOptional(),
      suggest_mode: CommonSuggestModeSchema.exactOptional(),
      suggest_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      track_scores: z.stringbool().exactOptional(),
      track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      verbose_pipeline: z.stringbool().exactOptional(),
      version: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_search',
    description: 'Returns results matching a query.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(512)
        .exactOptional(),
      cancel_after_time_interval: CommonDurationSchema.exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_named_queries_score: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        })
        .exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      sort: CommonStringOrStringArraySchema.exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      suggest_field: CommonFieldSchema.exactOptional(),
      suggest_mode: CommonSuggestModeSchema.exactOptional(),
      suggest_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      track_scores: z.stringbool().exactOptional(),
      track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      verbose_pipeline: z.stringbool().exactOptional(),
      version: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearchShards = os
  .route({
    method: 'GET',
    path: '/{index}/_search_shards',
    description:
      'Returns information about the indexes and shards that a search request would be executed against.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchShards = os
  .route({
    method: 'POST',
    path: '/{index}/_search_shards',
    description:
      'Returns information about the indexes and shards that a search request would be executed against.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchPointInTime = os
  .route({
    method: 'POST',
    path: '/{index}/_search/point_in_time',
    description: 'Creates point in time context.',
  })
  .input(
    z.object({
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        }),
      allow_partial_pit_creation: z
        .stringbool()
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
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearchTemplate = os
  .route({
    method: 'GET',
    path: '/{index}/_search/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      profile: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchTemplate = os
  .route({
    method: 'POST',
    path: '/{index}/_search/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      profile: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSegments = os
  .route({
    method: 'GET',
    path: '/{index}/_segments',
    description: 'Provides low-level information about segments in a Lucene index.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSettings = os
  .route({
    method: 'GET',
    path: '/{index}/_settings',
    description: 'Returns settings for one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesCommonIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexSettings = os
  .route({ method: 'PUT', path: '/{index}/_settings', description: 'Updates the index settings.' })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      preserve_existing: z.stringbool().default(false).exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
      'replication.type': IndicesCommonReplicationTypeSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSettingsName = os
  .route({
    method: 'GET',
    path: '/{index}/_settings/{name}',
    description: 'Returns settings for one or more indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      name: CommonNamesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesCommonIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexShardStores = os
  .route({
    method: 'GET',
    path: '/{index}/_shard_stores',
    description: 'Provides store information for shard copies of indexes.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      status: z
        .union([
          IndicesShardStoresShardStoreStatusSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ])
        .default(['yellow', 'red'])
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexShrinkTarget = os
  .route({
    method: 'POST',
    path: '/{index}/_shrink/{target}',
    description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      target: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      copy_settings: z
        .stringbool()
        .default(false)
        .meta({ description: 'whether or not to copy settings from the source index.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      task_execution_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexShrinkTarget = os
  .route({
    method: 'PUT',
    path: '/{index}/_shrink/{target}',
    description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      target: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      copy_settings: z
        .stringbool()
        .default(false)
        .meta({ description: 'whether or not to copy settings from the source index.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      task_execution_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSourceId = os
  .route({
    method: 'GET',
    path: '/{index}/_source/{id}',
    description: 'Returns the source of a document.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      preference: z.string().default('random').exactOptional(),
      realtime: z.stringbool().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonTDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSplitTarget = os
  .route({
    method: 'POST',
    path: '/{index}/_split/{target}',
    description: 'Allows you to split an existing index into a new index with more primary shards.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      target: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      copy_settings: z
        .stringbool()
        .default(false)
        .meta({ description: 'whether or not to copy settings from the source index.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      task_execution_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexSplitTarget = os
  .route({
    method: 'PUT',
    path: '/{index}/_split/{target}',
    description: 'Allows you to split an existing index into a new index with more primary shards.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      target: CommonIndexNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      copy_settings: z
        .stringbool()
        .default(false)
        .meta({ description: 'whether or not to copy settings from the source index.' })
        .exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      task_execution_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexStats = os
  .route({
    method: 'GET',
    path: '/{index}/_stats',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      completion_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: CommonStringOrStringArraySchema.exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexStatsMetric = os
  .route({
    method: 'GET',
    path: '/{index}/_stats/{metric}',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      metric: z.union([
        IndicesStatsMetricSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(IndicesStatsMetricSchema),
        ),
      ]),
      completion_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: CommonStringOrStringArraySchema.exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTermvectors = os
  .route({
    method: 'GET',
    path: '/{index}/_termvectors',
    description:
      'Returns information and statistics about terms in the fields of a particular document.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTermvectors = os
  .route({
    method: 'POST',
    path: '/{index}/_termvectors',
    description:
      'Returns information and statistics about terms in the fields of a particular document.',
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTermvectorsId = os
  .route({
    method: 'GET',
    path: '/{index}/_termvectors/{id}',
    description:
      'Returns information and statistics about terms in the fields of a particular document.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTermvectorsId = os
  .route({
    method: 'POST',
    path: '/{index}/_termvectors/{id}',
    description:
      'Returns information and statistics about terms in the fields of a particular document.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexUpdateByQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_update_by_query',
    description:
      'Performs an update on every document in the index without changing the source,\nfor example to pick up a mapping change.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
        .exactOptional(),
      _source_includes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'List of fields to extract and return from the `_source` field.' })
        .exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      conflicts: CommonConflictsSchema.exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_docs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pipeline: z.string().exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z
        .string()
        .meta({ description: 'Query in the Lucene query string syntax.' })
        .exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      requests_per_second: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      scroll_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      search_timeout: CommonDurationSchema.exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Deprecated, use `max_docs` instead.' })
        .exactOptional(),
      slices: CommonSlicesSchema.exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      version: z.stringbool().exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexUpdateId = os
  .route({
    method: 'POST',
    path: '/{index}/_update/{id}',
    description: 'Updates a document with a script or partial document.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      index: CommonIndexNameSchema,
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      lang: z.string().default('painless').exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      retry_on_conflict: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexUpgrade = os
  .route({
    method: 'GET',
    path: '/{index}/_upgrade',
    description: 'The `_upgrade` API is no longer useful and will be removed.',
  })
  .input(
    z.object({
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        }),
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IndicesCommonIndexGetUpgradeStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexUpgrade = os
  .route({
    method: 'POST',
    path: '/{index}/_upgrade',
    description: 'The `_upgrade` API is no longer useful and will be removed.',
  })
  .input(
    z.object({
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        }),
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
        })
        .exactOptional(),
      only_ancient_segments: z
        .stringbool()
        .meta({
          description:
            'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
        })
        .exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexValidateQuery = os
  .route({
    method: 'GET',
    path: '/{index}/_validate/query',
    description: 'Allows a user to validate a potentially expensive query without executing it.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      all_shards: z.stringbool().exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      rewrite: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: CommonShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexValidateQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_validate/query',
    description: 'Allows a user to validate a potentially expensive query without executing it.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      all_shards: z.stringbool().exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      rewrite: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      explanations: z.array(IndicesValidateQueryIndicesValidationExplanationSchema).exactOptional(),
      _shards: CommonShardStatisticsSchema.exactOptional(),
      valid: z.boolean(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexIngestionPause = os
  .route({
    method: 'POST',
    path: '/{index}/ingestion/_pause',
    summary: 'Pause streaming ingestion for the given index.',
    description: 'Use this API to pause ingestion for a given index.',
    successDescription: 'Ingestion pause request acknowledged.',
  })
  .input(
    z.object({
      index: z.string(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IngestionCommonPauseIngestionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexIngestionResume = os
  .route({
    method: 'POST',
    path: '/{index}/ingestion/_resume',
    summary: 'Resume streaming ingestion for the given index.',
    description: 'Use this API to resume ingestion for the given index.',
    successDescription: 'Ingestion resume request acknowledged.',
  })
  .input(
    z.object({
      index: z.string(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexIngestionState = os
  .route({
    method: 'GET',
    path: '/{index}/ingestion/_state',
    summary: 'Get the current ingestion state for a given index.',
    description: 'Use this API to retrieve the ingestion state for a given index.',
    successDescription: 'Ingestion state retrieved successfully.',
  })
  .input(
    z.object({
      index: z.string(),
      next_token: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IngestionCommonGetIngestionStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
