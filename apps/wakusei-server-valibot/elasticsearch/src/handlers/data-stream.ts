import { os } from '@orpc/server'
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

export const getDataStreamName = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}',
    tags: ['data stream'],
    summary: 'Get data streams',
    description:
      'Get information about one or more data streams.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ data_streams: v.array(IndicesTypesDataStreamSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamName = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}',
    tags: ['data stream'],
    summary: 'Create a data stream',
    description:
      'You must have a matching index template with data stream enabled.\n\n## Required authorization\n\n* Index privileges: `create_index`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataStreamName = os
  .route({
    method: 'DELETE',
    path: '/_data_stream/{name}',
    tags: ['data stream'],
    summary: 'Delete data streams',
    description:
      'Deletes one or more data streams and their backing indices.\n\n## Required authorization\n\n* Index privileges: `delete_index`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamStats = os
  .route({
    method: 'GET',
    path: '/_data_stream/_stats',
    tags: ['data stream'],
    summary: 'Get data stream stats',
    description:
      'Get statistics for one or more data streams.\n\n## Required authorization\n\n* Index privileges: `monitor`\n',
  })
  .input(
    v.object({
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open,closed')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameStats = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_stats',
    tags: ['data stream'],
    summary: 'Get data stream stats',
    description:
      'Get statistics for one or more data streams.\n\n## Required authorization\n\n* Index privileges: `monitor`\n',
  })
  .input(
    v.object({
      name: TypesIndicesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open,closed')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameLifecycle = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_lifecycle',
    tags: ['data stream'],
    summary: 'Get data stream lifecycles',
    description:
      'Get the data stream lifecycle configuration of one or more data streams.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      data_streams: v.array(IndicesGetDataLifecycleDataStreamWithLifecycleSchema),
      global_retention: IndicesGetDataLifecycleTypesGlobalRetentionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamNameLifecycle = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}/_lifecycle',
    tags: ['data stream'],
    summary: 'Update data stream lifecycles',
    description:
      'Update the data stream lifecycle of the specified data streams.\n\n## Required authorization\n\n* Index privileges: `manage_data_stream_lifecycle`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataStreamNameLifecycle = os
  .route({
    method: 'DELETE',
    path: '/_data_stream/{name}/_lifecycle',
    tags: ['indices'],
    summary: 'Delete data stream lifecycles',
    description:
      'Removes the data stream lifecycle from a data stream, rendering it not managed by the data stream lifecycle.\n\n## Required authorization\n\n* Index privileges: `manage_data_stream_lifecycle`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameOptions = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_options',
    tags: ['data stream'],
    summary: 'Get data stream options',
    description:
      'Get the data stream options configuration of one or more data streams.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({ data_streams: v.array(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamNameOptions = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}/_options',
    tags: ['data stream'],
    summary: 'Update data stream options',
    description:
      'Update the data stream options of the specified data streams.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataStreamNameOptions = os
  .route({
    method: 'DELETE',
    path: '/_data_stream/{name}/_options',
    tags: ['data stream'],
    summary: 'Delete data stream options',
    description:
      'Removes the data stream options from a data stream.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStream = os
  .route({
    method: 'GET',
    path: '/_data_stream',
    tags: ['data stream'],
    summary: 'Get data streams',
    description:
      'Get information about one or more data streams.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ data_streams: v.array(IndicesTypesDataStreamSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameMappings = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_mappings',
    tags: ['data stream'],
    summary: 'Get data stream mappings',
    description:
      'Get mapping information for one or more data streams.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      name: TypesIndicesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({ data_streams: v.array(IndicesGetDataStreamMappingsDataStreamMappingsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamNameMappings = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}/_mappings',
    tags: ['data stream'],
    summary: 'Update data stream mappings',
    description:
      'This API can be used to override mappings on specific data streams. These overrides will take precedence over what\nis specified in the template that the data stream matches. The mapping change is only applied to new write indices\nthat are created during rollover after this API is called. No indices are changed by this API.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesIndicesSchema,
      dry_run: v.optional(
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
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameSettings = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_settings',
    tags: ['data stream'],
    summary: 'Get data stream settings',
    description:
      'Get setting information for one or more data streams.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      name: TypesIndicesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({ data_streams: v.array(IndicesGetDataStreamSettingsDataStreamSettingsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamNameSettings = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}/_settings',
    tags: ['data stream'],
    summary: 'Update data stream settings',
    description:
      'NOTE: Available in 8.19. Not available in earlier versions.\n\nThis API can be used to override settings on specific data streams. These overrides will take precedence over what\nis specified in the template that the data stream matches. To prevent your data stream from getting into an invalid state,\nonly certain settings are allowed. If possible, the setting change is applied to all\nbacking indices. Otherwise, it will be applied when the data stream is next rolled over.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesIndicesSchema,
      dry_run: v.optional(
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
  .output(
    v.object({
      data_streams: v.array(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataStreamMigrateName = os
  .route({
    method: 'POST',
    path: '/_data_stream/_migrate/{name}',
    tags: ['data stream'],
    summary: 'Convert an index alias to a data stream',
    description:
      'Converts an index alias to a data stream.\nYou must have a matching index template that is data stream enabled.\nThe alias must meet the following criteria:\nThe alias must have a write index;\nAll indices for the alias must have a `@timestamp` field mapping of a `date` or `date_nanos` field type;\nThe alias must not have any filters;\nThe alias must not use custom routing.\nIf successful, the request removes the alias and creates a data stream with the same name.\nThe indices for the alias become hidden backing indices for the stream.\nThe write index for the alias becomes the write index for the stream.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataStreamModify = os
  .route({
    method: 'POST',
    path: '/_data_stream/_modify',
    tags: ['data stream'],
    summary: 'Update data streams',
    description:
      'Performs one or more data stream modification actions in a single atomic operation.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      actions: v.pipe(
        v.array(IndicesModifyDataStreamActionSchema),
        v.description('Actions to perform.'),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataStreamPromoteName = os
  .route({
    method: 'POST',
    path: '/_data_stream/_promote/{name}',
    tags: ['data stream'],
    summary: 'Promote a data stream',
    description:
      "Promote a data stream from a replicated data stream managed by cross-cluster replication (CCR) to a regular data stream.\n\nWith CCR auto following, a data stream from a remote cluster can be replicated to the local cluster.\nThese data streams can't be rolled over in the local cluster.\nThese replicated data streams roll over only if the upstream data stream rolls over.\nIn the event that the remote cluster is no longer available, the data stream in the local cluster can be promoted to a regular data stream, which allows these data streams to be rolled over in the local cluster.\n\nNOTE: When promoting a data stream, ensure the local cluster has a data stream enabled index template that matches the data stream.\nIf this is missing, the data stream will not be able to roll over until a matching index template is created.\nThis will affect the lifecycle management of the data stream and interfere with the data stream size and retention.\n\n## Required authorization\n\n* Index privileges: `manage_follow_index`,`manage`\n",
  })
  .input(
    v.object({
      name: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
