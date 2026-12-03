import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data_streams: Schema.Array(IndicesTypesDataStreamSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open,closed')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: TypesShardStatisticsSchema.annotate({
            description: 'Contains information about shards that attempted to execute the request.',
          }),
          backing_indices: Schema.Number.annotate({
            description: 'Total number of backing indices for the selected data streams.',
          }),
          data_stream_count: Schema.Number.annotate({
            description: 'Total number of selected data streams.',
          }),
          data_streams: Schema.Array(IndicesDataStreamsStatsDataStreamsStatsItemSchema).annotate({
            description: 'Contains statistics for the selected data streams.',
          }),
          total_store_sizes: Schema.optionalKey(
            TypesByteSizeSchema.annotate({
              description:
                'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
            }),
          ),
          total_store_size_bytes: Schema.Number.annotate({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndicesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open,closed')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: TypesShardStatisticsSchema.annotate({
            description: 'Contains information about shards that attempted to execute the request.',
          }),
          backing_indices: Schema.Number.annotate({
            description: 'Total number of backing indices for the selected data streams.',
          }),
          data_stream_count: Schema.Number.annotate({
            description: 'Total number of selected data streams.',
          }),
          data_streams: Schema.Array(IndicesDataStreamsStatsDataStreamsStatsItemSchema).annotate({
            description: 'Contains statistics for the selected data streams.',
          }),
          total_store_sizes: Schema.optionalKey(
            TypesByteSizeSchema.annotate({
              description:
                'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
            }),
          ),
          total_store_size_bytes: Schema.Number.annotate({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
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
          data_streams: Schema.Array(IndicesGetDataLifecycleDataStreamWithLifecycleSchema),
          global_retention: IndicesGetDataLifecycleTypesGlobalRetentionSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          data_retention: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
            }),
          ),
          downsampling: Schema.optionalKey(
            Schema.Array(IndicesTypesDownsamplingRoundSchema).annotate({
              description:
                'The downsampling configuration to execute for the managed backing index after rollover.',
            }),
          ),
          downsampling_method: Schema.optionalKey(
            IndicesTypesSamplingMethodSchema.annotate({
              description:
                'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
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
          data_streams: Schema.Array(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          failure_store: Schema.optionalKey(
            IndicesTypesDataStreamFailureStoreSchema.annotate({
              description:
                'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesDataStreamNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data_streams: Schema.Array(IndicesTypesDataStreamSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndicesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_streams: Schema.Array(IndicesGetDataStreamMappingsDataStreamMappingsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndicesSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          all_field: Schema.optionalKey(TypesMappingAllFieldSchema),
          date_detection: Schema.optionalKey(Schema.Boolean),
          dynamic: Schema.optionalKey(TypesMappingDynamicMappingSchema),
          dynamic_date_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          dynamic_templates: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, TypesMappingDynamicTemplateSchema)),
          ),
          _field_names: Schema.optionalKey(TypesMappingFieldNamesFieldSchema),
          index_field: Schema.optionalKey(TypesMappingIndexFieldSchema),
          _meta: Schema.optionalKey(TypesMetadataSchema),
          numeric_detection: Schema.optionalKey(Schema.Boolean),
          properties: Schema.optionalKey(Schema.Record(Schema.String, TypesMappingPropertySchema)),
          _routing: Schema.optionalKey(TypesMappingRoutingFieldSchema),
          _size: Schema.optionalKey(TypesMappingSizeFieldSchema),
          _source: Schema.optionalKey(TypesMappingSourceFieldSchema),
          runtime: Schema.optionalKey(Schema.Record(Schema.String, TypesMappingRuntimeFieldSchema)),
          enabled: Schema.optionalKey(Schema.Boolean),
          subobjects: Schema.optionalKey(TypesMappingSubobjectsSchema),
          _data_stream_timestamp: Schema.optionalKey(TypesMappingDataStreamTimestampSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_streams: Schema.Array(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndicesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_streams: Schema.Array(IndicesGetDataStreamSettingsDataStreamSettingsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndicesSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          index: Schema.optionalKey(IndicesTypesIndexSettingsSchema),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_streams: Schema.Array(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamMigrateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.Array(IndicesModifyDataStreamActionSchema).annotate({
            description: 'Actions to perform.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamPromoteName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIndexNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
