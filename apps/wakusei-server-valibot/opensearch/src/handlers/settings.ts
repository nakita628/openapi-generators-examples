import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDateTimeSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonHumanReadableByteCountSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonPipelineNameSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonStringifiedEpochTimeUnitMillisSchema,
  CommonStringifiedIntegerSchema,
  CommonUuidSchema,
  IndicesCommonIndexCheckOnStartupSchema,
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
} from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/_settings',
    description: 'Returns settings for one or more indexes.',
  })
  .input(
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.record(v.string(), IndicesCommonIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettings = os
  .route({ method: 'PUT', path: '/_settings', description: 'Updates the index settings.' })
  .input(
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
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
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      index: v.optional(IndicesCommonIndexSettingsSchema),
      mode: v.optional(v.string()),
      routing_path: v.optional(CommonStringOrStringArraySchema),
      soft_deletes: v.optional(IndicesCommonSoftDeletesSchema),
      'soft_deletes.retention_lease.period': v.optional(CommonDurationSchema),
      sort: v.optional(IndicesCommonIndexSegmentSortSchema),
      number_of_shards: v.optional(CommonStringifiedIntegerSchema),
      number_of_replicas: v.optional(CommonStringifiedIntegerSchema),
      number_of_routing_shards: v.optional(CommonStringifiedIntegerSchema),
      check_on_startup: v.optional(IndicesCommonIndexCheckOnStartupSchema),
      codec: v.optional(v.pipe(v.string(), v.description('The compression type for stored data.'))),
      routing_partition_size: v.optional(CommonStringifiedIntegerSchema),
      load_fixed_bitset_filters_eagerly: v.optional(CommonStringifiedBooleanSchema),
      hidden: v.optional(CommonStringifiedBooleanSchema),
      auto_expand_replicas: v.optional(
        v.pipe(v.string(), v.description('The range of replicas to maintain.')),
      ),
      merge: v.optional(IndicesCommonIndexSettingsMergeSchema),
      'merge.scheduler.max_thread_count': v.optional(CommonStringifiedIntegerSchema),
      search: v.optional(IndicesCommonIndexSettingsSearchSchema),
      'search.idle.after': v.optional(CommonDurationSchema),
      refresh_interval: v.optional(CommonDurationSchema),
      max_result_window: v.optional(CommonStringifiedIntegerSchema),
      max_inner_result_window: v.optional(CommonStringifiedIntegerSchema),
      max_rescore_window: v.optional(CommonStringifiedIntegerSchema),
      max_docvalue_fields_search: v.optional(CommonStringifiedIntegerSchema),
      max_script_fields: v.optional(CommonStringifiedIntegerSchema),
      max_ngram_diff: v.optional(CommonStringifiedIntegerSchema),
      max_shingle_diff: v.optional(CommonStringifiedIntegerSchema),
      blocks: v.optional(IndicesCommonIndexSettingBlocksSchema),
      'blocks.read_only': v.optional(CommonStringifiedBooleanSchema),
      'blocks.read_only_allow_delete': v.optional(CommonStringifiedBooleanSchema),
      'blocks.read': v.optional(CommonStringifiedBooleanSchema),
      'blocks.write': v.optional(CommonStringifiedBooleanSchema),
      'blocks.metadata': v.optional(CommonStringifiedBooleanSchema),
      max_refresh_listeners: v.optional(CommonStringifiedIntegerSchema),
      analyze: v.optional(IndicesCommonIndexSettingsAnalyzeSchema),
      'analyze.max_token_count': v.optional(CommonStringifiedIntegerSchema),
      highlight: v.optional(IndicesCommonIndexSettingsHighlightSchema),
      'highlight.max_analyzed_offset': v.optional(CommonStringifiedIntegerSchema),
      max_terms_count: v.optional(CommonStringifiedIntegerSchema),
      max_regex_length: v.optional(CommonStringifiedIntegerSchema),
      routing: v.optional(IndicesCommonIndexRoutingSchema),
      gc_deletes: v.optional(CommonDurationSchema),
      default_pipeline: v.optional(CommonPipelineNameSchema),
      final_pipeline: v.optional(CommonPipelineNameSchema),
      lifecycle: v.optional(IndicesCommonIndexSettingsLifecycleSchema),
      'lifecycle.name': v.optional(CommonNameSchema),
      provided_name: v.optional(CommonNameSchema),
      creation_date: v.optional(CommonStringifiedEpochTimeUnitMillisSchema),
      creation_date_string: v.optional(CommonDateTimeSchema),
      uuid: v.optional(CommonUuidSchema),
      version: v.optional(IndicesCommonIndexVersioningSchema),
      verified_before_close: v.optional(CommonStringifiedBooleanSchema),
      format: v.optional(CommonStringifiedIntegerSchema),
      max_slices_per_scroll: v.optional(CommonStringifiedIntegerSchema),
      translog: v.optional(IndicesCommonTranslogSchema),
      'translog.durability': v.optional(IndicesCommonTranslogDurabilitySchema),
      'translog.flush_threshold_size': v.optional(CommonHumanReadableByteCountSchema),
      query_string: v.optional(IndicesCommonIndexSettingsQueryStringSchema),
      'query_string.lenient': v.optional(CommonStringifiedBooleanSchema),
      priority: v.optional(CommonStringifiedIntegerSchema),
      top_metrics_max_size: v.optional(CommonStringifiedIntegerSchema),
      analysis: v.optional(IndicesCommonIndexSettingsAnalysisSchema),
      settings: v.optional(IndicesCommonIndexSettingsSchema),
      queries: v.optional(IndicesCommonIndexSettingsQueriesSchema),
      similarity: v.optional(IndicesCommonIndexSettingsSimilaritySchema),
      mapping: v.optional(IndicesCommonIndexSettingsMappingSchema),
      indexing: v.optional(IndicesCommonIndexSettingsIndexingSchema),
      indexing_pressure: v.optional(IndicesCommonIndexingPressureSchema),
      store: v.optional(IndicesCommonIndexSettingsStoreSchema),
      knn: v.optional(CommonStringifiedBooleanSchema),
      'knn.algo_param.ef_search': v.optional(CommonStringifiedIntegerSchema),
      'composite_index.star_tree': v.optional(IndicesCommonIndexSettingsStarTreeSchema),
      ingestion_source: v.optional(IndicesCommonIngestionSourceSchema),
      'replication.type': v.optional(IndicesCommonReplicationTypeSchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsName = os
  .route({
    method: 'GET',
    path: '/_settings/{name}',
    description: 'Returns settings for one or more indexes.',
  })
  .input(
    v.object({
      name: CommonNamesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.record(v.string(), IndicesCommonIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
