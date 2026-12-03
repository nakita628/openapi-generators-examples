import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include_disk_info: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_yes_decisions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      current_node: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
          ),
        ),
      ),
      index: v.optional(CommonIndexNameSchema),
      primary: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
          ),
        ),
      ),
      shard: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the ID of the shard that you would like an explanation for.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      allocate_explanation: v.optional(v.string()),
      allocation_delay: v.optional(CommonDurationSchema),
      allocation_delay_in_millis: v.optional(CommonUnitMillisSchema),
      can_allocate: v.optional(ClusterAllocationExplainDecisionSchema),
      can_move_to_other_node: v.optional(ClusterAllocationExplainDecisionSchema),
      can_rebalance_cluster: v.optional(ClusterAllocationExplainDecisionSchema),
      can_rebalance_cluster_decisions: v.optional(
        v.array(ClusterAllocationExplainAllocationDecisionSchema),
      ),
      can_rebalance_to_other_node: v.optional(ClusterAllocationExplainDecisionSchema),
      can_remain_decisions: v.optional(v.array(ClusterAllocationExplainAllocationDecisionSchema)),
      can_remain_on_current_node: v.optional(ClusterAllocationExplainDecisionSchema),
      cluster_info: v.optional(ClusterAllocationExplainClusterInfoSchema),
      configured_delay: v.optional(CommonDurationSchema),
      configured_delay_in_millis: v.optional(CommonUnitMillisSchema),
      current_node: v.optional(ClusterAllocationExplainCurrentNodeSchema),
      current_state: v.string(),
      index: CommonIndexNameSchema,
      move_explanation: v.optional(v.string()),
      node_allocation_decisions: v.optional(
        v.array(ClusterAllocationExplainNodeAllocationExplanationSchema),
      ),
      primary: v.boolean(),
      rebalance_explanation: v.optional(v.string()),
      remaining_delay: v.optional(CommonDurationSchema),
      remaining_delay_in_millis: v.optional(CommonUnitMillisSchema),
      shard: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unassigned_info: v.optional(ClusterAllocationExplainUnassignedInformationSchema),
      note: v.optional(v.string()),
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
    v.object({
      include_disk_info: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_yes_decisions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      current_node: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
          ),
        ),
      ),
      index: v.optional(CommonIndexNameSchema),
      primary: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
          ),
        ),
      ),
      shard: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the ID of the shard that you would like an explanation for.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      allocate_explanation: v.optional(v.string()),
      allocation_delay: v.optional(CommonDurationSchema),
      allocation_delay_in_millis: v.optional(CommonUnitMillisSchema),
      can_allocate: v.optional(ClusterAllocationExplainDecisionSchema),
      can_move_to_other_node: v.optional(ClusterAllocationExplainDecisionSchema),
      can_rebalance_cluster: v.optional(ClusterAllocationExplainDecisionSchema),
      can_rebalance_cluster_decisions: v.optional(
        v.array(ClusterAllocationExplainAllocationDecisionSchema),
      ),
      can_rebalance_to_other_node: v.optional(ClusterAllocationExplainDecisionSchema),
      can_remain_decisions: v.optional(v.array(ClusterAllocationExplainAllocationDecisionSchema)),
      can_remain_on_current_node: v.optional(ClusterAllocationExplainDecisionSchema),
      cluster_info: v.optional(ClusterAllocationExplainClusterInfoSchema),
      configured_delay: v.optional(CommonDurationSchema),
      configured_delay_in_millis: v.optional(CommonUnitMillisSchema),
      current_node: v.optional(ClusterAllocationExplainCurrentNodeSchema),
      current_state: v.string(),
      index: CommonIndexNameSchema,
      move_explanation: v.optional(v.string()),
      node_allocation_decisions: v.optional(
        v.array(ClusterAllocationExplainNodeAllocationExplanationSchema),
      ),
      primary: v.boolean(),
      rebalance_explanation: v.optional(v.string()),
      remaining_delay: v.optional(CommonDurationSchema),
      remaining_delay_in_millis: v.optional(CommonUnitMillisSchema),
      shard: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unassigned_info: v.optional(ClusterAllocationExplainUnassignedInformationSchema),
      note: v.optional(v.string()),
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
    v.object({
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      awareness_attribute_name: v.pipe(
        v.string(),
        v.description('The name of the awareness attribute.'),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.record(v.string(), ClusterDecommissionAwarenessDecommissionStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue = os
  .route({
    method: 'PUT',
    path: '/_cluster/decommission/awareness/{awareness_attribute_name}/{awareness_attribute_value}',
    description:
      'Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion.',
  })
  .input(
    v.object({
      awareness_attribute_name: v.pipe(
        v.string(),
        v.description('The name of the awareness attribute.'),
      ),
      awareness_attribute_value: v.pipe(
        v.string(),
        v.description(
          'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      awareness_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          ),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(v.optional(CommonExpandWildcardsSchema, 'open')),
      level: v.optional(v.optional(ClusterHealthLevelSchema, 'cluster')),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      wait_for_active_shards: v.optional(
        v.pipe(v.optional(CommonWaitForActiveShardsSchema, '0'), v.metadata({ default: 0 })),
      ),
      wait_for_events: v.optional(CommonWaitForEventsSchema),
      wait_for_no_initializing_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_no_relocating_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_nodes: v.optional(ClusterCommonWaitForNodesSchema),
      wait_for_status: v.optional(CommonHealthStatusSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      index: CommonIndicesSchema,
      awareness_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          ),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(v.optional(CommonExpandWildcardsSchema, 'open')),
      level: v.optional(v.optional(ClusterHealthLevelSchema, 'cluster')),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      wait_for_active_shards: v.optional(
        v.pipe(v.optional(CommonWaitForActiveShardsSchema, '0'), v.metadata({ default: 0 })),
      ),
      wait_for_events: v.optional(CommonWaitForEventsSchema),
      wait_for_no_initializing_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_no_relocating_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_nodes: v.optional(ClusterCommonWaitForNodesSchema),
      wait_for_status: v.optional(CommonHealthStatusSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      node_id: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
        ),
      ),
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
      interval: v.optional(CommonDurationSchema),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(NodesCommonSampleTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
      interval: v.optional(CommonDurationSchema),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(NodesCommonSampleTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ tasks: v.array(ClusterPendingTasksPendingTaskSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterReroute = os
  .route({
    method: 'POST',
    path: '/_cluster/reroute',
    description: 'Allows to manually change the allocation of individual shards in the cluster.',
  })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      dry_run: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      metric: v.optional(
        v.union([
          ClusterRerouteMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ClusterRerouteMetricSchema),
          ),
        ]),
      ),
      retry_failed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      commands: v.optional(
        v.pipe(
          v.array(ClusterRerouteCommandSchema),
          v.description(
            'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      CommonAcknowledgedResponseBaseSchema,
      v.partial(
        v.object({
          explanations: v.array(ClusterRerouteRerouteExplanationSchema),
          state: v.pipe(
            v.any(),
            v.description(
              'Shows the internal representation of the structure, which can\ndiffer from the external representation.                  ',
            ),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterRoutingAwarenessAttributeWeights = os
  .route({
    method: 'GET',
    path: '/_cluster/routing/awareness/{attribute}/weights',
    description: 'Fetches weighted shard routing weights.',
  })
  .input(
    v.object({
      attribute: v.pipe(v.string(), v.description('The name of the awareness attribute.')),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.intersect([
      ClusterWeightedRoutingWeightsBaseSchema,
      v.partial(v.object({ discovered_cluster_manager: v.boolean() })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterRoutingAwarenessAttributeWeights = os
  .route({
    method: 'PUT',
    path: '/_cluster/routing/awareness/{attribute}/weights',
    description: 'Updates weighted shard routing weights.',
  })
  .input(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description('The name of awareness attribute, usually `zone`.'),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      _version: v.optional(CommonVersionNumberSchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterSettings = os
  .route({ method: 'GET', path: '/_cluster/settings', description: 'Returns cluster settings.' })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ persistent: v.any(), transient: v.any(), defaults: v.optional(v.any()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterSettings = os
  .route({
    method: 'PUT',
    path: '/_cluster/settings',
    description: 'Updates the cluster settings.',
  })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      persistent: v.optional(v.record(v.string(), v.any())),
      transient: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      persistent: v.record(v.string(), v.any()),
      transient: v.record(v.string(), v.any()),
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
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
      wait_for_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetric = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}',
    description: 'Returns comprehensive information about the state of the cluster.',
  })
  .input(
    v.object({
      metric: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClusterStateMetricSchema),
      ),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
      wait_for_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetricIndex = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}/{index}',
    description: 'Returns comprehensive information about the state of the cluster.',
  })
  .input(
    v.object({
      index: CommonIndicesSchema,
      metric: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClusterStateMetricSchema),
      ),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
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
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
      wait_for_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStats = os
  .route({
    method: 'GET',
    path: '/_cluster/stats',
    description: 'Returns a high-level overview of cluster statistics.',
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
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.intersect([
      NodesCommonNodesResponseBaseSchema,
      v.object({
        cluster_name: v.pipe(CommonNameSchema, v.description('The name of the cluster.')),
        cluster_uuid: v.pipe(
          CommonUuidSchema,
          v.description('The unique identifier of the cluster.'),
        ),
        indices: v.optional(
          v.pipe(
            ClusterStatsClusterIndicesSchema,
            v.description('Displays statistics about indexes in the cluster.'),
          ),
        ),
        nodes: v.optional(
          v.pipe(
            ClusterStatsClusterNodesSchema,
            v.description(
              "Displays statistics about nodes selected by the request's node filters.",
            ),
          ),
        ),
        status: v.pipe(
          CommonHealthStatusSchema,
          v.description(
            'The health status of the cluster, based on the state of its primary and replica shards.',
          ),
        ),
        timestamp: v.pipe(
          CommonUnitMillisSchema,
          v.description(
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsMetricIndexMetricNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/{metric}/{index_metric}/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
  })
  .input(
    v.object({
      index_metric: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClusterStatsIndexMetricSchema),
      ),
      metric: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClusterStatsMetricSchema),
      ),
      node_id: CommonNodeIdsSchema,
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
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.intersect([
      NodesCommonNodesResponseBaseSchema,
      v.object({
        cluster_name: v.pipe(CommonNameSchema, v.description('The name of the cluster.')),
        cluster_uuid: v.pipe(
          CommonUuidSchema,
          v.description('The unique identifier of the cluster.'),
        ),
        indices: v.optional(
          v.pipe(
            ClusterStatsClusterIndicesSchema,
            v.description('Displays statistics about indexes in the cluster.'),
          ),
        ),
        nodes: v.optional(
          v.pipe(
            ClusterStatsClusterNodesSchema,
            v.description(
              "Displays statistics about nodes selected by the request's node filters.",
            ),
          ),
        ),
        status: v.pipe(
          CommonHealthStatusSchema,
          v.description(
            'The health status of the cluster, based on the state of its primary and replica shards.',
          ),
        ),
        timestamp: v.pipe(
          CommonUnitMillisSchema,
          v.description(
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsMetricNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/{metric}/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
  })
  .input(
    v.object({
      metric: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClusterStatsMetricSchema),
      ),
      node_id: CommonNodeIdsSchema,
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
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.intersect([
      NodesCommonNodesResponseBaseSchema,
      v.object({
        cluster_name: v.pipe(CommonNameSchema, v.description('The name of the cluster.')),
        cluster_uuid: v.pipe(
          CommonUuidSchema,
          v.description('The unique identifier of the cluster.'),
        ),
        indices: v.optional(
          v.pipe(
            ClusterStatsClusterIndicesSchema,
            v.description('Displays statistics about indexes in the cluster.'),
          ),
        ),
        nodes: v.optional(
          v.pipe(
            ClusterStatsClusterNodesSchema,
            v.description(
              "Displays statistics about nodes selected by the request's node filters.",
            ),
          ),
        ),
        status: v.pipe(
          CommonHealthStatusSchema,
          v.description(
            'The health status of the cluster, based on the state of its primary and replica shards.',
          ),
        ),
        timestamp: v.pipe(
          CommonUnitMillisSchema,
          v.description(
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/nodes/{node_id}',
    description: 'Returns a high-level overview of cluster statistics.',
  })
  .input(
    v.object({
      node_id: CommonNodeIdsSchema,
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
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.intersect([
      NodesCommonNodesResponseBaseSchema,
      v.object({
        cluster_name: v.pipe(CommonNameSchema, v.description('The name of the cluster.')),
        cluster_uuid: v.pipe(
          CommonUuidSchema,
          v.description('The unique identifier of the cluster.'),
        ),
        indices: v.optional(
          v.pipe(
            ClusterStatsClusterIndicesSchema,
            v.description('Displays statistics about indexes in the cluster.'),
          ),
        ),
        nodes: v.optional(
          v.pipe(
            ClusterStatsClusterNodesSchema,
            v.description(
              "Displays statistics about nodes selected by the request's node filters.",
            ),
          ),
        ),
        status: v.pipe(
          CommonHealthStatusSchema,
          v.description(
            'The health status of the cluster, based on the state of its primary and replica shards.',
          ),
        ),
        timestamp: v.pipe(
          CommonUnitMillisSchema,
          v.description(
            'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          ),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterVotingConfigExclusions = os
  .route({
    method: 'POST',
    path: '/_cluster/voting_config_exclusions',
    description: 'Updates the cluster voting configuration by excluding certain node IDs or names.',
  })
  .input(
    v.object({
      node_ids: v.optional(CommonIdsSchema),
      node_names: v.optional(CommonNamesSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      wait_for_removal: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
      interval: v.optional(CommonDurationSchema),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(NodesCommonSampleTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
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
    v.object({
      node_id: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
        ),
      ),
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
      interval: v.optional(CommonDurationSchema),
      snapshots: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(NodesCommonSampleTypeSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
