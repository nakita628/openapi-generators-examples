import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonLevelSchema,
  CommonNameSchema,
  CommonNodeIdsSchema,
  CommonPasswordSchema,
  CommonStringOrStringArraySchema,
  NodesCommonNodesResponseBaseSchema,
  NodesCommonSampleTypeSchema,
  NodesInfoMetricSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesStatsStatsSchema,
  NodesUsageMetricSchema,
  NodesUsageNodeUsageSchema,
} from '../components'

export const getNodes = os
  .route({
    method: 'GET',
    path: '/_nodes',
    description: 'Returns information about nodes in the cluster.',
  })
  .input(
    z.object({
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
        }),
      )
      .meta({ description: 'The response containing node information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdOrMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id_or_metric}',
    description: 'Returns information about nodes in the cluster.',
  })
  .input(
    z.object({
      node_id_or_metric: z.union([
        CommonNodeIdsSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesInfoMetricSchema),
        ),
      ]),
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
        }),
      )
      .meta({ description: 'The response containing node information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/{metric}',
    description: 'Returns information about nodes in the cluster.',
  })
  .input(
    z.object({
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesInfoMetricSchema),
        ),
      ),
      node_id: CommonNodeIdsSchema,
      flat_settings: z.stringbool().default(false).exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
        }),
      )
      .meta({ description: 'The response containing node information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdHotThreads = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/hot_threads',
    description: 'Returns information about hot threads on each node in the cluster.',
  })
  .input(
    z.object({
      node_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
        }),
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: CommonDurationSchema.exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: NodesCommonSampleTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesNodeIdReloadSecureSettings = os
  .route({
    method: 'POST',
    path: '/_nodes/{node_id}/reload_secure_settings',
    description: 'Reloads secure settings.',
  })
  .input(
    z.object({
      node_id: CommonNodeIdsSchema,
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      secure_settings_password: CommonPasswordSchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
        }),
      )
      .meta({ description: 'The response containing secure settings reload results.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStats = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      node_id: CommonNodeIdsSchema,
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStatsMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats/{metric}',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      ),
      node_id: CommonNodeIdsSchema,
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdStatsMetricIndexMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/stats/{metric}/{index_metric}',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      index_metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsIndexMetricSchema),
        ),
      ),
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      ),
      node_id: CommonNodeIdsSchema,
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdUsage = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/usage',
    description: 'Returns low-level information about REST actions usage on nodes.',
  })
  .input(
    z.object({
      node_id: CommonNodeIdsSchema,
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
        }),
      )
      .meta({ description: 'The response containing node usage information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdUsageMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/usage/{metric}',
    description: 'Returns low-level information about REST actions usage on nodes.',
  })
  .input(
    z.object({
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesUsageMetricSchema),
        ),
      ),
      node_id: CommonNodeIdsSchema,
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
        }),
      )
      .meta({ description: 'The response containing node usage information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesHotThreads = os
  .route({
    method: 'GET',
    path: '/_nodes/hot_threads',
    description: 'Returns information about hot threads on each node in the cluster.',
  })
  .input(
    z.object({
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: CommonDurationSchema.exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: NodesCommonSampleTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodesReloadSecureSettings = os
  .route({
    method: 'POST',
    path: '/_nodes/reload_secure_settings',
    description: 'Reloads secure settings.',
  })
  .input(
    z.object({
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      secure_settings_password: CommonPasswordSchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
        }),
      )
      .meta({ description: 'The response containing secure settings reload results.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStats = os
  .route({
    method: 'GET',
    path: '/_nodes/stats',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStatsMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/stats/{metric}',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      ),
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesStatsMetricIndexMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/stats/{metric}/{index_metric}',
    description: 'Returns statistical information about nodes in the cluster.',
  })
  .input(
    z.object({
      index_metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsIndexMetricSchema),
        ),
      ),
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesStatsMetricSchema),
        ),
      ),
      completion_fields: CommonFieldsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          nodes: z.record(z.string(), NodesStatsStatsSchema),
        }),
      )
      .meta({ description: 'The response containing node statistics.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesUsage = os
  .route({
    method: 'GET',
    path: '/_nodes/usage',
    description: 'Returns low-level information about REST actions usage on nodes.',
  })
  .input(
    z.object({
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
        }),
      )
      .meta({ description: 'The response containing node usage information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesUsageMetric = os
  .route({
    method: 'GET',
    path: '/_nodes/usage/{metric}',
    description: 'Returns low-level information about REST actions usage on nodes.',
  })
  .input(
    z.object({
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NodesUsageMetricSchema),
        ),
      ),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema,
          nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
        }),
      )
      .meta({ description: 'The response containing node usage information.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesNodeIdHotthreads = os
  .route({
    method: 'GET',
    path: '/_nodes/{node_id}/hotthreads',
    description: 'Returns information about hot threads on each node in the cluster.',
    deprecated: true,
  })
  .input(
    z.object({
      node_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
        }),
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: CommonDurationSchema.exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: NodesCommonSampleTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodesHotthreads = os
  .route({
    method: 'GET',
    path: '/_nodes/hotthreads',
    description: 'Returns information about hot threads on each node in the cluster.',
    deprecated: true,
  })
  .input(
    z.object({
      ignore_idle_threads: z.stringbool().default(true).exactOptional(),
      interval: CommonDurationSchema.exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      threads: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: NodesCommonSampleTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
