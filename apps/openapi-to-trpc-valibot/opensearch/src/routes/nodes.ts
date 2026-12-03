import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesInfoNodeInfoSchema),
          }),
        ]),
        v.description('The response containing node information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdOrMetric: t.procedure
    .input(
      v.object({
        node_id_or_metric: v.union([CommonNodeIdsSchema, v.array(NodesInfoMetricSchema)]),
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
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesInfoNodeInfoSchema),
          }),
        ]),
        v.description('The response containing node information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      v.object({
        metric: v.array(NodesInfoMetricSchema),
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
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesInfoNodeInfoSchema),
          }),
        ]),
        v.description('The response containing node information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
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
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      v.object({
        node_id: CommonNodeIdsSchema,
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        secure_settings_password: v.optional(CommonPasswordSchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        ]),
        v.description('The response containing secure settings reload results.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: CommonNodeIdsSchema,
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      v.object({
        metric: v.array(NodesStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      v.object({
        index_metric: v.array(NodesStatsIndexMetricSchema),
        metric: v.array(NodesStatsMetricSchema),
        node_id: CommonNodeIdsSchema,
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(
      v.object({
        node_id: CommonNodeIdsSchema,
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesUsageNodeUsageSchema),
          }),
        ]),
        v.description('The response containing node usage information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      v.object({
        metric: v.array(NodesUsageMetricSchema),
        node_id: CommonNodeIdsSchema,
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesUsageNodeUsageSchema),
          }),
        ]),
        v.description('The response containing node usage information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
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
  postNodesReloadSecureSettings: t.procedure
    .input(
      v.object({
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        secure_settings_password: v.optional(CommonPasswordSchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        ]),
        v.description('The response containing secure settings reload results.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      v.object({
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      v.object({
        metric: v.array(NodesStatsMetricSchema),
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      v.object({
        index_metric: v.array(NodesStatsIndexMetricSchema),
        metric: v.array(NodesStatsMetricSchema),
        completion_fields: v.optional(CommonFieldsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        groups: v.optional(v.array(v.string())),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        timeout: v.optional(CommonDurationSchema),
        types: v.optional(v.array(v.string())),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: v.optional(CommonNameSchema),
            nodes: v.record(v.string(), NodesStatsStatsSchema),
          }),
        ]),
        v.description('The response containing node statistics.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(
      v.object({
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesUsageNodeUsageSchema),
          }),
        ]),
        v.description('The response containing node usage information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(
      v.object({
        metric: v.array(NodesUsageMetricSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          NodesCommonNodesResponseBaseSchema,
          v.object({
            cluster_name: CommonNameSchema,
            nodes: v.record(v.string(), NodesUsageNodeUsageSchema),
          }),
        ]),
        v.description('The response containing node usage information.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotthreads: t.procedure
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
  getNodesHotthreads: t.procedure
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
})
