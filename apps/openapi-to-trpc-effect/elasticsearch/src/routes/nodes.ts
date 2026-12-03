import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const nodesRouter = t.router({
  deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ node_id: TypesNodeIdsSchema, max_archive_version: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesClearRepositoriesMeteringArchiveResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdRepositoriesMetering: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ node_id: TypesNodeIdsSchema })))
    .output(Schema.toStandardSchemaV1(NodesGetRepositoriesMeteringInfoResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('500ms'))),
          snapshots: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          threads: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(3))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          type: TypesThreadTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('cpu'))),
          sort: TypesThreadSortOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('total')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          ignore_idle_threads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          interval: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('500ms'))),
          snapshots: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          threads: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(3))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          type: TypesThreadTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('cpu'))),
          sort: TypesThreadSortOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('total')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesInfoResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesInfoResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: NodesInfoNodesInfoMetricsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesInfoResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          metric: NodesInfoNodesInfoMetricsSchema,
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesInfoResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesReloadSecureSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          secure_settings_password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The password for the Elasticsearch keystore.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesReloadSecureSettingsResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          secure_settings_password: Schema.optionalKey(
            TypesPasswordSchema.annotate({
              description: 'The password for the Elasticsearch keystore.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesReloadSecureSettingsResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: NodesStatsNodeStatsMetricsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          metric: NodesStatsNodeStatsMetricsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: NodesStatsNodeStatsMetricsSchema,
          index_metric: TypesCommonStatsFlagsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          metric: NodesStatsNodeStatsMetricsSchema,
          index_metric: TypesCommonStatsFlagsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          groups: Schema.optionalKey(Schema.Boolean),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesNodeStatsLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('node'))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesStatsResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesUsageResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesUsageResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: NodesUsageNodesUsageMetricsSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesUsageResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesNodeIdsSchema,
          metric: NodesUsageNodesUsageMetricsSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesUsageResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
