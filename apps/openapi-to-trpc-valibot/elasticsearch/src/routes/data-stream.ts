import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesDataStreamsStatsDataStreamsStatsItemSchema,
  IndicesGetDataLifecycleDataStreamWithLifecycleSchema,
  IndicesGetDataLifecycleTypesGlobalRetentionSchema,
  IndicesGetDataStreamMappingsDataStreamMappingsSchema,
  IndicesGetDataStreamOptionsDataStreamWithOptionsSchema,
  IndicesGetDataStreamSettingsDataStreamSettingsSchema,
  IndicesModifyDataStreamActionSchema,
  IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema,
  IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema,
  IndicesTypesDataStreamFailureStoreSchema,
  IndicesTypesDataStreamSchema,
  IndicesTypesDownsamplingRoundSchema,
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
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
  SpecUtilsNullValueSchema,
  SpecUtilsStringifiedEpochTimeUnitMillisSchema,
  SpecUtilsStringifiedintegerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesByteSizeSchema,
  TypesDataStreamNameSchema,
  TypesDataStreamNamesSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMappingAllFieldSchema,
  TypesMappingDataStreamTimestampSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingIndexFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldSchema,
  TypesMappingSizeFieldSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingSubobjectsSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesShardStatisticsSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const dataStreamRouter = t.router({
  getDataStreamName: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        verbose: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ data_streams: v.array(IndicesTypesDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(v.object({ expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open,closed') }))
    .output(
      v.object({
        _shards: v.pipe(
          TypesShardStatisticsSchema,
          v.description('Contains information about shards that attempted to execute the request.'),
        ),
        backing_indices: v.pipe(
          v.number(),
          v.description('Total number of backing indices for the selected data streams.'),
        ),
        data_stream_count: v.pipe(
          v.number(),
          v.description('Total number of selected data streams.'),
        ),
        data_streams: v.pipe(
          v.array(IndicesDataStreamsStatsDataStreamsStatsItemSchema),
          v.description('Contains statistics for the selected data streams.'),
        ),
        total_store_sizes: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
            ),
          ),
        ),
        total_store_size_bytes: v.pipe(
          v.number(),
          v.description('Total size, in bytes, of all shards for the selected data streams.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      v.object({
        name: TypesIndicesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open,closed'),
      }),
    )
    .output(
      v.object({
        _shards: v.pipe(
          TypesShardStatisticsSchema,
          v.description('Contains information about shards that attempted to execute the request.'),
        ),
        backing_indices: v.pipe(
          v.number(),
          v.description('Total number of backing indices for the selected data streams.'),
        ),
        data_stream_count: v.pipe(
          v.number(),
          v.description('Total number of selected data streams.'),
        ),
        data_streams: v.pipe(
          v.array(IndicesDataStreamsStatsDataStreamsStatsItemSchema),
          v.description('Contains statistics for the selected data streams.'),
        ),
        total_store_sizes: v.optional(
          v.pipe(
            TypesByteSizeSchema,
            v.description(
              'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
            ),
          ),
        ),
        total_store_size_bytes: v.pipe(
          v.number(),
          v.description('Total size, in bytes, of all shards for the selected data streams.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameLifecycle: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        data_streams: v.array(IndicesGetDataLifecycleDataStreamWithLifecycleSchema),
        global_retention: IndicesGetDataLifecycleTypesGlobalRetentionSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameLifecycle: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        data_retention: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
            ),
          ),
        ),
        downsampling: v.optional(
          v.pipe(
            v.array(IndicesTypesDownsamplingRoundSchema),
            v.description(
              'The downsampling configuration to execute for the managed backing index after rollover.',
            ),
          ),
        ),
        downsampling_method: v.optional(
          v.pipe(
            IndicesTypesSamplingMethodSchema,
            v.description(
              'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
            ),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameLifecycle: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameOptions: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({ data_streams: v.array(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameOptions: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        failure_store: v.optional(
          v.pipe(
            IndicesTypesDataStreamFailureStoreSchema,
            v.description(
              'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameOptions: t.procedure
    .input(
      v.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStream: t.procedure
    .input(
      v.object({
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        verbose: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ data_streams: v.array(IndicesTypesDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameMappings: t.procedure
    .input(
      v.object({
        name: TypesIndicesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({ data_streams: v.array(IndicesGetDataStreamMappingsDataStreamMappingsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameMappings: t.procedure
    .input(
      v.object({
        name: TypesIndicesSchema,
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        all_field: v.optional(TypesMappingAllFieldSchema),
        date_detection: v.optional(v.boolean()),
        dynamic: v.optional(TypesMappingDynamicMappingSchema),
        dynamic_date_formats: v.optional(v.array(v.string())),
        dynamic_templates: v.optional(
          v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
        ),
        _field_names: v.optional(TypesMappingFieldNamesFieldSchema),
        index_field: v.optional(TypesMappingIndexFieldSchema),
        _meta: v.optional(TypesMetadataSchema),
        numeric_detection: v.optional(v.boolean()),
        properties: v.optional(v.record(v.string(), TypesMappingPropertySchema)),
        _routing: v.optional(TypesMappingRoutingFieldSchema),
        _size: v.optional(TypesMappingSizeFieldSchema),
        _source: v.optional(TypesMappingSourceFieldSchema),
        runtime: v.optional(v.record(v.string(), TypesMappingRuntimeFieldSchema)),
        enabled: v.optional(v.boolean()),
        subobjects: v.optional(TypesMappingSubobjectsSchema),
        _data_stream_timestamp: v.optional(TypesMappingDataStreamTimestampSchema),
      }),
    )
    .output(
      v.object({
        data_streams: v.array(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameSettings: t.procedure
    .input(
      v.object({
        name: TypesIndicesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({ data_streams: v.array(IndicesGetDataStreamSettingsDataStreamSettingsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameSettings: t.procedure
    .input(
      v.object({
        name: TypesIndicesSchema,
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        index: v.optional(IndicesTypesIndexSettingsSchema),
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
    .output(
      v.object({
        data_streams: v.array(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamMigrateName: t.procedure
    .input(
      v.object({
        name: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamModify: t.procedure
    .input(
      v.object({
        actions: v.pipe(
          v.array(IndicesModifyDataStreamActionSchema),
          v.description('Actions to perform.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamPromoteName: t.procedure
    .input(
      v.object({
        name: TypesIndexNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
