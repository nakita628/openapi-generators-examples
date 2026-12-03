import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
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
  putSettings: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preserve_existing: z.boolean().default(false).exactOptional(),
        reopen: z.boolean().default(false).exactOptional(),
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
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsName: t.procedure
    .input(
      z.object({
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
})
