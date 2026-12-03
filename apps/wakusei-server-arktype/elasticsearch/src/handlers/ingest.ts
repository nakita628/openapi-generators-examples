import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: TypesIdsSchema }))
  .output(
    type({ databases: type(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema).array() }),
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
    type({
      id: TypesIdSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      name: TypesNameSchema.describe(
        'The provider-assigned name of the IP geolocation database to download.',
      ),
      maxmind: IngestTypesMaxmindSchema.describe(
        'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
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
    type({
      id: TypesIdsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
  .input(type({ id: TypesIdsSchema }))
  .output(
    type({
      databases: type(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema).array(),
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
    type({
      id: TypesIdSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      id: TypesIdsSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      id: TypesIdSchema,
      'master_timeout?': TypesDurationSchema,
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ '[string]': IngestTypesPipelineSchema }))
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
    type({
      id: TypesIdSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      'if_version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      '_meta?': TypesMetadataSchema.describe(
        'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
      ),
      'description?': type('string').describe('Description of the ingest pipeline.'),
      'on_failure?': type(IngestTypesProcessorContainerSchema)
        .array()
        .describe(
          "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
        ),
      'processors?': type(IngestTypesProcessorContainerSchema)
        .array()
        .describe(
          'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
        ),
      'version?': TypesVersionNumberSchema.describe(
        'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
      ),
      'deprecated?': type('boolean').describe(
        'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
      ),
      'field_access_pattern?': IngestTypesFieldAccessPatternSchema.describe(
        "Controls how processors in this pipeline should read and write data on a document's source.",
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
    type({
      id: TypesIdSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      stats: IngestGeoIpStatsGeoIpDownloadStatisticsSchema.describe(
        'Download statistics for all GeoIP2 databases.',
      ),
      nodes: type({ '[string]': IngestGeoIpStatsGeoIpNodeDatabasesSchema }).describe(
        'Downloaded GeoIP2 databases for each node.',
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
    type({ databases: type(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema).array() }),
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
    type({
      databases: type(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema).array(),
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
    type({
      'master_timeout?': TypesDurationSchema,
      'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ '[string]': IngestTypesPipelineSchema }))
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
  .output(type({ patterns: type({ '[string]': 'string' }) }))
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
    type({
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'pipeline?': IngestTypesPipelineSchema.describe(
        "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
      ),
    }),
  )
  .output(type({ docs: type(IngestTypesSimulateDocumentResultSchema).array() }))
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
    type({
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'pipeline?': IngestTypesPipelineSchema.describe(
        "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
      ),
    }),
  )
  .output(type({ docs: type(IngestTypesSimulateDocumentResultSchema).array() }))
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
    type({
      id: TypesIdSchema,
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'pipeline?': IngestTypesPipelineSchema.describe(
        "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
      ),
    }),
  )
  .output(type({ docs: type(IngestTypesSimulateDocumentResultSchema).array() }))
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
    type({
      id: TypesIdSchema,
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'pipeline?': IngestTypesPipelineSchema.describe(
        "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
      ),
    }),
  )
  .output(type({ docs: type(IngestTypesSimulateDocumentResultSchema).array() }))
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
    type({
      'pipeline?': TypesPipelineNameSchema,
      'merge_type?': SimulateIngestMergeTypeSchema,
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'component_template_substitutions?': type({
        '[string]': ClusterTypesComponentTemplateNodeSchema,
      }).describe(
        'A map of component template names to substitute component template definition objects.',
      ),
      'index_template_substitutions?': type({
        '[string]': IndicesTypesIndexTemplateSchema,
      }).describe('A map of index template names to substitute index template definition objects.'),
      'mapping_addition?': TypesMappingTypeMappingSchema,
      'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
        'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      ),
    }),
  )
  .output(type({ docs: type(SimulateIngestSimulateIngestDocumentResultSchema).array() }))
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
    type({
      'pipeline?': TypesPipelineNameSchema,
      'merge_type?': SimulateIngestMergeTypeSchema,
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'component_template_substitutions?': type({
        '[string]': ClusterTypesComponentTemplateNodeSchema,
      }).describe(
        'A map of component template names to substitute component template definition objects.',
      ),
      'index_template_substitutions?': type({
        '[string]': IndicesTypesIndexTemplateSchema,
      }).describe('A map of index template names to substitute index template definition objects.'),
      'mapping_addition?': TypesMappingTypeMappingSchema,
      'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
        'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      ),
    }),
  )
  .output(type({ docs: type(SimulateIngestSimulateIngestDocumentResultSchema).array() }))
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
    type({
      index: TypesIndexNameSchema,
      'pipeline?': TypesPipelineNameSchema,
      'merge_type?': SimulateIngestMergeTypeSchema,
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'component_template_substitutions?': type({
        '[string]': ClusterTypesComponentTemplateNodeSchema,
      }).describe(
        'A map of component template names to substitute component template definition objects.',
      ),
      'index_template_substitutions?': type({
        '[string]': IndicesTypesIndexTemplateSchema,
      }).describe('A map of index template names to substitute index template definition objects.'),
      'mapping_addition?': TypesMappingTypeMappingSchema,
      'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
        'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      ),
    }),
  )
  .output(type({ docs: type(SimulateIngestSimulateIngestDocumentResultSchema).array() }))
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
    type({
      index: TypesIndexNameSchema,
      'pipeline?': TypesPipelineNameSchema,
      'merge_type?': SimulateIngestMergeTypeSchema,
      docs: type(IngestTypesDocumentSchema)
        .array()
        .describe('Sample documents to test in the pipeline.'),
      'component_template_substitutions?': type({
        '[string]': ClusterTypesComponentTemplateNodeSchema,
      }).describe(
        'A map of component template names to substitute component template definition objects.',
      ),
      'index_template_substitutions?': type({
        '[string]': IndicesTypesIndexTemplateSchema,
      }).describe('A map of index template names to substitute index template definition objects.'),
      'mapping_addition?': TypesMappingTypeMappingSchema,
      'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
        'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      ),
    }),
  )
  .output(type({ docs: type(SimulateIngestSimulateIngestDocumentResultSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
