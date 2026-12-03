import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_disk_info: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_yes_decisions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          current_node: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
            }),
          ),
          index: Schema.optionalKey(CommonIndexNameSchema),
          primary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, returns a routing explanation for the primary shard based on the node ID.',
            }),
          ),
          shard: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Specifies the ID of the shard that you would like an explanation for.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocate_explanation: Schema.optionalKey(Schema.String),
          allocation_delay: Schema.optionalKey(CommonDurationSchema),
          allocation_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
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
          configured_delay: Schema.optionalKey(CommonDurationSchema),
          configured_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
          current_node: Schema.optionalKey(ClusterAllocationExplainCurrentNodeSchema),
          current_state: Schema.String,
          index: CommonIndexNameSchema,
          move_explanation: Schema.optionalKey(Schema.String),
          node_allocation_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
          ),
          primary: Schema.Boolean,
          rebalance_explanation: Schema.optionalKey(Schema.String),
          remaining_delay: Schema.optionalKey(CommonDurationSchema),
          remaining_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
          shard: Schema.Number.check(Schema.isInt32()),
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
          include_disk_info: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_yes_decisions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          current_node: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
            }),
          ),
          index: Schema.optionalKey(CommonIndexNameSchema),
          primary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, returns a routing explanation for the primary shard based on the node ID.',
            }),
          ),
          shard: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Specifies the ID of the shard that you would like an explanation for.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocate_explanation: Schema.optionalKey(Schema.String),
          allocation_delay: Schema.optionalKey(CommonDurationSchema),
          allocation_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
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
          configured_delay: Schema.optionalKey(CommonDurationSchema),
          configured_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
          current_node: Schema.optionalKey(ClusterAllocationExplainCurrentNodeSchema),
          current_state: Schema.String,
          index: CommonIndexNameSchema,
          move_explanation: Schema.optionalKey(Schema.String),
          node_allocation_decisions: Schema.optionalKey(
            Schema.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
          ),
          primary: Schema.Boolean,
          rebalance_explanation: Schema.optionalKey(Schema.String),
          remaining_delay: Schema.optionalKey(CommonDurationSchema),
          remaining_delay_in_millis: Schema.optionalKey(CommonUnitMillisSchema),
          shard: Schema.Number.check(Schema.isInt32()),
          unassigned_info: Schema.optionalKey(ClusterAllocationExplainUnassignedInformationSchema),
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterDecommissionAwareness: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterDecommissionAwarenessAwarenessAttributeNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          awareness_attribute_name: Schema.String.annotate({
            description: 'The name of the awareness attribute.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, ClusterDecommissionAwarenessDecommissionStatusSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          awareness_attribute_name: Schema.String.annotate({
            description: 'The name of the awareness attribute.',
          }),
          awareness_attribute_value: Schema.String.annotate({
            description:
              'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          awareness_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
            }),
          ),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: CommonExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          level: ClusterHealthLevelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('cluster')),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: CommonWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          wait_for_events: Schema.optionalKey(CommonWaitForEventsSchema),
          wait_for_no_initializing_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_no_relocating_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_nodes: Schema.optionalKey(ClusterCommonWaitForNodesSchema),
          wait_for_status: Schema.optionalKey(CommonHealthStatusSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          index: CommonIndicesSchema,
          awareness_attribute: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
            }),
          ),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: CommonExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          level: ClusterHealthLevelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('cluster')),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: CommonWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          wait_for_events: Schema.optionalKey(CommonWaitForEventsSchema),
          wait_for_no_initializing_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_no_relocating_shards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_nodes: Schema.optionalKey(ClusterCommonWaitForNodesSchema),
          wait_for_status: Schema.optionalKey(CommonHealthStatusSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterHealthHealthResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Array(Schema.String).annotate({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          dry_run: Schema.optionalKey(Schema.Boolean),
          explain: Schema.optionalKey(Schema.Boolean),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          metric: Schema.optionalKey(
            Schema.Union([ClusterRerouteMetricSchema, Schema.Array(ClusterRerouteMetricSchema)]),
          ),
          retry_failed: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          commands: Schema.optionalKey(
            Schema.Array(ClusterRerouteCommandSchema).annotate({
              description:
                'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CommonAcknowledgedResponseBaseSchema
          const M1 = Schema.Struct({
            explanations: Schema.optionalKey(Schema.Array(ClusterRerouteRerouteExplanationSchema)),
            state: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Shows the internal representation of the structure, which can\ndiffer from the external representation.                  ',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute: Schema.String.annotate({
            description: 'The name of the awareness attribute.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ClusterWeightedRoutingWeightsBaseSchema
          const M1 = Schema.Struct({
            discovered_cluster_manager: Schema.optionalKey(Schema.Boolean),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterRoutingAwarenessAttributeWeights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute: Schema.String.annotate({
            description: 'The name of awareness attribute, usually `zone`.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: (() => {
            const M0 = ClusterWeightedRoutingWeightsBaseSchema
            const M1 = Schema.Struct({})
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterRoutingAwarenessWeights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          _version: Schema.optionalKey(CommonVersionNumberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_defaults: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          persistent: Schema.Unknown,
          transient: Schema.Unknown,
          defaults: Schema.optionalKey(Schema.Unknown),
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
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          persistent: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          transient: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          persistent: Schema.Record(Schema.String, Schema.Unknown),
          transient: Schema.Record(Schema.String, Schema.Unknown),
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
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_metadata_version: Schema.optionalKey(CommonVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(ClusterStateMetricSchema),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_metadata_version: Schema.optionalKey(CommonVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          metric: Schema.Array(ClusterStateMetricSchema),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_metadata_version: Schema.optionalKey(CommonVersionNumberSchema),
          wait_for_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema.annotate({ description: 'The name of the cluster.' }),
            cluster_uuid: CommonUuidSchema.annotate({
              description: 'The unique identifier of the cluster.',
            }),
            indices: Schema.optionalKey(
              ClusterStatsClusterIndicesSchema.annotate({
                description: 'Displays statistics about indexes in the cluster.',
              }),
            ),
            nodes: Schema.optionalKey(
              ClusterStatsClusterNodesSchema.annotate({
                description:
                  "Displays statistics about nodes selected by the request's node filters.",
              }),
            ),
            status: CommonHealthStatusSchema.annotate({
              description:
                'The health status of the cluster, based on the state of its primary and replica shards.',
            }),
            timestamp: CommonUnitMillisSchema.annotate({
              description:
                'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricIndexMetricNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_metric: Schema.Array(ClusterStatsIndexMetricSchema),
          metric: Schema.Array(ClusterStatsMetricSchema),
          node_id: CommonNodeIdsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema.annotate({ description: 'The name of the cluster.' }),
            cluster_uuid: CommonUuidSchema.annotate({
              description: 'The unique identifier of the cluster.',
            }),
            indices: Schema.optionalKey(
              ClusterStatsClusterIndicesSchema.annotate({
                description: 'Displays statistics about indexes in the cluster.',
              }),
            ),
            nodes: Schema.optionalKey(
              ClusterStatsClusterNodesSchema.annotate({
                description:
                  "Displays statistics about nodes selected by the request's node filters.",
              }),
            ),
            status: CommonHealthStatusSchema.annotate({
              description:
                'The health status of the cluster, based on the state of its primary and replica shards.',
            }),
            timestamp: CommonUnitMillisSchema.annotate({
              description:
                'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsMetricNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Array(ClusterStatsMetricSchema),
          node_id: CommonNodeIdsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema.annotate({ description: 'The name of the cluster.' }),
            cluster_uuid: CommonUuidSchema.annotate({
              description: 'The unique identifier of the cluster.',
            }),
            indices: Schema.optionalKey(
              ClusterStatsClusterIndicesSchema.annotate({
                description: 'Displays statistics about indexes in the cluster.',
              }),
            ),
            nodes: Schema.optionalKey(
              ClusterStatsClusterNodesSchema.annotate({
                description:
                  "Displays statistics about nodes selected by the request's node filters.",
              }),
            ),
            status: CommonHealthStatusSchema.annotate({
              description:
                'The health status of the cluster, based on the state of its primary and replica shards.',
            }),
            timestamp: CommonUnitMillisSchema.annotate({
              description:
                'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: CommonNodeIdsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NodesCommonNodesResponseBaseSchema
          const M1 = Schema.Struct({
            cluster_name: CommonNameSchema.annotate({ description: 'The name of the cluster.' }),
            cluster_uuid: CommonUuidSchema.annotate({
              description: 'The unique identifier of the cluster.',
            }),
            indices: Schema.optionalKey(
              ClusterStatsClusterIndicesSchema.annotate({
                description: 'Displays statistics about indexes in the cluster.',
              }),
            ),
            nodes: Schema.optionalKey(
              ClusterStatsClusterNodesSchema.annotate({
                description:
                  "Displays statistics about nodes selected by the request's node filters.",
              }),
            ),
            status: CommonHealthStatusSchema.annotate({
              description:
                'The health status of the cluster, based on the state of its primary and replica shards.',
            }),
            timestamp: CommonUnitMillisSchema.annotate({
              description:
                'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_ids: Schema.optionalKey(CommonIdsSchema),
          node_names: Schema.optionalKey(CommonNamesSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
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
          wait_for_removal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesHotthreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNodesNodeIdHotthreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Array(Schema.String).annotate({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: Schema.optionalKey(CommonDurationSchema),
          snapshots: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          threads: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(NodesCommonSampleTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
