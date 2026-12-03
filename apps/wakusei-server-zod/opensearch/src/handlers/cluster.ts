import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterCommonWaitForNodesSchema,
  ClusterDecommissionAwarenessDecommissionStatusSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthLevelSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteMetricSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStateMetricSchema,
  ClusterStatsClusterIndicesSchema,
  ClusterStatsClusterNodesSchema,
  ClusterStatsIndexMetricSchema,
  ClusterStatsMetricSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonHealthStatusSchema,
  CommonIdsSchema,
  CommonIndexNameSchema,
  CommonIndicesSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeIdsSchema,
  CommonStringOrStringArraySchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonWaitForActiveShardsSchema,
  CommonWaitForEventsSchema,
  NodesCommonNodesResponseBaseSchema,
  NodesCommonSampleTypeSchema,
} from '../components'

export const getClusterAllocationExplain = os
  .route({
    method: 'GET',
    path: '/_cluster/allocation/explain',
    description:
      "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
  })
  .input(
    z.object({
      include_disk_info: z.stringbool().default(false).exactOptional(),
      include_yes_decisions: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      current_node: z
        .string()
        .meta({
          description:
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
        })
        .exactOptional(),
      index: CommonIndexNameSchema.exactOptional(),
      primary: z
        .boolean()
        .meta({
          description:
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
        })
        .exactOptional(),
      shard: z
        .int32()
        .meta({
          description: 'Specifies the ID of the shard that you would like an explanation for.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      allocate_explanation: z.string().exactOptional(),
      allocation_delay: CommonDurationSchema.exactOptional(),
      allocation_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_remain_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
      configured_delay: CommonDurationSchema.exactOptional(),
      configured_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
      current_state: z.string(),
      index: CommonIndexNameSchema,
      move_explanation: z.string().exactOptional(),
      node_allocation_decisions: z
        .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
        .exactOptional(),
      primary: z.boolean(),
      rebalance_explanation: z.string().exactOptional(),
      remaining_delay: CommonDurationSchema.exactOptional(),
      remaining_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      shard: z.int32(),
      unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
      note: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterAllocationExplain = os
  .route({
    method: 'POST',
    path: '/_cluster/allocation/explain',
    description:
      "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
  })
  .input(
    z.object({
      include_disk_info: z.stringbool().default(false).exactOptional(),
      include_yes_decisions: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      current_node: z
        .string()
        .meta({
          description:
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
        })
        .exactOptional(),
      index: CommonIndexNameSchema.exactOptional(),
      primary: z
        .boolean()
        .meta({
          description:
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
        })
        .exactOptional(),
      shard: z
        .int32()
        .meta({
          description: 'Specifies the ID of the shard that you would like an explanation for.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      allocate_explanation: z.string().exactOptional(),
      allocation_delay: CommonDurationSchema.exactOptional(),
      allocation_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_remain_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
      configured_delay: CommonDurationSchema.exactOptional(),
      configured_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
      current_state: z.string(),
      index: CommonIndexNameSchema,
      move_explanation: z.string().exactOptional(),
      node_allocation_decisions: z
        .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
        .exactOptional(),
      primary: z.boolean(),
      rebalance_explanation: z.string().exactOptional(),
      remaining_delay: CommonDurationSchema.exactOptional(),
      remaining_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
      shard: z.int32(),
      unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
      note: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterDecommissionAwareness = os
  .route({
    method: 'DELETE',
    path: '/_cluster/decommission/awareness',
    description: 'Recommissions a decommissioned zone.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterDecommissionAwarenessAwarenessAttributeNameStatus = os
  .route({
    method: 'GET',
    path: '/_cluster/decommission/awareness/{awareness_attribute_name}/_status',
    description: 'Retrieves the decommission status for all zones.',
  })
  .input(
    z.object({
      awareness_attribute_name: z
        .string()
        .meta({ description: 'The name of the awareness attribute.' }),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), ClusterDecommissionAwarenessDecommissionStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue = os
  .route({
    method: 'PUT',
    path: '/_cluster/decommission/awareness/{awareness_attribute_name}/{awareness_attribute_value}',
    description:
      'Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion.',
  })
  .input(
    z.object({
      awareness_attribute_name: z
        .string()
        .meta({ description: 'The name of the awareness attribute.' }),
      awareness_attribute_value: z
        .string()
        .meta({
          description:
            'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
        }),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterHealth = os
  .route({
    method: 'GET',
    path: '/_cluster/health',
    description: 'Returns basic information about the health of the cluster.',
  })
  .input(
    z.object({
      awareness_attribute: z
        .string()
        .meta({
          description:
            'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
        })
        .exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
      level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
      wait_for_events: CommonWaitForEventsSchema.exactOptional(),
      wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
      wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
      wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
      wait_for_status: CommonHealthStatusSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(ClusterHealthHealthResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterHealthIndex = os
  .route({
    method: 'GET',
    path: '/_cluster/health/{index}',
    description: 'Returns basic information about the health of the cluster.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      awareness_attribute: z
        .string()
        .meta({
          description:
            'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
        })
        .exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
      level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
      wait_for_events: CommonWaitForEventsSchema.exactOptional(),
      wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
      wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
      wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
      wait_for_status: CommonHealthStatusSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(ClusterHealthHealthResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNodesNodeIdHotThreads = os
  .route({
    method: 'GET',
    path: '/_cluster/nodes/{node_id}/hot_threads',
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

export const getClusterNodesHotThreads = os
  .route({
    method: 'GET',
    path: '/_cluster/nodes/hot_threads',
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

export const getClusterPendingTasks = os
  .route({
    method: 'GET',
    path: '/_cluster/pending_tasks',
    description:
      'Returns a list of pending cluster-level tasks, such as index creation, mapping updates,\nor new allocations.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ tasks: z.array(ClusterPendingTasksPendingTaskSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterReroute = os
  .route({
    method: 'POST',
    path: '/_cluster/reroute',
    description: 'Allows to manually change the allocation of individual shards in the cluster.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      dry_run: z.stringbool().exactOptional(),
      explain: z.stringbool().exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      metric: z
        .union([
          ClusterRerouteMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterRerouteMetricSchema),
          ),
        ])
        .exactOptional(),
      retry_failed: z.stringbool().exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      commands: z
        .array(ClusterRerouteCommandSchema)
        .meta({
          description:
            'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      CommonAcknowledgedResponseBaseSchema,
      z.object({
        explanations: z.array(ClusterRerouteRerouteExplanationSchema).exactOptional(),
        state: z
          .any()
          .meta({
            description:
              'Shows the internal representation of the structure, which can\ndiffer from the external representation.                  ',
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterRoutingAwarenessAttributeWeights = os
  .route({
    method: 'GET',
    path: '/_cluster/routing/awareness/{attribute}/weights',
    description: 'Fetches weighted shard routing weights.',
  })
  .input(
    z.object({
      attribute: z.string().meta({ description: 'The name of the awareness attribute.' }),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ClusterWeightedRoutingWeightsBaseSchema,
      z.object({ discovered_cluster_manager: z.boolean().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterRoutingAwarenessAttributeWeights = os
  .route({
    method: 'PUT',
    path: '/_cluster/routing/awareness/{attribute}/weights',
    description: 'Updates weighted shard routing weights.',
  })
  .input(
    z.object({
      attribute: z
        .string()
        .meta({ description: 'The name of awareness attribute, usually `zone`.' }),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterRoutingAwarenessWeights = os
  .route({
    method: 'DELETE',
    path: '/_cluster/routing/awareness/weights',
    description: 'Delete weighted shard routing weights.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      _version: CommonVersionNumberSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterSettings = os
  .route({ method: 'GET', path: '/_cluster/settings', description: 'Returns cluster settings.' })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ persistent: z.any(), transient: z.any(), defaults: z.any().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterSettings = os
  .route({
    method: 'PUT',
    path: '/_cluster/settings',
    description: 'Updates the cluster settings.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      persistent: z.record(z.string(), z.any()).exactOptional(),
      transient: z.record(z.string(), z.any()).exactOptional(),
    }),
  )
  .output(
    z.object({
      acknowledged: z.boolean(),
      persistent: z.record(z.string(), z.any()),
      transient: z.record(z.string(), z.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterState = os
  .route({
    method: 'GET',
    path: '/_cluster/state',
    description: 'Returns comprehensive information about the state of the cluster.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
      wait_for_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetric = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}',
    description: 'Returns comprehensive information about the state of the cluster.',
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
          z.array(ClusterStateMetricSchema),
        ),
      ),
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
      wait_for_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetricIndex = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}/{index}',
    description: 'Returns comprehensive information about the state of the cluster.',
  })
  .input(
    z.object({
      index: CommonIndicesSchema,
      metric: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClusterStateMetricSchema),
        ),
      ),
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
      wait_for_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStats = os
  .route({
    method: 'GET',
    path: '/_cluster/stats',
    description: 'Returns a high-level overview of cluster statistics.',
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
    z.intersection(
      NodesCommonNodesResponseBaseSchema,
      z.object({
        cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
        cluster_uuid: CommonUuidSchema.meta({
          description: 'The unique identifier of the cluster.',
        }),
        indices: ClusterStatsClusterIndicesSchema.meta({
          description: 'Displays statistics about indexes in the cluster.',
        }).exactOptional(),
        nodes: ClusterStatsClusterNodesSchema.meta({
          description: "Displays statistics about nodes selected by the request's node filters.",
        }).exactOptional(),
        status: CommonHealthStatusSchema.meta({
          description:
            'The health status of the cluster, based on the state of its primary and replica shards.',
        }),
        timestamp: CommonUnitMillisSchema.meta({
          description:
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsMetricIndexMetricNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/{metric}/{index_metric}/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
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
          z.array(ClusterStatsIndexMetricSchema),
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
          z.array(ClusterStatsMetricSchema),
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
    z.intersection(
      NodesCommonNodesResponseBaseSchema,
      z.object({
        cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
        cluster_uuid: CommonUuidSchema.meta({
          description: 'The unique identifier of the cluster.',
        }),
        indices: ClusterStatsClusterIndicesSchema.meta({
          description: 'Displays statistics about indexes in the cluster.',
        }).exactOptional(),
        nodes: ClusterStatsClusterNodesSchema.meta({
          description: "Displays statistics about nodes selected by the request's node filters.",
        }).exactOptional(),
        status: CommonHealthStatusSchema.meta({
          description:
            'The health status of the cluster, based on the state of its primary and replica shards.',
        }),
        timestamp: CommonUnitMillisSchema.meta({
          description:
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsMetricNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/{metric}/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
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
          z.array(ClusterStatsMetricSchema),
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
    z.intersection(
      NodesCommonNodesResponseBaseSchema,
      z.object({
        cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
        cluster_uuid: CommonUuidSchema.meta({
          description: 'The unique identifier of the cluster.',
        }),
        indices: ClusterStatsClusterIndicesSchema.meta({
          description: 'Displays statistics about indexes in the cluster.',
        }).exactOptional(),
        nodes: ClusterStatsClusterNodesSchema.meta({
          description: "Displays statistics about nodes selected by the request's node filters.",
        }).exactOptional(),
        status: CommonHealthStatusSchema.meta({
          description:
            'The health status of the cluster, based on the state of its primary and replica shards.',
        }),
        timestamp: CommonUnitMillisSchema.meta({
          description:
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
  })
  .input(
    z.object({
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
    z.intersection(
      NodesCommonNodesResponseBaseSchema,
      z.object({
        cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
        cluster_uuid: CommonUuidSchema.meta({
          description: 'The unique identifier of the cluster.',
        }),
        indices: ClusterStatsClusterIndicesSchema.meta({
          description: 'Displays statistics about indexes in the cluster.',
        }).exactOptional(),
        nodes: ClusterStatsClusterNodesSchema.meta({
          description: "Displays statistics about nodes selected by the request's node filters.",
        }).exactOptional(),
        status: CommonHealthStatusSchema.meta({
          description:
            'The health status of the cluster, based on the state of its primary and replica shards.',
        }),
        timestamp: CommonUnitMillisSchema.meta({
          description:
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterVotingConfigExclusions = os
  .route({
    method: 'POST',
    path: '/_cluster/voting_config_exclusions',
    description: 'Updates the cluster voting configuration by excluding certain node IDs or names.',
  })
  .input(
    z.object({
      node_ids: CommonIdsSchema.exactOptional(),
      node_names: CommonNamesSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterVotingConfigExclusions = os
  .route({
    method: 'DELETE',
    path: '/_cluster/voting_config_exclusions',
    description: 'Clears any cluster voting configuration exclusions.',
  })
  .input(
    z.object({
      wait_for_removal: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNodesHotthreads = os
  .route({
    method: 'GET',
    path: '/_cluster/nodes/hotthreads',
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

export const getClusterNodesNodeIdHotthreads = os
  .route({
    method: 'GET',
    path: '/_cluster/nodes/{node_id}/hotthreads',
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
