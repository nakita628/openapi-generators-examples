import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesTypesDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(
      z.object({
        expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: TypesShardStatisticsSchema.meta({
          description: 'Contains information about shards that attempted to execute the request.',
        }),
        backing_indices: z
          .number()
          .meta({ description: 'Total number of backing indices for the selected data streams.' }),
        data_stream_count: z
          .number()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_sizes: TypesByteSizeSchema.meta({
          description:
            'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
        }).exactOptional(),
        total_store_size_bytes: z
          .number()
          .meta({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      z.object({
        name: TypesIndicesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: TypesShardStatisticsSchema.meta({
          description: 'Contains information about shards that attempted to execute the request.',
        }),
        backing_indices: z
          .number()
          .meta({ description: 'Total number of backing indices for the selected data streams.' }),
        data_stream_count: z
          .number()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_sizes: TypesByteSizeSchema.meta({
          description:
            'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
        }).exactOptional(),
        total_store_size_bytes: z
          .number()
          .meta({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameLifecycle: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        data_streams: z.array(IndicesGetDataLifecycleDataStreamWithLifecycleSchema),
        global_retention: IndicesGetDataLifecycleTypesGlobalRetentionSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameLifecycle: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        data_retention: TypesDurationSchema.meta({
          description:
            'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
        }).exactOptional(),
        downsampling: z
          .array(IndicesTypesDownsamplingRoundSchema)
          .meta({
            description:
              'The downsampling configuration to execute for the managed backing index after rollover.',
          })
          .exactOptional(),
        downsampling_method: IndicesTypesSamplingMethodSchema.meta({
          description:
            'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
        }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
          })
          .exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameLifecycle: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameOptions: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({ data_streams: z.array(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameOptions: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        failure_store: IndicesTypesDataStreamFailureStoreSchema.meta({
          description:
            'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
        }).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameOptions: t.procedure
    .input(
      z.object({
        name: TypesDataStreamNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStream: t.procedure
    .input(
      z.object({
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesTypesDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameMappings: t.procedure
    .input(
      z.object({
        name: TypesIndicesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({ data_streams: z.array(IndicesGetDataStreamMappingsDataStreamMappingsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameMappings: t.procedure
    .input(
      z.object({
        name: TypesIndicesSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        all_field: TypesMappingAllFieldSchema.exactOptional(),
        date_detection: z.boolean().exactOptional(),
        dynamic: TypesMappingDynamicMappingSchema.exactOptional(),
        dynamic_date_formats: z.array(z.string()).exactOptional(),
        dynamic_templates: z
          .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
          .exactOptional(),
        _field_names: TypesMappingFieldNamesFieldSchema.exactOptional(),
        index_field: TypesMappingIndexFieldSchema.exactOptional(),
        _meta: TypesMetadataSchema.exactOptional(),
        numeric_detection: z.boolean().exactOptional(),
        properties: z.record(z.string(), TypesMappingPropertySchema).exactOptional(),
        _routing: TypesMappingRoutingFieldSchema.exactOptional(),
        _size: TypesMappingSizeFieldSchema.exactOptional(),
        _source: TypesMappingSourceFieldSchema.exactOptional(),
        runtime: z.record(z.string(), TypesMappingRuntimeFieldSchema).exactOptional(),
        enabled: z.boolean().exactOptional(),
        subobjects: TypesMappingSubobjectsSchema.exactOptional(),
        _data_stream_timestamp: TypesMappingDataStreamTimestampSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data_streams: z.array(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameSettings: t.procedure
    .input(
      z.object({
        name: TypesIndicesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({ data_streams: z.array(IndicesGetDataStreamSettingsDataStreamSettingsSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameSettings: t.procedure
    .input(
      z.object({
        name: TypesIndicesSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        index: IndicesTypesIndexSettingsSchema.exactOptional(),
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
    .output(
      z.object({
        data_streams: z.array(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamMigrateName: t.procedure
    .input(
      z.object({
        name: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamModify: t.procedure
    .input(
      z.object({
        actions: z
          .array(IndicesModifyDataStreamActionSchema)
          .meta({ description: 'Actions to perform.' }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamPromoteName: t.procedure
    .input(
      z.object({
        name: TypesIndexNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
