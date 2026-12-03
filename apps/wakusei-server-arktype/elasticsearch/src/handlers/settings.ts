import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_defaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ '[string]': IndicesTypesIndexStateSchema }))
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'preserve_existing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reopen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': TypesDurationSchema,
      'index?': IndicesTypesIndexSettingsSchema,
      'mode?': type('string'),
      'routing_path?': type('string | string[]'),
      'soft_deletes?': IndicesTypesSoftDeletesSchema,
      'sort?': IndicesTypesIndexSegmentSortSchema,
      'number_of_shards?': type('number | string'),
      'number_of_replicas?': type('number | string'),
      'number_of_routing_shards?': type('number'),
      'check_on_startup?': IndicesTypesIndexCheckOnStartupSchema,
      'codec?': type('string'),
      'routing_partition_size?': SpecUtilsStringifiedintegerSchema,
      'load_fixed_bitset_filters_eagerly?': type('boolean'),
      'hidden?': type('boolean | string'),
      'auto_expand_replicas?': type('string').or(SpecUtilsNullValueSchema),
      'merge?': IndicesTypesMergeSchema,
      'search?': IndicesTypesSettingsSearchSchema,
      'refresh_interval?': TypesDurationSchema,
      'max_result_window?': SpecUtilsStringifiedintegerSchema,
      'max_inner_result_window?': type('number'),
      'max_rescore_window?': type('number'),
      'max_docvalue_fields_search?': type('number'),
      'max_script_fields?': type('number'),
      'max_ngram_diff?': type('number'),
      'max_shingle_diff?': type('number'),
      'blocks?': IndicesTypesIndexSettingBlocksSchema,
      'max_refresh_listeners?': type('number'),
      'analyze?': IndicesTypesSettingsAnalyzeSchema.describe(
        'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
      ),
      'highlight?': IndicesTypesSettingsHighlightSchema,
      'max_terms_count?': type('number'),
      'max_regex_length?': type('number'),
      'routing?': IndicesTypesIndexRoutingSchema,
      'unassigned?': IndicesTypesIndexSettingsUnassignedSchema,
      'gc_deletes?': TypesDurationSchema,
      'default_pipeline?': TypesPipelineNameSchema,
      'final_pipeline?': TypesPipelineNameSchema,
      'lifecycle?': IndicesTypesIndexSettingsLifecycleSchema,
      'provided_name?': TypesNameSchema,
      'creation_date?': SpecUtilsStringifiedEpochTimeUnitMillisSchema,
      'creation_date_string?': TypesDateTimeSchema,
      'uuid?': TypesUuidSchema,
      'version?': IndicesTypesIndexVersioningSchema,
      'verified_before_close?': type('boolean | string'),
      'format?': type('string | number'),
      'max_slices_per_scroll?': type('number'),
      'translog?': IndicesTypesTranslogSchema,
      'query_string?': IndicesTypesSettingsQueryStringSchema,
      'priority?': type('number | string'),
      'top_metrics_max_size?': type('number'),
      'analysis?': IndicesTypesIndexSettingsAnalysisSchema,
      'settings?': IndicesTypesIndexSettingsSchema,
      'time_series?': IndicesTypesIndexSettingsTimeSeriesSchema,
      'queries?': IndicesTypesQueriesSchema,
      'requests?': IndicesTypesRequestsSchema,
      'similarity?': type({ '[string]': IndicesTypesSettingsSimilaritySchema }).describe(
        'Configure custom similarity settings to customize how search results are scored.',
      ),
      'mapping?': IndicesTypesMappingLimitSettingsSchema.describe(
        'Enable or disable dynamic mapping for an index.',
      ),
      'indexing.slowlog?': IndicesTypesIndexingSlowlogSettingsSchema,
      'indexing_pressure?': IndicesTypesIndexingPressureSchema.describe(
        'Configure indexing back pressure limits.',
      ),
      'store?': IndicesTypesStorageSchema.describe(
        'The store module allows you to control how index data is stored and accessed on disk.',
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
    type({
      name: TypesNamesSchema,
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'flat_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_defaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ '[string]': IndicesTypesIndexStateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
