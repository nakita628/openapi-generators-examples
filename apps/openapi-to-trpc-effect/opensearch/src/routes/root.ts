import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
        Schema.Struct({
          cluster_name: CommonNameSchema,
          cluster_uuid: CommonUuidSchema,
          name: CommonNameSchema,
          tagline: Schema.String,
          version: CommonOpenSearchVersionInfoSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  head: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasRollover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: CommonIndexAliasSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            }),
          ),
          conditions: Schema.optionalKey(IndicesRolloverRolloverConditionsSchema),
          mappings: Schema.optionalKey(CommonMappingTypeMappingSchema),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            conditions: Schema.Record(Schema.String, Schema.Boolean),
            dry_run: Schema.Boolean,
            new_index: Schema.String,
            old_index: Schema.String,
            rolled_over: Schema.Boolean,
            shards_acknowledged: Schema.Boolean,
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
  postAliasRolloverNewIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: CommonIndexAliasSchema,
          new_index: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description:
                'Aliases for the target index.\nData streams do not support this parameter.',
            }),
          ),
          conditions: Schema.optionalKey(IndicesRolloverRolloverConditionsSchema),
          mappings: Schema.optionalKey(CommonMappingTypeMappingSchema),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Configuration options for the index.\nData streams do not support this parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            conditions: Schema.Record(Schema.String, Schema.Boolean),
            dry_run: Schema.Boolean,
            new_index: Schema.String,
            old_index: Schema.String,
            rolled_over: Schema.Boolean,
            shards_acknowledged: Schema.Boolean,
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
  getIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesCommonIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          mappings: Schema.optionalKey(CommonMappingTypeMappingSchema),
          settings: Schema.optionalKey(IndicesCommonIndexSettingsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesGetAliasIndexAliasesSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNamesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesGetAliasIndexAliasesSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNamesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          alias: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          index_routing: Schema.optionalKey(CommonRoutingSchema),
          is_write_index: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            }),
          ),
          routing: Schema.optionalKey(CommonRoutingSchema),
          search_routing: Schema.optionalKey(CommonRoutingSchema),
          is_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the alias will be hidden`.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexAliasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.String.annotate({
            description: 'The name of the index to scope the operation.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Schema.optionalKey(CommonFieldSchema),
          filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Schema.optionalKey(CommonAnalysisTokenizerSchema),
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
          index: Schema.String.annotate({
            description: 'The name of the index to scope the operation.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Schema.optionalKey(CommonFieldSchema),
          filter: Schema.optionalKey(
            Schema.Array(CommonAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Schema.optionalKey(CommonAnalysisTokenizerSchema),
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
  putIndexBlockBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block: IndicesAddBlockIndicesBlockOptionsSchema,
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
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
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            indices: Schema.Array(IndicesAddBlockIndicesBlockStatusSchema),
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
  putIndexBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonRoutingSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonRoutingSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexBulkStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          batch_interval: Schema.optionalKey(CommonDurationSchema),
          batch_size: Schema.optionalKey(CommonBatchSizeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexBulkStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          batch_interval: Schema.optionalKey(CommonDurationSchema),
          batch_size: Schema.optionalKey(CommonBatchSizeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCacheClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fielddata: Schema.optionalKey(Schema.Boolean),
          fields: Schema.optionalKey(CommonFieldsSchema),
          file: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(Schema.Boolean),
          request: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCloneTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          target: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the target index.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  postIndexCloneTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          target: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the target index.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  postIndexClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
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
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            indices: Schema.Record(Schema.String, IndicesCloseCloseIndexResultSchema),
            shards_acknowledged: Schema.Boolean,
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
  getIndexCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminated_early: Schema.optionalKey(Schema.Boolean),
          count: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminated_early: Schema.optionalKey(Schema.Boolean),
          count: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexCreateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The document' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexCreateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The document' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDeleteByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of fields to exclude from the returned `_source` field.',
            }),
          ),
          _source_includes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of fields to extract and return from the `_source` field.',
            }),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          conflicts: Schema.optionalKey(CommonConflictsSchema),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          from: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_docs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          request_cache: Schema.optionalKey(Schema.Boolean),
          requests_per_second: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          scroll_size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          search_timeout: Schema.optionalKey(CommonDurationSchema),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Deprecated, use `max_docs` instead.',
            }),
          ),
          slices: Schema.optionalKey(CommonSlicesSchema),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(Schema.Boolean),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CommonBulkByScrollResponseBaseSchema,
          Schema.Struct({ task: Schema.optionalKey(CommonTaskIdSchema) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDoc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          if_primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          op_type: Schema.optionalKey(CommonOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The document' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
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
        (() => {
          const M0 = CoreGetGetResultBaseSchema
          const M1 = Schema.Struct({ _source: Schema.optionalKey(CommonTDocumentSchema) })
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
  putIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          if_primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          op_type: Schema.optionalKey(CommonOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The document' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          if_primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          op_type: Schema.optionalKey(CommonOpTypeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The document' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          if_primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexDocId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('_all'))),
          lenient: Schema.optionalKey(Schema.Boolean),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _type: Schema.optionalKey(CommonTypeSchema),
          _index: CommonIndexNameSchema,
          _id: CommonIdSchema,
          matched: Schema.Boolean,
          explanation: Schema.optionalKey(CoreExplainExplanationSchema),
          get: Schema.optionalKey(
            (() => {
              const M0 = CommonInlineGetSchema
              const M1 = Schema.Struct({ _source: Schema.optionalKey(CommonTDocumentSchema) })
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
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('_all'))),
          lenient: Schema.optionalKey(Schema.Boolean),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _type: Schema.optionalKey(CommonTypeSchema),
          _index: CommonIndexNameSchema,
          _id: CommonIdSchema,
          matched: Schema.Boolean,
          explanation: Schema.optionalKey(CoreExplainExplanationSchema),
          get: Schema.optionalKey(
            (() => {
              const M0 = CommonInlineGetSchema
              const M1 = Schema.Struct({ _source: Schema.optionalKey(CommonTDocumentSchema) })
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          index_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: CommonIndicesSchema,
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, CoreFieldCapsFieldCapabilitySchema),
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          index_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: CommonIndicesSchema,
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, CoreFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexFlush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          force: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          wait_if_ongoing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexFlush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          force: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          wait_if_ongoing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexForcemerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          max_num_segments: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          only_expunge_deletes: Schema.optionalKey(Schema.Boolean),
          primary_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          }),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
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
        (() => {
          const M0 = CommonShardsOperationResponseBaseSchema
          const M1 = Schema.Struct({
            task: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
              }),
            ),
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
  getIndexMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          write_index_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          date_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Controls whether dynamic date detection is enabled.',
            }),
          ),
          dynamic: Schema.optionalKey(CommonMappingDynamicMappingSchema),
          dynamic_date_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            }),
          ),
          dynamic_templates: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, CommonMappingDynamicTemplateSchema),
              Schema.Array(Schema.Record(Schema.String, CommonMappingDynamicTemplateSchema)),
            ]).annotate({ description: 'Specify dynamic templates for the mapping.' }),
          ),
          _field_names: Schema.optionalKey(CommonMappingFieldNamesFieldSchema),
          _meta: Schema.optionalKey(CommonMetadataSchema),
          numeric_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically map strings into numeric data types for all fields.',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, CommonMappingPropertySchema).annotate({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            }),
          ),
          _routing: Schema.optionalKey(CommonMappingRoutingFieldSchema),
          _source: Schema.optionalKey(CommonMappingSourceFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          write_index_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          date_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Controls whether dynamic date detection is enabled.',
            }),
          ),
          dynamic: Schema.optionalKey(CommonMappingDynamicMappingSchema),
          dynamic_date_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            }),
          ),
          dynamic_templates: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, CommonMappingDynamicTemplateSchema),
              Schema.Array(Schema.Record(Schema.String, CommonMappingDynamicTemplateSchema)),
            ]).annotate({ description: 'Specify dynamic templates for the mapping.' }),
          ),
          _field_names: Schema.optionalKey(CommonMappingFieldNamesFieldSchema),
          _meta: Schema.optionalKey(CommonMetadataSchema),
          numeric_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically map strings into numeric data types for all fields.',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, CommonMappingPropertySchema).annotate({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            }),
          ),
          _routing: Schema.optionalKey(CommonMappingRoutingFieldSchema),
          _source: Schema.optionalKey(CommonMappingSourceFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonIndicesResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMappingFieldFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: CommonFieldsSchema,
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_defaults: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
        Schema.Record(Schema.String, IndicesGetFieldMappingTypeFieldMappingsSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(CommonIdsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ docs: Schema.Array(CoreMgetResponseItemSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(CommonIdsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ docs: Schema.Array(CoreMgetResponseItemSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ids: Schema.optionalKey(Schema.Array(CommonIdSchema)),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMtermvectorsOperationSchema).annotate({
              description: 'Array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(CoreMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ids: Schema.optionalKey(Schema.Array(CommonIdSchema)),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMtermvectorsOperationSchema).annotate({
              description: 'Array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(CoreMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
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
        Schema.Union([
          Schema.StructWithRest(Schema.Struct({ task: Schema.optionalKey(CommonTaskIdSchema) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['task'].includes(key))),
          ),
          Schema.StructWithRest(
            Schema.Struct({ acknowledged: Schema.Boolean, shards_acknowledged: Schema.Boolean }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['acknowledged', 'shards_acknowledged'].includes(key),
              ),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexRankEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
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
  postIndexRankEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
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
  getIndexRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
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
  postIndexSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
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
  getIndexSearchShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, CommonNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(CommonNodeShardSchema)),
          indices: Schema.Record(Schema.String, CoreSearchShardsShardStoreIndexSchema),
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
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, CommonNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(CommonNodeShardSchema)),
          indices: Schema.Record(Schema.String, CoreSearchShardsShardStoreIndexSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexSearchPointInTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
          allow_partial_pit_creation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow if point in time can be created with partial failures.',
            }),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          keep_alive: Schema.optionalKey(CommonDurationSchema),
          preference: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('random')),
          ).annotate({
            description: 'Specify the node or shard the operation should be performed on.',
          }),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          pit_id: Schema.optionalKey(Schema.String),
          _shards: Schema.optionalKey(CommonShardStatisticsSchema),
          creation_time: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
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
          index: CommonIndicesSchema,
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
  postIndexSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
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
  getIndexSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
          indices: Schema.Record(Schema.String, IndicesSegmentsIndexSegmentSchema),
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesCommonIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          preserve_existing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          mode: Schema.optionalKey(Schema.String),
          routing_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          soft_deletes: Schema.optionalKey(IndicesCommonSoftDeletesSchema),
          'soft_deletes.retention_lease.period': Schema.optionalKey(CommonDurationSchema),
          sort: Schema.optionalKey(IndicesCommonIndexSegmentSortSchema),
          number_of_shards: Schema.optionalKey(CommonStringifiedIntegerSchema),
          number_of_replicas: Schema.optionalKey(CommonStringifiedIntegerSchema),
          number_of_routing_shards: Schema.optionalKey(CommonStringifiedIntegerSchema),
          check_on_startup: Schema.optionalKey(IndicesCommonIndexCheckOnStartupSchema),
          codec: Schema.optionalKey(
            Schema.String.annotate({ description: 'The compression type for stored data.' }),
          ),
          routing_partition_size: Schema.optionalKey(CommonStringifiedIntegerSchema),
          load_fixed_bitset_filters_eagerly: Schema.optionalKey(CommonStringifiedBooleanSchema),
          hidden: Schema.optionalKey(CommonStringifiedBooleanSchema),
          auto_expand_replicas: Schema.optionalKey(
            Schema.String.annotate({ description: 'The range of replicas to maintain.' }),
          ),
          merge: Schema.optionalKey(IndicesCommonIndexSettingsMergeSchema),
          'merge.scheduler.max_thread_count': Schema.optionalKey(CommonStringifiedIntegerSchema),
          search: Schema.optionalKey(IndicesCommonIndexSettingsSearchSchema),
          'search.idle.after': Schema.optionalKey(CommonDurationSchema),
          refresh_interval: Schema.optionalKey(CommonDurationSchema),
          max_result_window: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_inner_result_window: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_rescore_window: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_docvalue_fields_search: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_script_fields: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_ngram_diff: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_shingle_diff: Schema.optionalKey(CommonStringifiedIntegerSchema),
          blocks: Schema.optionalKey(IndicesCommonIndexSettingBlocksSchema),
          'blocks.read_only': Schema.optionalKey(CommonStringifiedBooleanSchema),
          'blocks.read_only_allow_delete': Schema.optionalKey(CommonStringifiedBooleanSchema),
          'blocks.read': Schema.optionalKey(CommonStringifiedBooleanSchema),
          'blocks.write': Schema.optionalKey(CommonStringifiedBooleanSchema),
          'blocks.metadata': Schema.optionalKey(CommonStringifiedBooleanSchema),
          max_refresh_listeners: Schema.optionalKey(CommonStringifiedIntegerSchema),
          analyze: Schema.optionalKey(IndicesCommonIndexSettingsAnalyzeSchema),
          'analyze.max_token_count': Schema.optionalKey(CommonStringifiedIntegerSchema),
          highlight: Schema.optionalKey(IndicesCommonIndexSettingsHighlightSchema),
          'highlight.max_analyzed_offset': Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_terms_count: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_regex_length: Schema.optionalKey(CommonStringifiedIntegerSchema),
          routing: Schema.optionalKey(IndicesCommonIndexRoutingSchema),
          gc_deletes: Schema.optionalKey(CommonDurationSchema),
          default_pipeline: Schema.optionalKey(CommonPipelineNameSchema),
          final_pipeline: Schema.optionalKey(CommonPipelineNameSchema),
          lifecycle: Schema.optionalKey(IndicesCommonIndexSettingsLifecycleSchema),
          'lifecycle.name': Schema.optionalKey(CommonNameSchema),
          provided_name: Schema.optionalKey(CommonNameSchema),
          creation_date: Schema.optionalKey(CommonStringifiedEpochTimeUnitMillisSchema),
          creation_date_string: Schema.optionalKey(CommonDateTimeSchema),
          uuid: Schema.optionalKey(CommonUuidSchema),
          version: Schema.optionalKey(IndicesCommonIndexVersioningSchema),
          verified_before_close: Schema.optionalKey(CommonStringifiedBooleanSchema),
          format: Schema.optionalKey(CommonStringifiedIntegerSchema),
          max_slices_per_scroll: Schema.optionalKey(CommonStringifiedIntegerSchema),
          translog: Schema.optionalKey(IndicesCommonTranslogSchema),
          'translog.durability': Schema.optionalKey(IndicesCommonTranslogDurabilitySchema),
          'translog.flush_threshold_size': Schema.optionalKey(CommonHumanReadableByteCountSchema),
          query_string: Schema.optionalKey(IndicesCommonIndexSettingsQueryStringSchema),
          'query_string.lenient': Schema.optionalKey(CommonStringifiedBooleanSchema),
          priority: Schema.optionalKey(CommonStringifiedIntegerSchema),
          top_metrics_max_size: Schema.optionalKey(CommonStringifiedIntegerSchema),
          analysis: Schema.optionalKey(IndicesCommonIndexSettingsAnalysisSchema),
          settings: Schema.optionalKey(IndicesCommonIndexSettingsSchema),
          queries: Schema.optionalKey(IndicesCommonIndexSettingsQueriesSchema),
          similarity: Schema.optionalKey(IndicesCommonIndexSettingsSimilaritySchema),
          mapping: Schema.optionalKey(IndicesCommonIndexSettingsMappingSchema),
          indexing: Schema.optionalKey(IndicesCommonIndexSettingsIndexingSchema),
          indexing_pressure: Schema.optionalKey(IndicesCommonIndexingPressureSchema),
          store: Schema.optionalKey(IndicesCommonIndexSettingsStoreSchema),
          knn: Schema.optionalKey(CommonStringifiedBooleanSchema),
          'knn.algo_param.ef_search': Schema.optionalKey(CommonStringifiedIntegerSchema),
          'composite_index.star_tree': Schema.optionalKey(IndicesCommonIndexSettingsStarTreeSchema),
          ingestion_source: Schema.optionalKey(IndicesCommonIngestionSourceSchema),
          'replication.type': Schema.optionalKey(
            IndicesCommonReplicationTypeSchema.annotate({
              description: 'Defines the replication type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexSettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          name: CommonNamesSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesCommonIndexStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexShardStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand_wildcards: CommonExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          status: Schema.Union([
            IndicesShardStoresShardStoreStatusSchema,
            Schema.Array(IndicesShardStoresShardStoreStatusSchema),
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(['yellow', 'red']))),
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
          index: CommonIndexNameSchema,
          target: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          copy_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'whether or not to copy settings from the source index.' }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the target index.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  postIndexShrinkTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          target: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          copy_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'whether or not to copy settings from the source index.' }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the target index.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  getIndexSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonTDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headIndexSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndexNameSchema,
          target: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          copy_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'whether or not to copy settings from the source index.' }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  postIndexSplitTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          target: CommonIndexNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          copy_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'whether or not to copy settings from the source index.' }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          task_execution_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the resulting index.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Configuration options for the target index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            shards_acknowledged: Schema.Boolean,
            index: CommonIndexNameSchema,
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
  getIndexStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(CommonStringOrStringArraySchema),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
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
          _shards: CommonShardStatisticsSchema,
          _all: IndicesStatsAllIndicesStatsSchema,
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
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
          index: CommonIndicesSchema,
          metric: Schema.Union([IndicesStatsMetricSchema, Schema.Array(IndicesStatsMetricSchema)]),
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(CommonStringOrStringArraySchema),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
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
          _shards: CommonShardStatisticsSchema,
          _all: IndicesStatsAllIndicesStatsSchema,
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexTermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(CoreTermvectorsFilterSchema),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Overrides the default per-field analyzer.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(CommonIdSchema),
          _index: CommonIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, CoreTermvectorsTermVectorSchema),
          ),
          took: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _version: CommonVersionNumberSchema,
          _type: Schema.optionalKey(CommonTypeSchema),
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
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(CoreTermvectorsFilterSchema),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Overrides the default per-field analyzer.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(CommonIdSchema),
          _index: CommonIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, CoreTermvectorsTermVectorSchema),
          ),
          took: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _version: CommonVersionNumberSchema,
          _type: Schema.optionalKey(CommonTypeSchema),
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
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(CoreTermvectorsFilterSchema),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Overrides the default per-field analyzer.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(CommonIdSchema),
          _index: CommonIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, CoreTermvectorsTermVectorSchema),
          ),
          took: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _version: CommonVersionNumberSchema,
          _type: Schema.optionalKey(CommonTypeSchema),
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
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            }),
          ),
          filter: Schema.optionalKey(CoreTermvectorsFilterSchema),
          per_field_analyzer: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Overrides the default per-field analyzer.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          found: Schema.Boolean,
          _id: Schema.optionalKey(CommonIdSchema),
          _index: CommonIndexNameSchema,
          term_vectors: Schema.optionalKey(
            Schema.Record(Schema.String, CoreTermvectorsTermVectorSchema),
          ),
          took: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          _version: CommonVersionNumberSchema,
          _type: Schema.optionalKey(CommonTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of fields to exclude from the returned `_source` field.',
            }),
          ),
          _source_includes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of fields to extract and return from the `_source` field.',
            }),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          conflicts: Schema.optionalKey(CommonConflictsSchema),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          from: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_docs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pipeline: Schema.optionalKey(Schema.String),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(
            Schema.String.annotate({ description: 'Query in the Lucene query string syntax.' }),
          ),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          request_cache: Schema.optionalKey(Schema.Boolean),
          requests_per_second: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          scroll: Schema.optionalKey(CommonDurationSchema),
          scroll_size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          search_timeout: Schema.optionalKey(CommonDurationSchema),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Deprecated, use `max_docs` instead.',
            }),
          ),
          slices: Schema.optionalKey(CommonSlicesSchema),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          timeout: Schema.optionalKey(CommonDurationSchema),
          version: Schema.optionalKey(Schema.Boolean),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          script: Schema.optionalKey(CommonScriptSchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CommonBulkByScrollResponseBaseSchema,
          Schema.Struct({ task: Schema.optionalKey(CommonTaskIdSchema) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          index: CommonIndexNameSchema,
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          if_primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          lang: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('painless'))),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          retry_on_conflict: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          detect_noop: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
            }),
          ),
          doc: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A partial update to an existing document.',
            }),
          ),
          doc_as_upsert: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
            }),
          ),
          script: Schema.optionalKey(CommonScriptSchema),
          scripted_upsert: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to execute the script whether or not the document exists.',
            }),
          ),
          upsert: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreUpdateUpdateWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            }),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            }),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesCommonIndexGetUpgradeStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            }),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            }),
          ),
          only_ancient_segments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
            }),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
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
        (() => {
          const M0 = CommonShardsOperationResponseBaseSchema
          const M1 = Schema.Struct({
            upgraded_indices: Schema.optionalKey(
              Schema.Record(Schema.String, IndicesCommonUpgradeVersionStatusSchema),
            ),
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
  getIndexValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          all_shards: Schema.optionalKey(Schema.Boolean),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          rewrite: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(CommonShardStatisticsSchema),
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
          index: CommonIndicesSchema,
          all_shards: Schema.optionalKey(Schema.Boolean),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          rewrite: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(CommonShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.String,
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
    .output(Schema.toStandardSchemaV1(IngestionCommonPauseIngestionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexIngestionResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.String,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          reset_settings: Schema.optionalKey(
            Schema.Array(IngestionCommonResetSettingsSchema).annotate({
              description:
                'Reset settings to be applied before resuming ingestion on a shard. This is optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngestionCommonResumeIngestionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexIngestionState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.String,
          next_token: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngestionCommonGetIngestionStateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
