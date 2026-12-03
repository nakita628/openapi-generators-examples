import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        index: TypesIndexNameSchema.exactOptional(),
        shard: z.number().exactOptional(),
        primary: z.boolean().exactOptional(),
        current_node: TypesNodeIdSchema.exactOptional(),
        include_disk_info: z.boolean().default(false).exactOptional(),
        include_yes_decisions: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        allocate_explanation: z.string().exactOptional(),
        allocation_delay: TypesDurationSchema.exactOptional(),
        allocation_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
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
        configured_delay: TypesDurationSchema.exactOptional(),
        configured_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
        current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
        current_state: z.string(),
        index: TypesIndexNameSchema,
        move_explanation: z.string().exactOptional(),
        node_allocation_decisions: z
          .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
          .exactOptional(),
        primary: z.boolean(),
        rebalance_explanation: z.string().exactOptional(),
        remaining_delay: TypesDurationSchema.exactOptional(),
        remaining_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
        shard: z.number(),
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
        index: TypesIndexNameSchema.exactOptional(),
        shard: z.number().exactOptional(),
        primary: z.boolean().exactOptional(),
        current_node: TypesNodeIdSchema.exactOptional(),
        include_disk_info: z.boolean().default(false).exactOptional(),
        include_yes_decisions: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        allocate_explanation: z.string().exactOptional(),
        allocation_delay: TypesDurationSchema.exactOptional(),
        allocation_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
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
        configured_delay: TypesDurationSchema.exactOptional(),
        configured_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
        current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
        current_state: z.string(),
        index: TypesIndexNameSchema,
        move_explanation: z.string().exactOptional(),
        node_allocation_decisions: z
          .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
          .exactOptional(),
        primary: z.boolean(),
        rebalance_explanation: z.string().exactOptional(),
        remaining_delay: TypesDurationSchema.exactOptional(),
        remaining_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
        shard: z.number(),
        unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
        note: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      z.object({
        node_names: TypesNamesSchema.exactOptional(),
        node_ids: TypesIdsSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_removal: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      z.object({
        flat_settings: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        persistent: z
          .record(z.string(), z.object({}))
          .meta({ description: 'The settings that persist after the cluster restarts.' }),
        transient: z
          .record(z.string(), z.object({}))
          .meta({ description: 'The settings that do not persist after the cluster restarts.' }),
        defaults: z
          .record(z.string(), z.object({}))
          .meta({ description: 'The default setting values.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      z.object({
        flat_settings: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        persistent: z
          .record(z.string(), z.object({}))
          .meta({ description: 'The settings that persist after the cluster restarts.' })
          .exactOptional(),
        transient: z
          .record(z.string(), z.object({}))
          .meta({ description: 'The settings that do not persist after the cluster restarts.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        persistent: z.record(z.string(), z.object({})),
        transient: z.record(z.string(), z.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
    .input(
      z.object({
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        level: TypesLevelSchema.default('cluster').exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('0').exactOptional(),
        wait_for_events: TypesWaitForEventsSchema.exactOptional(),
        wait_for_nodes: ClusterHealthWaitForNodesSchema.exactOptional(),
        wait_for_no_initializing_shards: z.boolean().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.boolean().default(false).exactOptional(),
        wait_for_status: TypesHealthStatusSchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        level: TypesLevelSchema.default('cluster').exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('0').exactOptional(),
        wait_for_events: TypesWaitForEventsSchema.exactOptional(),
        wait_for_nodes: ClusterHealthWaitForNodesSchema.exactOptional(),
        wait_for_no_initializing_shards: z.boolean().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.boolean().default(false).exactOptional(),
        wait_for_status: TypesHealthStatusSchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      z.object({
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ tasks: z.array(ClusterPendingTasksPendingTaskSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      z.object({
        dry_run: z.boolean().default(false).exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        metric: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        retry_failed: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        commands: z
          .array(ClusterRerouteCommandSchema)
          .meta({ description: 'Defines the commands to perform.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        explanations: z.array(ClusterRerouteRerouteExplanationSchema).exactOptional(),
        state: z
          .object({})
          .meta({
            description:
              "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
        wait_for_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      z.object({
        metric: ClusterStateClusterStateMetricsSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
        wait_for_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      z.object({
        metric: ClusterStateClusterStateMetricsSchema,
        index: TypesIndicesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
        wait_for_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      z.object({
        include_remotes: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        include_remotes: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
