import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      verbose: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesTypesDataStreamSchema) }))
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
    z.object({
      name: TypesDataStreamNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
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
    z.object({
      expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
    }),
  )
  .output(
    z.object({
      _shards: TypesShardStatisticsSchema.meta({
        description: 'Contains information about shards that attempted to execute the request.',
      }),
      backing_indices: z
        .number()
        .meta({ description: 'Total number of backing indices for the selected data streams.' }),
      data_stream_count: z.number().meta({ description: 'Total number of selected data streams.' }),
      data_streams: z
        .array(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
        .meta({ description: 'Contains statistics for the selected data streams.' }),
      total_store_sizes: TypesByteSizeSchema.meta({
        description:
          'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
      }).exactOptional(),
      total_store_size_bytes: z
        .number()
        .meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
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
    z.object({
      name: TypesIndicesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
    }),
  )
  .output(
    z.object({
      _shards: TypesShardStatisticsSchema.meta({
        description: 'Contains information about shards that attempted to execute the request.',
      }),
      backing_indices: z
        .number()
        .meta({ description: 'Total number of backing indices for the selected data streams.' }),
      data_stream_count: z.number().meta({ description: 'Total number of selected data streams.' }),
      data_streams: z
        .array(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
        .meta({ description: 'Contains statistics for the selected data streams.' }),
      total_store_sizes: TypesByteSizeSchema.meta({
        description:
          'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
      }).exactOptional(),
      total_store_size_bytes: z
        .number()
        .meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      data_streams: z.array(IndicesGetDataLifecycleDataStreamWithLifecycleSchema),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      data_retention: TypesDurationSchema.meta({
        description:
          'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
      }).exactOptional(),
      downsampling: z
        .array(IndicesTypesDownsamplingRoundSchema)
        .meta({
          description:
            'The downsampling configuration to execute for the managed backing index after rollover.',
        })
        .exactOptional(),
      downsampling_method: IndicesTypesSamplingMethodSchema.meta({
        description:
          'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
      }).exactOptional(),
      enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
        })
        .exactOptional(),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({ data_streams: z.array(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema) }),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      failure_store: IndicesTypesDataStreamFailureStoreSchema.meta({
        description:
          'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
      }).exactOptional(),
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
    z.object({
      name: TypesDataStreamNamesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      verbose: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesTypesDataStreamSchema) }))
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
    z.object({
      name: TypesIndicesSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesGetDataStreamMappingsDataStreamMappingsSchema) }))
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
    z.object({
      name: TypesIndicesSchema,
      dry_run: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      all_field: TypesMappingAllFieldSchema.exactOptional(),
      date_detection: z.boolean().exactOptional(),
      dynamic: TypesMappingDynamicMappingSchema.exactOptional(),
      dynamic_date_formats: z.array(z.string()).exactOptional(),
      dynamic_templates: z
        .array(z.record(z.string(), TypesMappingDynamicTemplateSchema))
        .exactOptional(),
      _field_names: TypesMappingFieldNamesFieldSchema.exactOptional(),
      index_field: TypesMappingIndexFieldSchema.exactOptional(),
      _meta: TypesMetadataSchema.exactOptional(),
      numeric_detection: z.boolean().exactOptional(),
      properties: z.record(z.string(), TypesMappingPropertySchema).exactOptional(),
      _routing: TypesMappingRoutingFieldSchema.exactOptional(),
      _size: TypesMappingSizeFieldSchema.exactOptional(),
      _source: TypesMappingSourceFieldSchema.exactOptional(),
      runtime: z.record(z.string(), TypesMappingRuntimeFieldSchema).exactOptional(),
      enabled: z.boolean().exactOptional(),
      subobjects: TypesMappingSubobjectsSchema.exactOptional(),
      _data_stream_timestamp: TypesMappingDataStreamTimestampSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      data_streams: z.array(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema),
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
    z.object({
      name: TypesIndicesSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesGetDataStreamSettingsDataStreamSettingsSchema) }))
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
    z.object({
      name: TypesIndicesSchema,
      dry_run: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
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
  .output(
    z.object({
      data_streams: z.array(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema),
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
    z.object({
      name: TypesIndexNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      actions: z
        .array(IndicesModifyDataStreamActionSchema)
        .meta({ description: 'Actions to perform.' }),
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
    z.object({
      name: TypesIndexNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
