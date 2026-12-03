import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(TypesIndexNameSchema),
          shard: Schema.optionalKey(Schema.Number),
          primary: Schema.optionalKey(Schema.Boolean),
          current_node: Schema.optionalKey(TypesNodeIdSchema),
          include_disk_info: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_yes_decisions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocate_explanation: Schema.optionalKey(Schema.String),
          allocation_delay: Schema.optionalKey(TypesDurationSchema),
          allocation_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          can_allocate: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_move_to_other_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_rebalance_cluster: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_rebalance_cluster_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainAllocationDecisionSchema),
          ),
          can_rebalance_to_other_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_remain_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainAllocationDecisionSchema),
          ),
          can_remain_on_current_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          cluster_info: Schema.optionalKey(ClusterAllocationExplainClusterInfoSchema),
          configured_delay: Schema.optionalKey(TypesDurationSchema),
          configured_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          current_node: Schema.optionalKey(ClusterAllocationExplainCurrentNodeSchema),
          current_state: Schema.String,
          index: TypesIndexNameSchema,
          move_explanation: Schema.optionalKey(Schema.String),
          node_allocation_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
          ),
          primary: Schema.Boolean,
          rebalance_explanation: Schema.optionalKey(Schema.String),
          remaining_delay: Schema.optionalKey(TypesDurationSchema),
          remaining_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          shard: Schema.Number,
          unassigned_info: Schema.optionalKey(ClusterAllocationExplainUnassignedInformationSchema),
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterAllocationExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(TypesIndexNameSchema),
          shard: Schema.optionalKey(Schema.Number),
          primary: Schema.optionalKey(Schema.Boolean),
          current_node: Schema.optionalKey(TypesNodeIdSchema),
          include_disk_info: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_yes_decisions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocate_explanation: Schema.optionalKey(Schema.String),
          allocation_delay: Schema.optionalKey(TypesDurationSchema),
          allocation_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          can_allocate: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_move_to_other_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_rebalance_cluster: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_rebalance_cluster_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainAllocationDecisionSchema),
          ),
          can_rebalance_to_other_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          can_remain_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainAllocationDecisionSchema),
          ),
          can_remain_on_current_node: Schema.optionalKey(ClusterAllocationExplainDecisionSchema),
          cluster_info: Schema.optionalKey(ClusterAllocationExplainClusterInfoSchema),
          configured_delay: Schema.optionalKey(TypesDurationSchema),
          configured_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          current_node: Schema.optionalKey(ClusterAllocationExplainCurrentNodeSchema),
          current_state: Schema.String,
          index: TypesIndexNameSchema,
          move_explanation: Schema.optionalKey(Schema.String),
          node_allocation_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
          ),
          primary: Schema.Boolean,
          rebalance_explanation: Schema.optionalKey(Schema.String),
          remaining_delay: Schema.optionalKey(TypesDurationSchema),
          remaining_delay_in_millis: Schema.optionalKey(TypesDurationValueUnitMillisSchema),
          shard: Schema.Number,
          unassigned_info: Schema.optionalKey(ClusterAllocationExplainUnassignedInformationSchema),
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_names: Schema.optionalKey(TypesNamesSchema),
          node_ids: Schema.optionalKey(TypesIdsSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_removal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          persistent: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description: 'The settings that persist after the cluster restarts.',
          }),
          transient: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description: 'The settings that do not persist after the cluster restarts.',
          }),
          defaults: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'The default setting values.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          persistent: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'The settings that persist after the cluster restarts.',
            }),
          ),
          transient: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'The settings that do not persist after the cluster restarts.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          persistent: Schema.Record(Schema.String, Schema.Struct({})),
          transient: Schema.Record(Schema.String, Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('cluster'))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('0')),
          ),
          wait_for_events: Schema.optionalKey(TypesWaitForEventsSchema),
          wait_for_nodes: Schema.optionalKey(ClusterHealthWaitForNodesSchema),
          wait_for_no_initializing_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_no_relocating_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_status: Schema.optionalKey(TypesHealthStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterHealthHealthResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndicesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('cluster'))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('0')),
          ),
          wait_for_events: Schema.optionalKey(TypesWaitForEventsSchema),
          wait_for_nodes: Schema.optionalKey(ClusterHealthWaitForNodesSchema),
          wait_for_no_initializing_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_no_relocating_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_status: Schema.optionalKey(TypesHealthStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterHealthHealthResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tasks: Schema.Array(ClusterPendingTasksPendingTaskSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metric: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          retry_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          commands: Schema.optionalKey(
            Schema.Array(ClusterRerouteCommandSchema).annotate({
              description: 'Defines the commands to perform.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          explanations: Schema.optionalKey(Schema.Array(ClusterRerouteRerouteExplanationSchema)),
          state: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_metadata_version: Schema.optionalKey(TypesVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: ClusterStateClusterStateMetricsSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_metadata_version: Schema.optionalKey(TypesVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: ClusterStateClusterStateMetricsSchema,
          index: TypesIndicesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_metadata_version: Schema.optionalKey(TypesVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_remotes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterStatsStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          include_remotes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterStatsStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
