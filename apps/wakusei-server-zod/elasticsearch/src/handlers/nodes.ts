import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      node_id: TypesNodeIdsSchema,
      max_archive_version: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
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
  .input(z.object({ node_id: TypesNodeIdsSchema }))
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
    z.object({
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: TypesDurationSchema.default('500ms').exactOptional(),
      snapshots: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(3)
        .exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      type: TypesThreadTypeSchema.default('cpu').exactOptional(),
      sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      node_id: TypesNodeIdsSchema,
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: TypesDurationSchema.default('500ms').exactOptional(),
      snapshots: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(3)
        .exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      type: TypesThreadTypeSchema.default('cpu').exactOptional(),
      sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      metric: NodesInfoNodesInfoMetricsSchema,
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesInfoNodesInfoMetricsSchema,
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      secure_settings_password: TypesPasswordSchema.meta({
        description: 'The password for the Elasticsearch keystore.',
      }).exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      secure_settings_password: TypesPasswordSchema.meta({
        description: 'The password for the Elasticsearch keystore.',
      }).exactOptional(),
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
    z.object({
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
    z.object({
      metric: NodesStatsNodeStatsMetricsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesStatsNodeStatsMetricsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
    z.object({
      metric: NodesStatsNodeStatsMetricsSchema,
      index_metric: TypesCommonStatsFlagsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesStatsNodeStatsMetricsSchema,
      index_metric: TypesCommonStatsFlagsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      groups: z.stringbool().exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ timeout: TypesDurationSchema.default('30s').exactOptional() }))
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
    z.object({
      node_id: TypesNodeIdsSchema,
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      metric: NodesUsageNodesUsageMetricsSchema,
      timeout: TypesDurationSchema.default('30s').exactOptional(),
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
    z.object({
      node_id: TypesNodeIdsSchema,
      metric: NodesUsageNodesUsageMetricsSchema,
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(NodesUsageResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
