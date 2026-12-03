import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthWaitForNodesSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStateClusterStateMetricsSchema,
  ClusterStatsStatsResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesHealthStatusSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLevelSchema,
  TypesNamesSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesVersionNumberSchema,
  TypesWaitForActiveShardsSchema,
  TypesWaitForEventsSchema,
} from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getClusterAllocationExplain: t.procedure
    .input(
      v.object({
        index: v.optional(TypesIndexNameSchema),
        shard: v.optional(v.number()),
        primary: v.optional(v.boolean()),
        current_node: v.optional(TypesNodeIdSchema),
        include_disk_info: v.optional(v.boolean(), false),
        include_yes_decisions: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        allocate_explanation: v.optional(v.string()),
        allocation_delay: v.optional(TypesDurationSchema),
        allocation_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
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
        configured_delay: v.optional(TypesDurationSchema),
        configured_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
        current_node: v.optional(ClusterAllocationExplainCurrentNodeSchema),
        current_state: v.string(),
        index: TypesIndexNameSchema,
        move_explanation: v.optional(v.string()),
        node_allocation_decisions: v.optional(
          v.array(ClusterAllocationExplainNodeAllocationExplanationSchema),
        ),
        primary: v.boolean(),
        rebalance_explanation: v.optional(v.string()),
        remaining_delay: v.optional(TypesDurationSchema),
        remaining_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
        shard: v.number(),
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
        index: v.optional(TypesIndexNameSchema),
        shard: v.optional(v.number()),
        primary: v.optional(v.boolean()),
        current_node: v.optional(TypesNodeIdSchema),
        include_disk_info: v.optional(v.boolean(), false),
        include_yes_decisions: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        allocate_explanation: v.optional(v.string()),
        allocation_delay: v.optional(TypesDurationSchema),
        allocation_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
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
        configured_delay: v.optional(TypesDurationSchema),
        configured_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
        current_node: v.optional(ClusterAllocationExplainCurrentNodeSchema),
        current_state: v.string(),
        index: TypesIndexNameSchema,
        move_explanation: v.optional(v.string()),
        node_allocation_decisions: v.optional(
          v.array(ClusterAllocationExplainNodeAllocationExplanationSchema),
        ),
        primary: v.boolean(),
        rebalance_explanation: v.optional(v.string()),
        remaining_delay: v.optional(TypesDurationSchema),
        remaining_delay_in_millis: v.optional(TypesDurationValueUnitMillisSchema),
        shard: v.number(),
        unassigned_info: v.optional(ClusterAllocationExplainUnassignedInformationSchema),
        note: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      v.object({
        node_names: v.optional(TypesNamesSchema),
        node_ids: v.optional(TypesIdsSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_removal: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      v.object({
        flat_settings: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        persistent: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('The settings that persist after the cluster restarts.'),
        ),
        transient: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('The settings that do not persist after the cluster restarts.'),
        ),
        defaults: v.optional(
          v.pipe(v.record(v.string(), v.object({})), v.description('The default setting values.')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      v.object({
        flat_settings: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        persistent: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('The settings that persist after the cluster restarts.'),
          ),
        ),
        transient: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('The settings that do not persist after the cluster restarts.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        persistent: v.record(v.string(), v.object({})),
        transient: v.record(v.string(), v.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
    .input(
      v.object({
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        level: v.optional(TypesLevelSchema, 'cluster'),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '0'),
        wait_for_events: v.optional(TypesWaitForEventsSchema),
        wait_for_nodes: v.optional(ClusterHealthWaitForNodesSchema),
        wait_for_no_initializing_shards: v.optional(v.boolean(), false),
        wait_for_no_relocating_shards: v.optional(v.boolean(), false),
        wait_for_status: v.optional(TypesHealthStatusSchema),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
    .input(
      v.object({
        index: TypesIndicesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'all'),
        level: v.optional(TypesLevelSchema, 'cluster'),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '0'),
        wait_for_events: v.optional(TypesWaitForEventsSchema),
        wait_for_nodes: v.optional(ClusterHealthWaitForNodesSchema),
        wait_for_no_initializing_shards: v.optional(v.boolean(), false),
        wait_for_no_relocating_shards: v.optional(v.boolean(), false),
        wait_for_status: v.optional(TypesHealthStatusSchema),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      v.object({
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ tasks: v.array(ClusterPendingTasksPendingTaskSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      v.object({
        dry_run: v.optional(v.boolean(), false),
        explain: v.optional(v.boolean(), false),
        metric: v.optional(v.union([v.string(), v.array(v.string())])),
        retry_failed: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        commands: v.optional(
          v.pipe(
            v.array(ClusterRerouteCommandSchema),
            v.description('Defines the commands to perform.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        explanations: v.optional(v.array(ClusterRerouteRerouteExplanationSchema)),
        state: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_metadata_version: v.optional(TypesVersionNumberSchema),
        wait_for_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      v.object({
        metric: ClusterStateClusterStateMetricsSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_metadata_version: v.optional(TypesVersionNumberSchema),
        wait_for_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      v.object({
        metric: ClusterStateClusterStateMetricsSchema,
        index: TypesIndicesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flat_settings: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_metadata_version: v.optional(TypesVersionNumberSchema),
        wait_for_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      v.object({
        include_remotes: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        include_remotes: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
