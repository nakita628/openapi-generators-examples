import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatCircuitBreakerCircuitBreakerRecordSchema,
  CatComponentTemplatesComponentTemplateSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
  CatMlDatafeedsDatafeedsRecordSchema,
  CatMlJobsJobsRecordSchema,
  CatMlTrainedModelsTrainedModelsRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CatTransformsTransformsRecordSchema,
  CatTypesCatAliasesColumnsSchema,
  CatTypesCatAllocationColumnsSchema,
  CatTypesCatAnomalyDetectorColumnsSchema,
  CatTypesCatCircuitBreakerColumnsSchema,
  CatTypesCatComponentColumnsSchema,
  CatTypesCatCountColumnsSchema,
  CatTypesCatDatafeedColumnsSchema,
  CatTypesCatDfaColumnsSchema,
  CatTypesCatFieldDataColumnsSchema,
  CatTypesCatHealthColumnsSchema,
  CatTypesCatIndicesColumnsSchema,
  CatTypesCatMasterColumnsSchema,
  CatTypesCatNodeColumnsSchema,
  CatTypesCatNodeattrsColumnsSchema,
  CatTypesCatPendingTasksColumnsSchema,
  CatTypesCatPluginsColumnsSchema,
  CatTypesCatRecoveryColumnsSchema,
  CatTypesCatSegmentsColumnsSchema,
  CatTypesCatShardColumnsSchema,
  CatTypesCatSnapshotsColumnsSchema,
  CatTypesCatTasksColumnsSchema,
  CatTypesCatTemplatesColumnsSchema,
  CatTypesCatThreadPoolColumnsSchema,
  CatTypesCatTrainedModelsColumnsSchema,
  CatTypesCatTransformColumnsSchema,
  TypesBytesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesHealthStatusSchema,
  TypesIdSchema,
  TypesIndicesSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeIdsSchema,
  TypesTimeUnitSchema,
} from '../components'

export const getCatAliases = os
  .route({
    method: 'GET',
    path: '/_cat/aliases',
    tags: ['cat'],
    summary: 'Get a compact list of aliases',
    description:
      "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    z.object({
      h: CatTypesCatAliasesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatAliasesAliasesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAliasesName = os
  .route({
    method: 'GET',
    path: '/_cat/aliases/{name}',
    tags: ['cat'],
    summary: 'Get a compact list of aliases',
    description:
      "Get the cluster's index aliases, including filter and routing information.\nThis API does not return data stream aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or the Kibana console. They are not intended for use by applications. For application consumption, use the aliases API.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    z.object({
      name: TypesNamesSchema,
      h: CatTypesCatAliasesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatAliasesAliasesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAllocation = os
  .route({
    method: 'GET',
    path: '/_cat/allocation',
    tags: ['cat'],
    summary: 'Get shard allocation information',
    description:
      'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatAllocationColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatAllocationAllocationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatAllocationNodeId = os
  .route({
    method: 'GET',
    path: '/_cat/allocation/{node_id}',
    tags: ['cat'],
    summary: 'Get shard allocation information',
    description:
      'Get a snapshot of the number of shards allocated to each data node and their disk space.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      node_id: TypesNodeIdsSchema,
      h: CatTypesCatAllocationColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatAllocationAllocationRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCircuitBreaker = os
  .route({
    method: 'GET',
    path: '/_cat/circuit_breaker',
    tags: ['cat'],
    summary: 'Get circuit breakers statistics',
    description:
      'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatCircuitBreakerColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCircuitBreakerCircuitBreakerRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCircuitBreakerCircuitBreakerPatterns = os
  .route({
    method: 'GET',
    path: '/_cat/circuit_breaker/{circuit_breaker_patterns}',
    tags: ['cat'],
    summary: 'Get circuit breakers statistics',
    description:
      'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      circuit_breaker_patterns: z.union([
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ]),
      h: CatTypesCatCircuitBreakerColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCircuitBreakerCircuitBreakerRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatComponentTemplates = os
  .route({
    method: 'GET',
    path: '/_cat/component_templates',
    tags: ['cat'],
    summary: 'Get a compact list of component templates',
    description:
      'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatComponentColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatComponentTemplatesComponentTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatComponentTemplatesName = os
  .route({
    method: 'GET',
    path: '/_cat/component_templates/{name}',
    tags: ['cat'],
    summary: 'Get a compact list of component templates',
    description:
      'Get information about component templates in a cluster.\nComponent templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the get component template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      name: z.string(),
      h: CatTypesCatComponentColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatComponentTemplatesComponentTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCount = os
  .route({
    method: 'GET',
    path: '/_cat/count',
    tags: ['cat'],
    summary: 'Get a document count',
    description:
      'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      h: CatTypesCatCountColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatCount = os
  .route({
    method: 'POST',
    path: '/_cat/count',
    tags: ['cat'],
    summary: 'Get a document count',
    description:
      'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      h: CatTypesCatCountColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatCountIndex = os
  .route({
    method: 'GET',
    path: '/_cat/count/{index}',
    tags: ['cat'],
    summary: 'Get a document count',
    description:
      'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      h: CatTypesCatCountColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatCountIndex = os
  .route({
    method: 'POST',
    path: '/_cat/count/{index}',
    tags: ['cat'],
    summary: 'Get a document count',
    description:
      'Get quick access to a document count for a data stream, an index, or an entire cluster.\nThe document count only includes live documents, not deleted documents which have not yet been removed by the merge process.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the count API.\n\nNOTE: Starting in Elasticsearch 9.3.0, this endpoint also supports the `POST` method. This is primarily intended for project routing in serverless environments.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      h: CatTypesCatCountColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatCountCountRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatFielddata = os
  .route({
    method: 'GET',
    path: '/_cat/fielddata',
    tags: ['cat'],
    summary: 'Get field data cache information',
    description:
      'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      fields: TypesFieldsSchema.exactOptional(),
      h: CatTypesCatFieldDataColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatFielddataFielddataRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatFielddataFields = os
  .route({
    method: 'GET',
    path: '/_cat/fielddata/{fields}',
    tags: ['cat'],
    summary: 'Get field data cache information',
    description:
      'Get the amount of heap memory currently used by the field data cache on every data node in the cluster.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the nodes stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      fields: TypesFieldsSchema,
      h: CatTypesCatFieldDataColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatFielddataFielddataRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatHealth = os
  .route({
    method: 'GET',
    path: '/_cat/health',
    tags: ['cat'],
    summary: 'Get a compact cluster health summary',
    description:
      'IMPORTANT: CAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use the cluster health API.\nThis API is often used to check malfunctioning clusters.\nTo help you track cluster health alongside log files and alerting systems, the API returns timestamps in two formats:\n`HH:MM:SS`, which is human-readable but includes no date information;\n`Unix epoch time`, which is machine-sortable and includes date information.\nThe latter format is useful for cluster recoveries that take multiple days.\nYou can use the cat health API to verify cluster health across multiple nodes.\nYou also can use the API to track the recovery of a large cluster over a longer period of time.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      ts: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatHealthColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatHealthHealthRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCat = os
  .route({
    method: 'GET',
    path: '/_cat',
    tags: ['cat'],
    summary: 'Get CAT help',
    description: 'Get help for the CAT APIs.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatIndices = os
  .route({
    method: 'GET',
    path: '/_cat/indices',
    tags: ['cat'],
    summary: 'Get a compact list of indices',
    description:
      'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
      health: TypesHealthStatusSchema.exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      pri: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      h: CatTypesCatIndicesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatIndicesIndicesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatIndicesIndex = os
  .route({
    method: 'GET',
    path: '/_cat/indices/{index}',
    tags: ['cat'],
    summary: 'Get a compact list of indices',
    description:
      'Get high-level information about indices in a cluster, including backing indices for data streams.\n\nUse this request to get the following information for each index in a cluster:\n- shard count\n- document count\n- deleted document count\n- primary store size\n- total store size of all shards, including shard replicas\n\nThese metrics are retrieved directly from Lucene, which Elasticsearch uses internally to power indexing and search. As a result, all document counts include hidden nested documents.\nTo get an accurate count of Elasticsearch documents, use the cat count or count APIs.\n\nNOTE: Storage metrics reported by this API reflect the post-compression size of the indices on disk. Because these values are calculated after Elasticsearch compresses the data and processes deletions, they are typically significantly smaller than the raw, uncompressed data volume ingested.\n\nIMPORTANT: For Elastic Cloud Serverless, ingest billing is based on the raw, uncompressed data volume, not the post-compression metrics reported here. To learn more, refer to [Elasticsearch billing dimensions](https://www.elastic.co/docs/deploy-manage/cloud-organization/billing/elasticsearch-billing-dimensions).\n\nCAT APIs are only intended for human consumption using the command line or Kibana console.\nThey are not intended for use by applications. For application consumption, use an index endpoint.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('open,closed').exactOptional(),
      health: TypesHealthStatusSchema.exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      pri: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      h: CatTypesCatIndicesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatIndicesIndicesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMaster = os
  .route({
    method: 'GET',
    path: '/_cat/master',
    tags: ['cat'],
    summary: 'Get master node information',
    description:
      'Get information about the master node, including the ID, bound IP address, and name.\n\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatMasterColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMasterMasterRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlDataFrameAnalytics = os
  .route({
    method: 'GET',
    path: '/_cat/ml/data_frame/analytics',
    tags: ['cat'],
    summary: 'Get data frame analytics jobs',
    description:
      'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      allow_no_match: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatDfaColumnsSchema.default('create_time,id,state,type').exactOptional(),
      s: CatTypesCatDfaColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlDataFrameAnalyticsId = os
  .route({
    method: 'GET',
    path: '/_cat/ml/data_frame/analytics/{id}',
    tags: ['cat'],
    summary: 'Get data frame analytics jobs',
    description:
      'Get configuration and usage information about data frame analytics jobs.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get data frame analytics jobs statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      allow_no_match: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatDfaColumnsSchema.default('create_time,id,state,type').exactOptional(),
      s: CatTypesCatDfaColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlDatafeeds = os
  .route({
    method: 'GET',
    path: '/_cat/ml/datafeeds',
    tags: ['cat'],
    summary: 'Get datafeeds',
    description:
      'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatDatafeedColumnsSchema.default(
        'id,state,buckets.count,search.count',
      ).exactOptional(),
      s: CatTypesCatDatafeedColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlDatafeedsDatafeedsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlDatafeedsDatafeedId = os
  .route({
    method: 'GET',
    path: '/_cat/ml/datafeeds/{datafeed_id}',
    tags: ['cat'],
    summary: 'Get datafeeds',
    description:
      'Get configuration and usage information about datafeeds.\nThis API returns a maximum of 10,000 datafeeds.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`, `monitor`, `manage_ml`, or `manage`\ncluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get datafeed statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      datafeed_id: TypesIdSchema,
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatDatafeedColumnsSchema.default(
        'id,state,buckets.count,search.count',
      ).exactOptional(),
      s: CatTypesCatDatafeedColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlDatafeedsDatafeedsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlAnomalyDetectors = os
  .route({
    method: 'GET',
    path: '/_cat/ml/anomaly_detectors',
    tags: ['cat'],
    summary: 'Get anomaly detection jobs',
    description:
      'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatAnomalyDetectorColumnsSchema.default(
        'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
      ).exactOptional(),
      s: CatTypesCatAnomalyDetectorColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlJobsJobsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlAnomalyDetectorsJobId = os
  .route({
    method: 'GET',
    path: '/_cat/ml/anomaly_detectors/{job_id}',
    tags: ['cat'],
    summary: 'Get anomaly detection jobs',
    description:
      'Get configuration and usage information for anomaly detection jobs.\nThis API returns a maximum of 10,000 jobs.\nIf the Elasticsearch security features are enabled, you must have `monitor_ml`,\n`monitor`, `manage_ml`, or `manage` cluster privileges to use this API.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get anomaly detection job statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      job_id: TypesIdSchema,
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatAnomalyDetectorColumnsSchema.default(
        'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
      ).exactOptional(),
      s: CatTypesCatAnomalyDetectorColumnsSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlJobsJobsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlTrainedModels = os
  .route({
    method: 'GET',
    path: '/_cat/ml/trained_models',
    tags: ['cat'],
    summary: 'Get trained models',
    description:
      'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
      s: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlTrainedModelsTrainedModelsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatMlTrainedModelsModelId = os
  .route({
    method: 'GET',
    path: '/_cat/ml/trained_models/{model_id}',
    tags: ['cat'],
    summary: 'Get trained models',
    description:
      'Get configuration and usage information about inference trained models.\n\nIMPORTANT: CAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get trained models statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    z.object({
      model_id: TypesIdSchema,
      allow_no_match: z.stringbool().default(true).exactOptional(),
      h: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
      s: CatTypesCatTrainedModelsColumnsSchema.exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatMlTrainedModelsTrainedModelsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatNodeattrs = os
  .route({
    method: 'GET',
    path: '/_cat/nodeattrs',
    tags: ['cat'],
    summary: 'Get node attribute information',
    description:
      'Get information about custom node attributes.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatNodeattrsColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatNodeattrsNodeAttributesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatNodes = os
  .route({
    method: 'GET',
    path: '/_cat/nodes',
    tags: ['cat'],
    summary: 'Get a compact list of nodes',
    description:
      'Get information about the nodes in a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      full_id: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatNodeColumnsSchema.default(
        'ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name',
      ).exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatNodesNodesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPendingTasks = os
  .route({
    method: 'GET',
    path: '/_cat/pending_tasks',
    tags: ['cat'],
    summary: 'Get pending task information',
    description:
      'Get information about cluster-level changes that have not yet taken effect.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the pending cluster tasks API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatPendingTasksColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatPendingTasksPendingTasksRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatPlugins = os
  .route({
    method: 'GET',
    path: '/_cat/plugins',
    tags: ['cat'],
    summary: 'Get plugin information',
    description:
      'Get a list of plugins running on each node of a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatPluginsColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      include_bootstrap: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatPluginsPluginsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRecovery = os
  .route({
    method: 'GET',
    path: '/_cat/recovery',
    tags: ['cat'],
    summary: 'Get shard recovery information',
    description:
      'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      index: TypesIndicesSchema.exactOptional(),
      h: CatTypesCatRecoveryColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatRecoveryRecoveryRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRecoveryIndex = os
  .route({
    method: 'GET',
    path: '/_cat/recovery/{index}',
    tags: ['cat'],
    summary: 'Get shard recovery information',
    description:
      'Get information about ongoing and completed shard recoveries.\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or syncing a replica shard from a primary shard. When a shard recovery completes, the recovered shard is available for search and indexing.\nFor data streams, the API returns information about the stream’s backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatRecoveryColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatRecoveryRecoveryRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatRepositories = os
  .route({
    method: 'GET',
    path: '/_cat/repositories',
    tags: ['cat'],
    summary: 'Get a compact list of snapshot repositories',
    description:
      'Get a list of snapshot repositories for a cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot repository API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
  })
  .input(
    z.object({
      h: TypesNamesSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatRepositoriesRepositoriesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegments = os
  .route({
    method: 'GET',
    path: '/_cat/segments',
    tags: ['cat'],
    summary: 'Get segment information',
    description:
      'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatSegmentsColumnsSchema.default(
        'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
      ).exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      allow_closed: z.stringbool().default(false).exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSegmentsIndex = os
  .route({
    method: 'GET',
    path: '/_cat/segments/{index}',
    tags: ['cat'],
    summary: 'Get segment information',
    description:
      'Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the index segments API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      h: CatTypesCatSegmentsColumnsSchema.default(
        'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
      ).exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      ignore_throttled: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      allow_closed: z.stringbool().default(false).exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatSegmentsSegmentsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatShards = os
  .route({
    method: 'GET',
    path: '/_cat/shards',
    tags: ['cat'],
    summary: 'Get shard information',
    description:
      'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatShardColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatShardsShardsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatShardsIndex = os
  .route({
    method: 'GET',
    path: '/_cat/shards/{index}',
    tags: ['cat'],
    summary: 'Get shard information',
    description:
      'Get information about the shards in a cluster.\nFor data streams, the API returns information about the backing indices.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications.\n\n## Required authorization\n\n* Index privileges: `monitor`\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      h: CatTypesCatShardColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatShardsShardsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSnapshots = os
  .route({
    method: 'GET',
    path: '/_cat/snapshots',
    tags: ['cat'],
    summary: 'Get a compact list of snapshots',
    description:
      'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
  })
  .input(
    z.object({
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatSnapshotsColumnsSchema.default(
        'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
      ).exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatSnapshotsSnapshotsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatSnapshotsRepository = os
  .route({
    method: 'GET',
    path: '/_cat/snapshots/{repository}',
    tags: ['cat'],
    summary: 'Get a compact list of snapshots',
    description:
      'Get information about the snapshots stored in one or more repositories.\nA snapshot is a backup of an index or running Elasticsearch cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get snapshot API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
  })
  .input(
    z.object({
      repository: TypesNamesSchema,
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      h: CatTypesCatSnapshotsColumnsSchema.default(
        'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
      ).exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatSnapshotsSnapshotsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTasks = os
  .route({
    method: 'GET',
    path: '/_cat/tasks',
    tags: ['cat'],
    summary: 'Get a compact list of running tasks',
    description:
      'Get information about tasks currently running in the cluster.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the task management API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      nodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      parent_task_id: z.string().exactOptional(),
      h: CatTypesCatTasksColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_completion: z.stringbool().default(false).exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatTasksTasksRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTemplates = os
  .route({
    method: 'GET',
    path: '/_cat/templates',
    tags: ['cat'],
    summary: 'Get index template information',
    description:
      'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatTemplatesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatTemplatesTemplatesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTemplatesName = os
  .route({
    method: 'GET',
    path: '/_cat/templates/{name}',
    tags: ['cat'],
    summary: 'Get index template information',
    description:
      'Get information about the index templates in a cluster.\nYou can use index templates to apply index settings and field mappings to new indices at creation.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the get index template API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      h: CatTypesCatTemplatesColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatTemplatesTemplatesRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatThreadPool = os
  .route({
    method: 'GET',
    path: '/_cat/thread_pool',
    tags: ['cat'],
    summary: 'Get thread pool statistics',
    description:
      'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      h: CatTypesCatThreadPoolColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatThreadPoolThreadPoolRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatThreadPoolThreadPoolPatterns = os
  .route({
    method: 'GET',
    path: '/_cat/thread_pool/{thread_pool_patterns}',
    tags: ['cat'],
    summary: 'Get thread pool statistics',
    description:
      'Get thread pool statistics for each node in a cluster.\nReturned information includes all built-in thread pools and custom thread pools.\nIMPORTANT: cat APIs are only intended for human consumption using the command line or Kibana console. They are not intended for use by applications. For application consumption, use the nodes info API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      thread_pool_patterns: TypesNamesSchema,
      h: CatTypesCatThreadPoolColumnsSchema.exactOptional(),
      s: TypesNamesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatThreadPoolThreadPoolRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTransforms = os
  .route({
    method: 'GET',
    path: '/_cat/transforms',
    tags: ['cat'],
    summary: 'Get transform information',
    description:
      'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
  })
  .input(
    z.object({
      allow_no_match: z.stringbool().default(true).exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      h: CatTypesCatTransformColumnsSchema.default(
        'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
      ).exactOptional(),
      s: CatTypesCatTransformColumnsSchema.exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatTransformsTransformsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatTransformsTransformId = os
  .route({
    method: 'GET',
    path: '/_cat/transforms/{transform_id}',
    tags: ['cat'],
    summary: 'Get transform information',
    description:
      'Get configuration and usage information about transforms.\n\nCAT APIs are only intended for human consumption using the Kibana\nconsole or command line. They are not intended for use by applications. For\napplication consumption, use the get transform statistics API.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
  })
  .input(
    z.object({
      transform_id: TypesIdSchema,
      allow_no_match: z.stringbool().default(true).exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      h: CatTypesCatTransformColumnsSchema.default(
        'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
      ).exactOptional(),
      s: CatTypesCatTransformColumnsSchema.exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      format: z.string().default('text').exactOptional(),
      help: z.stringbool().default(false).exactOptional(),
      v: z.stringbool().default(false).exactOptional(),
      bytes: TypesBytesSchema.exactOptional(),
      time: TypesTimeUnitSchema.exactOptional(),
    }),
  )
  .output(z.array(CatTransformsTransformsRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
