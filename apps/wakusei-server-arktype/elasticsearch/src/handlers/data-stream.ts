import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'include_defaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ data_streams: type(IndicesTypesDataStreamSchema).array() }))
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
    type({
      name: TypesDataStreamNameSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      name: TypesDataStreamNamesSchema,
      'master_timeout?': TypesDurationSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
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
  .input(type({ 'expand_wildcards?': TypesExpandWildcardsSchema }))
  .output(
    type({
      _shards: TypesShardStatisticsSchema.describe(
        'Contains information about shards that attempted to execute the request.',
      ),
      backing_indices: type('number').describe(
        'Total number of backing indices for the selected data streams.',
      ),
      data_stream_count: type('number').describe('Total number of selected data streams.'),
      data_streams: type(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
        .array()
        .describe('Contains statistics for the selected data streams.'),
      'total_store_sizes?': TypesByteSizeSchema.describe(
        'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
      ),
      total_store_size_bytes: type('number').describe(
        'Total size, in bytes, of all shards for the selected data streams.',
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
  .input(type({ name: TypesIndicesSchema, 'expand_wildcards?': TypesExpandWildcardsSchema }))
  .output(
    type({
      _shards: TypesShardStatisticsSchema.describe(
        'Contains information about shards that attempted to execute the request.',
      ),
      backing_indices: type('number').describe(
        'Total number of backing indices for the selected data streams.',
      ),
      data_stream_count: type('number').describe('Total number of selected data streams.'),
      data_streams: type(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
        .array()
        .describe('Contains statistics for the selected data streams.'),
      'total_store_sizes?': TypesByteSizeSchema.describe(
        'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
      ),
      total_store_size_bytes: type('number').describe(
        'Total size, in bytes, of all shards for the selected data streams.',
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'include_defaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(
    type({
      data_streams: type(IndicesGetDataLifecycleDataStreamWithLifecycleSchema).array(),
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      'data_retention?': TypesDurationSchema.describe(
        'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
      ),
      'downsampling?': type(IndicesTypesDownsamplingRoundSchema)
        .array()
        .describe(
          'The downsampling configuration to execute for the managed backing index after rollover.',
        ),
      'downsampling_method?': IndicesTypesSamplingMethodSchema.describe(
        'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
      ),
      'enabled?': type('boolean').describe(
        "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(
    type({ data_streams: type(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema).array() }),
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      'failure_store?': IndicesTypesDataStreamFailureStoreSchema.describe(
        'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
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
    type({
      name: TypesDataStreamNamesSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'include_defaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ data_streams: type(IndicesTypesDataStreamSchema).array() }))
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
  .input(type({ name: TypesIndicesSchema, 'master_timeout?': TypesDurationSchema }))
  .output(
    type({ data_streams: type(IndicesGetDataStreamMappingsDataStreamMappingsSchema).array() }),
  )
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
    type({
      name: TypesIndicesSchema,
      'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      'all_field?': TypesMappingAllFieldSchema,
      'date_detection?': type('boolean'),
      'dynamic?': TypesMappingDynamicMappingSchema,
      'dynamic_date_formats?': type('string[]'),
      'dynamic_templates?': type(type({ '[string]': TypesMappingDynamicTemplateSchema })).array(),
      '_field_names?': TypesMappingFieldNamesFieldSchema,
      'index_field?': TypesMappingIndexFieldSchema,
      '_meta?': TypesMetadataSchema,
      'numeric_detection?': type('boolean'),
      'properties?': type({ '[string]': TypesMappingPropertySchema }),
      '_routing?': TypesMappingRoutingFieldSchema,
      '_size?': TypesMappingSizeFieldSchema,
      '_source?': TypesMappingSourceFieldSchema,
      'runtime?': type({ '[string]': TypesMappingRuntimeFieldSchema }),
      'enabled?': type('boolean'),
      'subobjects?': TypesMappingSubobjectsSchema,
      '_data_stream_timestamp?': TypesMappingDataStreamTimestampSchema,
    }),
  )
  .output(
    type({
      data_streams: type(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema).array(),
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
  .input(type({ name: TypesIndicesSchema, 'master_timeout?': TypesDurationSchema }))
  .output(
    type({ data_streams: type(IndicesGetDataStreamSettingsDataStreamSettingsSchema).array() }),
  )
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
    type({
      name: TypesIndicesSchema,
      'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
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
  .output(
    type({
      data_streams: type(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema).array(),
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
    type({
      name: TypesIndexNameSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      actions: type(IndicesModifyDataStreamActionSchema).array().describe('Actions to perform.'),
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
  .input(type({ name: TypesIndexNameSchema, 'master_timeout?': TypesDurationSchema }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
