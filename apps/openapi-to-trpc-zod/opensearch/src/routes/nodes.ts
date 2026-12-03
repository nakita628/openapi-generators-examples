import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonLevelSchema,
  CommonNameSchema,
  CommonNodeIdsSchema,
  CommonPasswordSchema,
  CommonStringOrStringArraySchema,
  NodesCommonNodesResponseBaseSchema,
  NodesCommonSampleTypeSchema,
  NodesInfoMetricSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesStatsStatsSchema,
  NodesUsageMetricSchema,
  NodesUsageNodeUsageSchema,
} from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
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
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdOrMetric: t.procedure
    .input(
      z.object({
        node_id_or_metric: z.union([CommonNodeIdsSchema, z.array(NodesInfoMetricSchema)]),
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
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      z.object({
        metric: z.array(NodesInfoMetricSchema),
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
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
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
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        secure_settings_password: CommonPasswordSchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        )
        .meta({ description: 'The response containing secure settings reload results.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      z.object({
        metric: z.array(NodesStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      z.object({
        index_metric: z.array(NodesStatsIndexMetricSchema),
        metric: z.array(NodesStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      z.object({
        metric: z.array(NodesUsageMetricSchema),
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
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
  postNodesReloadSecureSettings: t.procedure
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        secure_settings_password: CommonPasswordSchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        )
        .meta({ description: 'The response containing secure settings reload results.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      z.object({
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      z.object({
        metric: z.array(NodesStatsMetricSchema),
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      z.object({
        index_metric: z.array(NodesStatsIndexMetricSchema),
        metric: z.array(NodesStatsMetricSchema),
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      z.object({
        metric: z.array(NodesUsageMetricSchema),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotthreads: t.procedure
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
  getNodesHotthreads: t.procedure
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
})
