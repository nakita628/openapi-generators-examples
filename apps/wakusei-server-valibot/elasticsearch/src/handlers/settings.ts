import { os } from '@orpc/server'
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesIndexStateSchema))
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      preserve_existing: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      reopen: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      index: v.optional(IndicesTypesIndexSettingsSchema),
      mode: v.optional(v.string()),
      routing_path: v.optional(v.union([v.string(), v.array(v.string())])),
      soft_deletes: v.optional(IndicesTypesSoftDeletesSchema),
      sort: v.optional(IndicesTypesIndexSegmentSortSchema),
      number_of_shards: v.optional(v.optional(v.union([v.number(), v.string()]), 1)),
      number_of_replicas: v.optional(v.optional(v.union([v.number(), v.string()]), 0)),
      number_of_routing_shards: v.optional(v.number()),
      check_on_startup: v.optional(v.optional(IndicesTypesIndexCheckOnStartupSchema, 'false')),
      codec: v.optional(v.optional(v.string(), 'LZ4')),
      routing_partition_size: v.optional(v.optional(SpecUtilsStringifiedintegerSchema, 1)),
      load_fixed_bitset_filters_eagerly: v.optional(v.optional(v.boolean(), true)),
      hidden: v.optional(v.optional(v.union([v.boolean(), v.string()]), false)),
      auto_expand_replicas: v.optional(
        v.optional(v.union([v.string(), SpecUtilsNullValueSchema]), 'false'),
      ),
      merge: v.optional(IndicesTypesMergeSchema),
      search: v.optional(IndicesTypesSettingsSearchSchema),
      refresh_interval: v.optional(v.optional(TypesDurationSchema, '1s')),
      max_result_window: v.optional(v.optional(SpecUtilsStringifiedintegerSchema, 10000)),
      max_inner_result_window: v.optional(v.optional(v.number(), 100)),
      max_rescore_window: v.optional(v.optional(v.number(), 10000)),
      max_docvalue_fields_search: v.optional(v.optional(v.number(), 100)),
      max_script_fields: v.optional(v.optional(v.number(), 32)),
      max_ngram_diff: v.optional(v.optional(v.number(), 1)),
      max_shingle_diff: v.optional(v.optional(v.number(), 3)),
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
      max_terms_count: v.optional(v.optional(v.number(), 65536)),
      max_regex_length: v.optional(v.optional(v.number(), 1000)),
      routing: v.optional(IndicesTypesIndexRoutingSchema),
      unassigned: v.optional(IndicesTypesIndexSettingsUnassignedSchema),
      gc_deletes: v.optional(v.optional(TypesDurationSchema, '60s')),
      default_pipeline: v.optional(v.optional(TypesPipelineNameSchema, '_none')),
      final_pipeline: v.optional(v.optional(TypesPipelineNameSchema, '_none')),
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
    v.object({
      name: TypesNamesSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
