import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ node_id: TypesNodeIdsSchema, max_archive_version: z.number() }))
    .output(NodesClearRepositoriesMeteringArchiveResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdRepositoriesMetering: t.procedure
    .input(z.object({ node_id: TypesNodeIdsSchema }))
    .output(NodesGetRepositoriesMeteringInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
    .input(
      z.object({
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: TypesDurationSchema.default('500ms').exactOptional(),
        snapshots: z.number().default(10).exactOptional(),
        threads: z.number().default(3).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        type: TypesThreadTypeSchema.default('cpu').exactOptional(),
        sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        ignore_idle_threads: z.boolean().default(true).exactOptional(),
        interval: TypesDurationSchema.default('500ms').exactOptional(),
        snapshots: z.number().default(10).exactOptional(),
        threads: z.number().default(3).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        type: TypesThreadTypeSchema.default('cpu').exactOptional(),
        sort: TypesThreadSortOrderSchema.default('total').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodes: t.procedure
    .input(
      z.object({
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesMetric: t.procedure
    .input(
      z.object({
        metric: NodesInfoNodesInfoMetricsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesInfoNodesInfoMetricsSchema,
        flat_settings: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesReloadSecureSettings: t.procedure
    .input(
      z.object({
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        secure_settings_password: TypesPasswordSchema.meta({
          description: 'The password for the Elasticsearch keystore.',
        }).exactOptional(),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        secure_settings_password: TypesPasswordSchema.meta({
          description: 'The password for the Elasticsearch keystore.',
        }).exactOptional(),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      z.object({
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      z.object({
        metric: NodesStatsNodeStatsMetricsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      z.object({
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        groups: z.boolean().exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: TypesNodeStatsLevelSchema.default('node').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(z.object({ timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      z.object({
        metric: NodesUsageNodesUsageMetricsSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      z.object({
        node_id: TypesNodeIdsSchema,
        metric: NodesUsageNodesUsageMetricsSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
