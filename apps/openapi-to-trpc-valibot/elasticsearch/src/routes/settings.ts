import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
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
  putSettings: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preserve_existing: v.optional(v.boolean(), false),
        reopen: v.optional(v.boolean(), false),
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
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsName: t.procedure
    .input(
      v.object({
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
})
