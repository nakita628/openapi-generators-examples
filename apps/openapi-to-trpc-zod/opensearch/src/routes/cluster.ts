import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const clusterRouter = t.router({
  getClusterAllocationExplain: t.procedure
    .input(
      z.object({
        include_disk_info: z.boolean().default(false).exactOptional(),
        include_yes_decisions: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterAllocationExplain: t.procedure
    .input(
      z.object({
        include_disk_info: z.boolean().default(false).exactOptional(),
        include_yes_decisions: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterDecommissionAwareness: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterDecommissionAwarenessAwarenessAttributeNameStatus: t.procedure
    .input(
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), ClusterDecommissionAwarenessDecommissionStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue: t.procedure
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
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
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
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
        wait_for_events: CommonWaitForEventsSchema.exactOptional(),
        wait_for_no_initializing_shards: z.boolean().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.boolean().default(false).exactOptional(),
        wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
        wait_for_status: CommonHealthStatusSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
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
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
        wait_for_events: CommonWaitForEventsSchema.exactOptional(),
        wait_for_no_initializing_shards: z.boolean().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.boolean().default(false).exactOptional(),
        wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
        wait_for_status: CommonHealthStatusSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotThreads: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z.int32().default(10).exactOptional(),
        threads: z.int32().default(3).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotThreads: t.procedure
    .input(
      z.object({
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z.int32().default(10).exactOptional(),
        threads: z.int32().default(3).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ tasks: z.array(ClusterPendingTasksPendingTaskSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.boolean().exactOptional(),
        explain: z.boolean().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        metric: z
          .xor([ClusterRerouteMetricSchema, z.array(ClusterRerouteMetricSchema)])
          .exactOptional(),
        retry_failed: z.boolean().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      z.object({
        attribute: z.string().meta({ description: 'The name of the awareness attribute.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      z.object({
        attribute: z
          .string()
          .meta({ description: 'The name of awareness attribute, usually `zone`.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.intersection(ClusterWeightedRoutingWeightsBaseSchema, z.object({})),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterRoutingAwarenessWeights: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        _version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ persistent: z.any(), transient: z.any(), defaults: z.any().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      z.object({
        metric: z.array(ClusterStateMetricSchema),
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      z.object({
        index: CommonIndicesSchema,
        metric: z.array(ClusterStateMetricSchema),
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      z.object({
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricIndexMetricNodesNodeId: t.procedure
    .input(
      z.object({
        index_metric: z.array(ClusterStatsIndexMetricSchema),
        metric: z.array(ClusterStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricNodesNodeId: t.procedure
    .input(
      z.object({
        metric: z.array(ClusterStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      z.object({
        node_ids: CommonIdsSchema.exactOptional(),
        node_names: CommonNamesSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(
      z.object({
        wait_for_removal: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotthreads: t.procedure
    .input(
      z.object({
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z.int32().default(10).exactOptional(),
        threads: z.int32().default(3).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotthreads: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z.int32().default(10).exactOptional(),
        threads: z.int32().default(3).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
