import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClusterTypesComponentTemplateNodeSchema,
  IndicesTypesIndexTemplateSchema,
  IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
  IngestGeoIpStatsGeoIpNodeDatabasesSchema,
  IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema,
  IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema,
  IngestTypesDocumentSchema,
  IngestTypesFieldAccessPatternSchema,
  IngestTypesMaxmindSchema,
  IngestTypesPipelineSchema,
  IngestTypesProcessorContainerSchema,
  IngestTypesSimulateDocumentResultSchema,
  SimulateIngestMergeTypeSchema,
  SimulateIngestSimulateIngestDocumentResultSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesVersionNumberSchema,
} from '../components'

export const getIngestGeoipDatabaseId = os
  .route({
    method: 'GET',
    path: '/_ingest/geoip/database/{id}',
    tags: ['ingest'],
    summary: 'Get GeoIP database configurations',
    description:
      'Get information about one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(v.object({ id: TypesIdsSchema }))
  .output(
    v.object({ databases: v.array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIngestGeoipDatabaseId = os
  .route({
    method: 'PUT',
    path: '/_ingest/geoip/database/{id}',
    tags: ['ingest'],
    summary: 'Create or update a GeoIP database configuration',
    description:
      'Refer to the create or update IP geolocation database configuration API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      name: v.pipe(
        TypesNameSchema,
        v.description('The provider-assigned name of the IP geolocation database to download.'),
      ),
      maxmind: v.pipe(
        IngestTypesMaxmindSchema,
        v.description(
          'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIngestGeoipDatabaseId = os
  .route({
    method: 'DELETE',
    path: '/_ingest/geoip/database/{id}',
    tags: ['ingest'],
    summary: 'Delete GeoIP database configurations',
    description:
      'Delete one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      id: TypesIdsSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestIpLocationDatabaseId = os
  .route({
    method: 'GET',
    path: '/_ingest/ip_location/database/{id}',
    tags: ['ingest'],
    summary: 'Get IP geolocation database configurations',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(v.object({ id: TypesIdsSchema }))
  .output(
    v.object({
      databases: v.array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIngestIpLocationDatabaseId = os
  .route({
    method: 'PUT',
    path: '/_ingest/ip_location/database/{id}',
    tags: ['ingest'],
    summary: 'Create or update an IP geolocation database configuration',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIngestIpLocationDatabaseId = os
  .route({
    method: 'DELETE',
    path: '/_ingest/ip_location/database/{id}',
    tags: ['ingest'],
    summary: 'Delete IP geolocation database configurations',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      id: TypesIdsSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineId = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/{id}',
    tags: ['ingest'],
    summary: 'Get pipelines',
    description:
      'Get information about one or more ingest pipelines.\nThis API returns a local reference of the pipeline.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`,`manage_ingest_pipelines`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      summary: v.optional(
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
  .output(v.record(v.string(), IngestTypesPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIngestPipelineId = os
  .route({
    method: 'PUT',
    path: '/_ingest/pipeline/{id}',
    tags: ['ingest'],
    summary: 'Create or update a pipeline',
    description:
      'Changes made using this API take effect immediately.\n\n## Required authorization\n\n* Cluster privileges: `manage_pipeline`,`manage_ingest_pipelines`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      if_version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the ingest pipeline.')),
      ),
      on_failure: v.optional(
        v.pipe(
          v.array(IngestTypesProcessorContainerSchema),
          v.description(
            "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
          ),
        ),
      ),
      processors: v.optional(
        v.pipe(
          v.array(IngestTypesProcessorContainerSchema),
          v.description(
            'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
      field_access_pattern: v.optional(
        v.pipe(
          v.optional(IngestTypesFieldAccessPatternSchema, 'classic'),
          v.description(
            "Controls how processors in this pipeline should read and write data on a document's source.",
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIngestPipelineId = os
  .route({
    method: 'DELETE',
    path: '/_ingest/pipeline/{id}',
    tags: ['ingest'],
    summary: 'Delete pipelines',
    description:
      'Delete one or more ingest pipelines.\n\n## Required authorization\n\n* Cluster privileges: `manage_pipeline`,`manage_ingest_pipelines`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestGeoipStats = os
  .route({
    method: 'GET',
    path: '/_ingest/geoip/stats',
    tags: ['ingest'],
    summary: 'Get GeoIP statistics',
    description:
      'Get download statistics for GeoIP2 databases that are used with the GeoIP processor.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(
    v.object({
      stats: v.pipe(
        IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
        v.description('Download statistics for all GeoIP2 databases.'),
      ),
      nodes: v.pipe(
        v.record(v.string(), IngestGeoIpStatsGeoIpNodeDatabasesSchema),
        v.description('Downloaded GeoIP2 databases for each node.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestGeoipDatabase = os
  .route({
    method: 'GET',
    path: '/_ingest/geoip/database',
    tags: ['ingest'],
    summary: 'Get GeoIP database configurations',
    description:
      'Get information about one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(
    v.object({ databases: v.array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestIpLocationDatabase = os
  .route({
    method: 'GET',
    path: '/_ingest/ip_location/database',
    tags: ['ingest'],
    summary: 'Get IP geolocation database configurations',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(
    v.object({
      databases: v.array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipeline = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline',
    tags: ['ingest'],
    summary: 'Get pipelines',
    description:
      'Get information about one or more ingest pipelines.\nThis API returns a local reference of the pipeline.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`,`manage_ingest_pipelines`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      summary: v.optional(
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
  .output(v.record(v.string(), IngestTypesPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestProcessorGrok = os
  .route({
    method: 'GET',
    path: '/_ingest/processor/grok',
    tags: ['ingest'],
    summary: 'Run a grok processor',
    description:
      'Extract structured fields out of a single text field within a document.\nYou must choose which field to extract matched fields from, as well as the grok pattern you expect will match.\nA grok pattern is like a regular expression that supports aliased expressions that can be reused.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(v.object({ patterns: v.record(v.string(), v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/_simulate',
    tags: ['ingest'],
    summary: 'Simulate a pipeline',
    description:
      'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
  })
  .input(
    v.object({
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
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      pipeline: v.optional(
        v.pipe(
          IngestTypesPipelineSchema,
          v.description(
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(IngestTypesSimulateDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestPipelineSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/pipeline/_simulate',
    tags: ['ingest'],
    summary: 'Simulate a pipeline',
    description:
      'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
  })
  .input(
    v.object({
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
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      pipeline: v.optional(
        v.pipe(
          IngestTypesPipelineSchema,
          v.description(
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(IngestTypesSimulateDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineIdSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/{id}/_simulate',
    tags: ['ingest'],
    summary: 'Simulate a pipeline',
    description:
      'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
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
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      pipeline: v.optional(
        v.pipe(
          IngestTypesPipelineSchema,
          v.description(
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(IngestTypesSimulateDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestPipelineIdSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/pipeline/{id}/_simulate',
    tags: ['ingest'],
    summary: 'Simulate a pipeline',
    description:
      'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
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
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      pipeline: v.optional(
        v.pipe(
          IngestTypesPipelineSchema,
          v.description(
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(IngestTypesSimulateDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/_simulate',
    tags: ['ingest'],
    summary: 'Simulate data ingestion',
    description:
      "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      pipeline: v.optional(TypesPipelineNameSchema),
      merge_type: v.optional(v.optional(SimulateIngestMergeTypeSchema, 'index')),
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      component_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
          v.description(
            'A map of component template names to substitute component template definition objects.',
          ),
        ),
      ),
      index_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesIndexTemplateSchema),
          v.description(
            'A map of index template names to substitute index template definition objects.',
          ),
        ),
      ),
      mapping_addition: v.optional(TypesMappingTypeMappingSchema),
      pipeline_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IngestTypesPipelineSchema),
          v.description(
            'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(SimulateIngestSimulateIngestDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/_simulate',
    tags: ['ingest'],
    summary: 'Simulate data ingestion',
    description:
      "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      pipeline: v.optional(TypesPipelineNameSchema),
      merge_type: v.optional(v.optional(SimulateIngestMergeTypeSchema, 'index')),
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      component_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
          v.description(
            'A map of component template names to substitute component template definition objects.',
          ),
        ),
      ),
      index_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesIndexTemplateSchema),
          v.description(
            'A map of index template names to substitute index template definition objects.',
          ),
        ),
      ),
      mapping_addition: v.optional(TypesMappingTypeMappingSchema),
      pipeline_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IngestTypesPipelineSchema),
          v.description(
            'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(SimulateIngestSimulateIngestDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestIndexSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/{index}/_simulate',
    tags: ['ingest'],
    summary: 'Simulate data ingestion',
    description:
      "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      pipeline: v.optional(TypesPipelineNameSchema),
      merge_type: v.optional(v.optional(SimulateIngestMergeTypeSchema, 'index')),
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      component_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
          v.description(
            'A map of component template names to substitute component template definition objects.',
          ),
        ),
      ),
      index_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesIndexTemplateSchema),
          v.description(
            'A map of index template names to substitute index template definition objects.',
          ),
        ),
      ),
      mapping_addition: v.optional(TypesMappingTypeMappingSchema),
      pipeline_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IngestTypesPipelineSchema),
          v.description(
            'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(SimulateIngestSimulateIngestDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestIndexSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/{index}/_simulate',
    tags: ['ingest'],
    summary: 'Simulate data ingestion',
    description:
      "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      pipeline: v.optional(TypesPipelineNameSchema),
      merge_type: v.optional(v.optional(SimulateIngestMergeTypeSchema, 'index')),
      docs: v.pipe(
        v.array(IngestTypesDocumentSchema),
        v.description('Sample documents to test in the pipeline.'),
      ),
      component_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
          v.description(
            'A map of component template names to substitute component template definition objects.',
          ),
        ),
      ),
      index_template_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesIndexTemplateSchema),
          v.description(
            'A map of index template names to substitute index template definition objects.',
          ),
        ),
      ),
      mapping_addition: v.optional(TypesMappingTypeMappingSchema),
      pipeline_substitutions: v.optional(
        v.pipe(
          v.record(v.string(), IngestTypesPipelineSchema),
          v.description(
            'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(SimulateIngestSimulateIngestDocumentResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
