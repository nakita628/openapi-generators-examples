import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const clusterRouter = t.router({
  getClusterAllocationExplain: t.procedure
    .input(
      v.object({
        include_disk_info: v.optional(v.boolean(), false),
        include_yes_decisions: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterAllocationExplain: t.procedure
    .input(
      v.object({
        include_disk_info: v.optional(v.boolean(), false),
        include_yes_decisions: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterDecommissionAwareness: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterDecommissionAwarenessAwarenessAttributeNameStatus: t.procedure
    .input(
      v.object({
        awareness_attribute_name: v.pipe(
          v.string(),
          v.description('The name of the awareness attribute.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), ClusterDecommissionAwarenessDecommissionStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue: t.procedure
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
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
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
        expand_wildcards: v.optional(CommonExpandWildcardsSchema, 'open'),
        level: v.optional(ClusterHealthLevelSchema, 'cluster'),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema, 0),
        wait_for_events: v.optional(CommonWaitForEventsSchema),
        wait_for_no_initializing_shards: v.optional(v.boolean(), false),
        wait_for_no_relocating_shards: v.optional(v.boolean(), false),
        wait_for_nodes: v.optional(ClusterCommonWaitForNodesSchema),
        wait_for_status: v.optional(CommonHealthStatusSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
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
        expand_wildcards: v.optional(CommonExpandWildcardsSchema, 'open'),
        level: v.optional(ClusterHealthLevelSchema, 'cluster'),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema, 0),
        wait_for_events: v.optional(CommonWaitForEventsSchema),
        wait_for_no_initializing_shards: v.optional(v.boolean(), false),
        wait_for_no_relocating_shards: v.optional(v.boolean(), false),
        wait_for_nodes: v.optional(ClusterCommonWaitForNodesSchema),
        wait_for_status: v.optional(CommonHealthStatusSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotThreads: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(CommonDurationSchema),
        snapshots: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        threads: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          3,
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(NodesCommonSampleTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotThreads: t.procedure
    .input(
      v.object({
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(CommonDurationSchema),
        snapshots: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        threads: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          3,
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(NodesCommonSampleTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ tasks: v.array(ClusterPendingTasksPendingTaskSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        dry_run: v.optional(v.boolean()),
        explain: v.optional(v.boolean()),
        master_timeout: v.optional(CommonDurationSchema),
        metric: v.optional(
          v.union([ClusterRerouteMetricSchema, v.array(ClusterRerouteMetricSchema)]),
        ),
        retry_failed: v.optional(v.boolean()),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      v.object({
        attribute: v.pipe(v.string(), v.description('The name of the awareness attribute.')),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      v.object({
        attribute: v.pipe(
          v.string(),
          v.description('The name of awareness attribute, usually `zone`.'),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.intersect([ClusterWeightedRoutingWeightsBaseSchema, v.partial(v.object({}))]),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterRoutingAwarenessWeights: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        _version: v.optional(CommonVersionNumberSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        flat_settings: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ persistent: v.any(), transient: v.any(), defaults: v.optional(v.any()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        flat_settings: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
        wait_for_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      v.object({
        metric: v.array(ClusterStateMetricSchema),
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
        wait_for_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      v.object({
        index: CommonIndicesSchema,
        metric: v.array(ClusterStateMetricSchema),
        allow_no_indices: v.optional(v.boolean()),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        wait_for_metadata_version: v.optional(CommonVersionNumberSchema),
        wait_for_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      v.object({
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricIndexMetricNodesNodeId: t.procedure
    .input(
      v.object({
        index_metric: v.array(ClusterStatsIndexMetricSchema),
        metric: v.array(ClusterStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricNodesNodeId: t.procedure
    .input(
      v.object({
        metric: v.array(ClusterStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      v.object({
        node_id: CommonNodeIdsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      v.object({
        node_ids: v.optional(CommonIdsSchema),
        node_names: v.optional(CommonNamesSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(
      v.object({
        wait_for_removal: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotthreads: t.procedure
    .input(
      v.object({
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(CommonDurationSchema),
        snapshots: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        threads: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          3,
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(NodesCommonSampleTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotthreads: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(CommonDurationSchema),
        snapshots: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        threads: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          3,
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(NodesCommonSampleTypeSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
