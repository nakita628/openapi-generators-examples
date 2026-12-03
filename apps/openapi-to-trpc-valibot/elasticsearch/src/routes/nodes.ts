import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ node_id: TypesNodeIdsSchema, max_archive_version: v.number() }))
    .output(NodesClearRepositoriesMeteringArchiveResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdRepositoriesMetering: t.procedure
    .input(v.object({ node_id: TypesNodeIdsSchema }))
    .output(NodesGetRepositoriesMeteringInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
    .input(
      v.object({
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(TypesDurationSchema, '500ms'),
        snapshots: v.optional(v.number(), 10),
        threads: v.optional(v.number(), 3),
        timeout: v.optional(TypesDurationSchema, '30s'),
        type: v.optional(TypesThreadTypeSchema, 'cpu'),
        sort: v.optional(TypesThreadSortOrderSchema, 'total'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        ignore_idle_threads: v.optional(v.boolean(), true),
        interval: v.optional(TypesDurationSchema, '500ms'),
        snapshots: v.optional(v.number(), 10),
        threads: v.optional(v.number(), 3),
        timeout: v.optional(TypesDurationSchema, '30s'),
        type: v.optional(TypesThreadTypeSchema, 'cpu'),
        sort: v.optional(TypesThreadSortOrderSchema, 'total'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodes: t.procedure
    .input(
      v.object({
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesMetric: t.procedure
    .input(
      v.object({
        metric: NodesInfoNodesInfoMetricsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesInfoNodesInfoMetricsSchema,
        flat_settings: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesReloadSecureSettings: t.procedure
    .input(
      v.object({
        timeout: v.optional(TypesDurationSchema, '30s'),
        secure_settings_password: v.optional(
          v.pipe(
            TypesPasswordSchema,
            v.description('The password for the Elasticsearch keystore.'),
          ),
        ),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        secure_settings_password: v.optional(
          v.pipe(
            TypesPasswordSchema,
            v.description('The password for the Elasticsearch keystore.'),
          ),
        ),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      v.object({
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      v.object({
        metric: NodesStatsNodeStatsMetricsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      v.object({
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        groups: v.optional(v.boolean()),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(TypesNodeStatsLevelSchema, 'node'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        types: v.optional(v.array(v.string())),
        include_unloaded_segments: v.optional(v.boolean(), false),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(v.object({ timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      v.object({ node_id: TypesNodeIdsSchema, timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      v.object({
        metric: NodesUsageNodesUsageMetricsSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      v.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesUsageNodesUsageMetricsSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
