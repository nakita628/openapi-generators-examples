import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  NodesClearRepositoriesMeteringArchiveResponseBaseSchema,
  NodesGetRepositoriesMeteringInfoResponseBaseSchema,
  NodesInfoNodesInfoMetricsSchema,
  NodesInfoResponseBaseSchema,
  NodesReloadSecureSettingsResponseBaseSchema,
  NodesStatsNodeStatsMetricsSchema,
  NodesStatsResponseBaseSchema,
  NodesUsageNodesUsageMetricsSchema,
  NodesUsageResponseBaseSchema,
  TypesCommonStatsFlagsSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesNodeIdsSchema,
  TypesNodeStatsLevelSchema,
  TypesPasswordSchema,
  TypesThreadSortOrderSchema,
  TypesThreadTypeSchema,
} from '../components'

export const deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersion = os
  .route({
    method: 'DELETE',
    path: '/_nodes/{node_id}/_repositories_metering/{max_archive_version}',
    tags: ['cluster'],
    summary: 'Clear the archived repositories metering',
    description:
      'Clear the archived repositories metering information in the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      max_archive_version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(NodesClearRepositoriesMeteringArchiveResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdRepositoriesMetering = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/_repositories_metering',
    tags: ['cluster'],
    summary: 'Get cluster repositories metering',
    description:
      'Get repositories metering information for a cluster.\nThis API exposes monotonically non-decreasing counters and it is expected that clients would durably store the information needed to compute aggregations over a period of time.\nAdditionally, the information exposed by this API is volatile, meaning that it will not be present after node restarts.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(v.object({ node_id: TypesNodeIdsSchema }))
  .output(NodesGetRepositoriesMeteringInfoResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesHotThreads = os
  .route({
    method: 'GET',
    path: '/_nodes/hot_threads',
    tags: ['cluster'],
    summary: 'Get the hot threads for nodes',
    description:
      'Get a breakdown of the hot threads on each selected node in the cluster.\nThe output is plain text with a breakdown of the top hot threads for each node.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      ignore_idle_threads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      interval: v.optional(v.optional(TypesDurationSchema, '500ms')),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      threads: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      type: v.optional(v.optional(TypesThreadTypeSchema, 'cpu')),
      sort: v.optional(v.optional(TypesThreadSortOrderSchema, 'total')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdHotThreads = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/hot_threads',
    tags: ['cluster'],
    summary: 'Get the hot threads for nodes',
    description:
      'Get a breakdown of the hot threads on each selected node in the cluster.\nThe output is plain text with a breakdown of the top hot threads for each node.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      ignore_idle_threads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      interval: v.optional(v.optional(TypesDurationSchema, '500ms')),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      threads: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      type: v.optional(v.optional(TypesThreadTypeSchema, 'cpu')),
      sort: v.optional(v.optional(TypesThreadSortOrderSchema, 'total')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodes = os
  .route({
    method: 'GET',
    path: '/_nodes',
    tags: ['cluster'],
    summary: 'Get node information',
    description:
      'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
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
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesInfoResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}',
    tags: ['cluster'],
    summary: 'Get node information',
    description:
      'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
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
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesInfoResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{metric}',
    tags: ['cluster'],
    summary: 'Get node information',
    description:
      'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      metric: NodesInfoNodesInfoMetricsSchema,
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
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesInfoResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/{metric}',
    tags: ['cluster'],
    summary: 'Get node information',
    description:
      'By default, the API returns all attributes and core settings for cluster nodes.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesInfoNodesInfoMetricsSchema,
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
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesInfoResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesReloadSecureSettings = os
  .route({
    method: 'POST',
    path: '/_nodes/reload_secure_settings',
    tags: ['cluster'],
    summary: 'Reload the keystore on nodes in the cluster',
    description:
      'Secure settings are stored in an on-disk keystore. Certain of these settings are reloadable.\nThat is, you can change them on disk and reload them without restarting any nodes in the cluster.\nWhen you have updated reloadable secure settings in your keystore, you can use this API to reload those settings on each node.\n\nWhen the Elasticsearch keystore is password protected and not simply obfuscated, you must provide the password for the keystore when you reload the secure settings.\nReloading the settings for the whole cluster assumes that the keystores for all nodes are protected with the same password; this method is allowed only when inter-node communications are encrypted.\nAlternatively, you can reload the secure settings on each node by locally accessing the API and passing the node-specific Elasticsearch keystore password.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      secure_settings_password: v.optional(
        v.pipe(TypesPasswordSchema, v.description('The password for the Elasticsearch keystore.')),
      ),
    }),
  )
  .output(NodesReloadSecureSettingsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdReloadSecureSettings = os
  .route({
    method: 'POST',
    path: '/_nodes/{node_id}/reload_secure_settings',
    tags: ['cluster'],
    summary: 'Reload the keystore on nodes in the cluster',
    description:
      'Secure settings are stored in an on-disk keystore. Certain of these settings are reloadable.\nThat is, you can change them on disk and reload them without restarting any nodes in the cluster.\nWhen you have updated reloadable secure settings in your keystore, you can use this API to reload those settings on each node.\n\nWhen the Elasticsearch keystore is password protected and not simply obfuscated, you must provide the password for the keystore when you reload the secure settings.\nReloading the settings for the whole cluster assumes that the keystores for all nodes are protected with the same password; this method is allowed only when inter-node communications are encrypted.\nAlternatively, you can reload the secure settings on each node by locally accessing the API and passing the node-specific Elasticsearch keystore password.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      secure_settings_password: v.optional(
        v.pipe(TypesPasswordSchema, v.description('The password for the Elasticsearch keystore.')),
      ),
    }),
  )
  .output(NodesReloadSecureSettingsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStats = os
  .route({
    method: 'GET',
    path: '/_nodes/stats',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStats = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStatsMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/stats/{metric}',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      metric: NodesStatsNodeStatsMetricsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStatsMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats/{metric}',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesStatsNodeStatsMetricsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStatsMetricIndexMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/stats/{metric}/{index_metric}',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      metric: NodesStatsNodeStatsMetricsSchema,
      index_metric: TypesCommonStatsFlagsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStatsMetricIndexMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats/{metric}/{index_metric}',
    tags: ['cluster'],
    summary: 'Get node statistics',
    description:
      'Get statistics for nodes in a cluster.\nBy default, all stats are returned. You can limit the returned information by using metrics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesStatsNodeStatsMetricsSchema,
      index_metric: TypesCommonStatsFlagsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesNodeStatsLevelSchema, 'node')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_unloaded_segments: v.optional(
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
  .output(NodesStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesUsage = os
  .route({
    method: 'GET',
    path: '/_nodes/usage',
    tags: ['cluster'],
    summary: 'Get feature usage information',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(v.object({ timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
  .output(NodesUsageResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdUsage = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/usage',
    tags: ['cluster'],
    summary: 'Get feature usage information',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesUsageResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesUsageMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/usage/{metric}',
    tags: ['cluster'],
    summary: 'Get feature usage information',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      metric: NodesUsageNodesUsageMetricsSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesUsageResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdUsageMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/usage/{metric}',
    tags: ['cluster'],
    summary: 'Get feature usage information',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    v.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesUsageNodesUsageMetricsSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(NodesUsageResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
