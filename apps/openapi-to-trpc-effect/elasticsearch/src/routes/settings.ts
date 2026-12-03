import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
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
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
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
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesPipelineNameSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  putSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
})
