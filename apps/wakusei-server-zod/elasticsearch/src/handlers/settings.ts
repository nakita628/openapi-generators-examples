import { os } from '@orpc/server'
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

export const getSettings = os
  .route({
    method: 'GET',
    path: '/_settings',
    tags: ['indices'],
    summary: 'Get index settings',
    description:
      "Get setting information for one or more indices.\nFor data streams, it returns setting information for the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettings = os
  .route({
    method: 'PUT',
    path: '/_settings',
    tags: ['indices'],
    summary: 'Update index settings',
    description:
      'Changes dynamic index settings in real time.\nFor data streams, index setting changes are applied to all backing indices by default.\n\nTo revert a setting to the default value, use a null value.\nThe list of per-index settings that can be updated dynamically on live indices can be found in index settings documentation.\nTo preserve existing settings from being updated, set the `preserve_existing` parameter to `true`.\n\nFor performance optimization during bulk indexing, you can disable the refresh interval.\nRefer to [disable refresh interval](https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/indexing-speed#disable-refresh-interval) for an example.\nThere are multiple valid ways to represent index settings in the request body. You can specify only the setting, for example:\n\n```\n{\n  "number_of_replicas": 1\n}\n```\n\nOr you can use an `index` setting object:\n```\n{\n  "index": {\n    "number_of_replicas": 1\n  }\n}\n```\n\nOr you can use dot annotation:\n```\n{\n  "index.number_of_replicas": 1\n}\n```\n\nOr you can embed any of the aforementioned options in a `settings` object. For example:\n\n```\n{\n  "settings": {\n    "index": {\n      "number_of_replicas": 1\n    }\n  }\n}\n```\n\nNOTE: You can only define new analyzers on closed indices.\nTo add an analyzer, you must close the index, define the analyzer, and reopen the index.\nYou cannot close the write index of a data stream.\nTo update the analyzer for a data stream\'s write index and future backing indices, update the analyzer in the index template used by the stream.\nThen roll over the data stream to apply the new analyzer to the stream\'s write index and future backing indices.\nThis affects searches and any new data added to the stream after the rollover.\nHowever, it does not affect the data stream\'s backing indices or their existing data.\nTo change the analyzer for existing backing indices, you must create a new data stream and reindex your data into it.\nRefer to [updating analyzers on existing indices](https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices) for step-by-step examples.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      preserve_existing: z.stringbool().default(false).exactOptional(),
      reopen: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsName = os
  .route({
    method: 'GET',
    path: '/_settings/{name}',
    tags: ['indices'],
    summary: 'Get index settings',
    description:
      "Get setting information for one or more indices.\nFor data streams, it returns setting information for the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    z.object({
      name: TypesNamesSchema,
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
