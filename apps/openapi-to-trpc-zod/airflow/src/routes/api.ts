import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetAliasCollectionResponseSchema,
  AssetCollectionResponseSchema,
  AssetEventCollectionResponseSchema,
  AssetEventResponseSchema,
  AssetResponseSchema,
  AssetStateStoreCollectionResponseSchema,
  AssetStateStoreResponseSchema,
  AsyncConnectionTestResponseSchema,
  BackfillCollectionResponseSchema,
  BackfillDagRunCollectionResponseSchema,
  BackfillPostBodySchema,
  BackfillResponseSchema,
  BulkBodyBulkDAGBodySchema,
  BulkBodyConnectionBodySchema,
  BulkBodyPoolBodySchema,
  BulkBodyVariableBodySchema,
  BulkCreateActionBulkDAGRunBodySchema,
  BulkCreateActionBulkTaskInstanceBodySchema,
  BulkDAGRunBodySchema,
  BulkDeleteActionBulkDAGRunBodySchema,
  BulkDeleteActionBulkTaskInstanceBodySchema,
  BulkResponseSchema,
  BulkUpdateActionBulkDAGRunBodySchema,
  BulkUpdateActionBulkTaskInstanceBodySchema,
  ClearPartitionsResponseSchema,
  ClearTaskInstanceCollectionResponseSchema,
  CliLoginMetadataResponseSchema,
  ConfigSchema,
  ConnectionBodySchema,
  ConnectionCollectionResponseSchema,
  ConnectionResponseSchema,
  ConnectionTestQueuedResponseSchema,
  ConnectionTestRequestBodySchema,
  ConnectionTestResponseSchema,
  CreateAssetEventsBodySchema,
  DAGCollectionResponseSchema,
  DAGDetailsResponseSchema,
  DAGResponseSchema,
  DAGRunCollectionResponseSchema,
  DAGRunResponseSchema,
  DAGSourceResponseSchema,
  DAGTagCollectionResponseSchema,
  DAGVersionCollectionResponseSchema,
  DAGWarningCollectionResponseSchema,
  DagBundleCollectionResponseSchema,
  DagBundleDetailResponseSchema,
  DagBundleFileCollectionResponseSchema,
  DagRunMutableStatesSchema,
  DagRunStateSchema,
  DagSchedulingStateSchema,
  DagStatsCollectionResponseSchema,
  DagVersionDiffResponseSchema,
  DagVersionResponseSchema,
  DagWarningTypeSchema,
  DryRunBackfillCollectionResponseSchema,
  EventLogCollectionResponseSchema,
  EventLogResponseSchema,
  ExternalLogUrlResponseSchema,
  ExtraLinkCollectionResponseSchema,
  HITLDetailCollectionSchema,
  HITLDetailHistorySchema,
  HITLDetailResponseSchema,
  HITLDetailSchema,
  HealthInfoResponseSchema,
  ImportErrorCollectionResponseSchema,
  ImportErrorResponseSchema,
  JobCollectionResponseSchema,
  JsonValueSchema,
  PluginCollectionResponseSchema,
  PluginImportErrorCollectionResponseSchema,
  PoolBodySchema,
  PoolCollectionResponseSchema,
  PoolResponseSchema,
  ProviderCollectionResponseSchema,
  ProviderDetailsResponseSchema,
  QueuedEventCollectionResponseSchema,
  QueuedEventResponseSchema,
  TaskCollectionResponseSchema,
  TaskDependencyCollectionResponseSchema,
  TaskInstanceCollectionResponseSchema,
  TaskInstanceHistoryCollectionResponseSchema,
  TaskInstanceHistoryResponseSchema,
  TaskInstanceResponseSchema,
  TaskInstanceStateSchema,
  TaskInstancesLogResponseSchema,
  TaskResponseSchema,
  TaskStateStoreCollectionResponseSchema,
  TaskStateStoreResponseSchema,
  TriggerCollectionResponseSchema,
  TriggerDetailResponseSchema,
  TriggerKindSchema,
  TriggerStatusSchema,
  VariableBodySchema,
  VariableCollectionResponseSchema,
  VariableResponseSchema,
  VersionInfoSchema,
  XComCollectionResponseSchema,
  XComResponseNativeSchema,
  XComResponseStringSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Assets: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri: z
          .array(z.string())
          .meta({
            description:
              'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
          })
          .exactOptional(),
        uri_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_ids: z.array(z.string()).exactOptional(),
        trigger_id: z
          .union([z.int(), z.null()])
          .meta({ description: "Return only the assets this trigger's watchers watch." })
          .exactOptional(),
        only_active: z.boolean().default(true).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
          })
          .exactOptional(),
      }),
    )
    .output(AssetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliases: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
          })
          .exactOptional(),
      }),
    )
    .output(AssetAliasCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliasesAssetAliasId: t.procedure
    .input(z.object({ asset_alias_id: z.int() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsEvents: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['timestamp'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
          })
          .exactOptional(),
        asset_id: z.union([z.int(), z.null()]).exactOptional(),
        trigger_id: z
          .union([z.int(), z.null()])
          .meta({
            description: "Return only the events of the assets this trigger's watchers watch.",
          })
          .exactOptional(),
        source_dag_id: z.union([z.string(), z.null()]).exactOptional(),
        source_task_id: z.union([z.string(), z.null()]).exactOptional(),
        source_task_instance_id: z.union([z.uuid(), z.null()]).exactOptional(),
        source_run_id: z.union([z.string(), z.null()]).exactOptional(),
        source_map_index: z.union([z.int(), z.null()]).exactOptional(),
        partition_key: z.union([z.string(), z.null()]).exactOptional(),
        partition_key_regexp_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter results by matching this regular expression against the field value.',
          })
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        extra: z
          .array(z.string())
          .meta({
            description:
              'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
          })
          .exactOptional(),
        timestamp_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        timestamp_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        timestamp_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        timestamp_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(AssetEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsEvents: t.procedure
    .input(CreateAssetEventsBodySchema)
    .output(AssetEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsAssetIdMaterialize: t.procedure
    .input(
      z.object({
        asset_id: z.int(),
        dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
        data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        conf: z.union([z.any(), z.null()]).exactOptional(),
        note: z.union([z.string(), z.null()]).exactOptional(),
        partition_key: z.union([z.string(), z.null()]).exactOptional(),
        bundle_version: z.union([z.string(), z.null()]).exactOptional(),
        drain_dag: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
          })
          .exactOptional(),
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(z.object({ asset_id: z.int(), before: z.union([z.string(), z.null()]).exactOptional() }))
    .output(QueuedEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(
      z.object({
        asset_id: z.int(),
        before: z.union([z.string(), z.null()]).exactOptional(),
        partition_key: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetId: t.procedure
    .input(z.object({ asset_id: z.int() }))
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(
      z.object({ dag_id: z.string(), before: z.union([z.string(), z.null()]).exactOptional() }),
    )
    .output(QueuedEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        before: z.union([z.string(), z.null()]).exactOptional(),
        partition_key: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        asset_id: z.int(),
        before: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(QueuedEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        asset_id: z.int(),
        before: z.union([z.string(), z.null()]).exactOptional(),
        partition_key: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Backfills: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
          })
          .exactOptional(),
      }),
    )
    .output(BackfillCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Backfills: t.procedure
    .input(BackfillPostBodySchema)
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillId: t.procedure
    .input(z.object({ backfill_id: z.int().min(0) }))
    .output(BackfillResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillIdDagRuns: t.procedure
    .input(
      z.object({
        backfill_id: z.int().min(0),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['sort_ordinal'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
          })
          .exactOptional(),
      }),
    )
    .output(BackfillDagRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdPause: t.procedure
    .input(z.object({ backfill_id: z.int().min(0) }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdUnpause: t.procedure
    .input(z.object({ backfill_id: z.int().min(0) }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdCancel: t.procedure
    .input(z.object({ backfill_id: z.int().min(0) }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BackfillsDryRun: t.procedure
    .input(BackfillPostBodySchema)
    .output(DryRunBackfillCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsConnectionId: t.procedure
    .input(z.object({ connection_id: z.string() }))
    .output(ConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ConnectionsConnectionId: t.procedure
    .input(z.object({ connection_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connection_id: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        conn_type: z.string(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        host: z.union([z.string(), z.null()]).exactOptional(),
        login: z.union([z.string(), z.null()]).exactOptional(),
        schema: z.union([z.string(), z.null()]).exactOptional(),
        port: z.union([z.int(), z.null()]).exactOptional(),
        password: z.union([z.string(), z.null()]).exactOptional(),
        extra: z.union([z.string(), z.null()]).exactOptional(),
        team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
      }),
    )
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsEnqueueTest: t.procedure
    .output(AsyncConnectionTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsEnqueueTest: t.procedure
    .input(ConnectionTestRequestBodySchema)
    .output(ConnectionTestQueuedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Connections: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
          })
          .exactOptional(),
        connection_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        connection_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(ConnectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Connections: t.procedure
    .input(ConnectionBodySchema)
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Connections: t.procedure
    .input(BulkBodyConnectionBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsTest: t.procedure
    .input(ConnectionBodySchema)
    .output(ConnectionTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsDefaults: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(DAGRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        state: z.union([DagRunMutableStatesSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRuns: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        partition_date_gte: z
          .union([z.iso.date(), z.null()])
          .meta({
            description:
              "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
          })
          .exactOptional(),
        partition_date_lte: z
          .union([z.iso.date(), z.null()])
          .meta({
            description:
              "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        duration_gte: z.union([z.number(), z.null()]).exactOptional(),
        duration_gt: z.union([z.number(), z.null()]).exactOptional(),
        duration_lte: z.union([z.number(), z.null()]).exactOptional(),
        duration_lt: z.union([z.number(), z.null()]).exactOptional(),
        updated_at_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        conf_contains: z.string().exactOptional(),
        run_type: z.array(z.string()).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        dag_version: z.array(z.int()).exactOptional(),
        bundle_version: z.union([z.string(), z.null()]).exactOptional(),
        teams: z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        tags_match_mode: z.union([z.enum(['any', 'all']), z.null()]).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        consuming_asset_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
          })
          .exactOptional(),
      }),
    )
    .output(DAGRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRuns: t.procedure
    .input(
      z.object({
        dag_id: z.any(),
        dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
        data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
        run_after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        conf: z.union([z.any(), z.null()]).exactOptional(),
        note: z.union([z.string(), z.null()]).exactOptional(),
        partition_key: z.union([z.string(), z.null()]).exactOptional(),
        bundle_version: z.union([z.string(), z.null()]).exactOptional(),
        drain_dag: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
          })
          .exactOptional(),
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRuns: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        actions: z.array(
          z.xor([
            BulkCreateActionBulkDAGRunBodySchema,
            BulkUpdateActionBulkDAGRunBodySchema,
            BulkDeleteActionBulkDAGRunBodySchema,
          ]),
        ),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(AssetEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdClear: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        dry_run: z.boolean().default(true).exactOptional(),
        only_failed: z.boolean().default(false).exactOptional(),
        only_new: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
          })
          .exactOptional(),
        run_on_latest_version: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
          })
          .exactOptional(),
        keep_task_state: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
          })
          .exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
      }),
    )
    .output(z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdWait: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        interval: z
          .number()
          .gt(0)
          .meta({ description: 'Seconds to wait between dag run state checks' }),
        result: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsList: t.procedure
    .input(
      z.object({
        dag_id: z.literal('~'),
        order_by: z.union([z.string(), z.null()]).exactOptional(),
        page_offset: z.int().min(0).default(0).exactOptional(),
        page_limit: z.int().min(0).default(100).exactOptional(),
        dag_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
        states: z
          .union([z.array(z.union([DagRunStateSchema, z.null()])), z.null()])
          .exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        duration_gte: z.union([z.number(), z.null()]).exactOptional(),
        duration_gt: z.union([z.number(), z.null()]).exactOptional(),
        duration_lte: z.union([z.number(), z.null()]).exactOptional(),
        duration_lt: z.union([z.number(), z.null()]).exactOptional(),
        conf_contains: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(DAGRunCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearDagRuns: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        partition_key: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
          })
          .exactOptional(),
        partition_date_start: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          })
          .exactOptional(),
        partition_date_end: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          })
          .exactOptional(),
        dry_run: z.boolean().default(true).exactOptional(),
        only_failed: z.boolean().default(false).exactOptional(),
        only_new: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
          })
          .exactOptional(),
        run_on_latest_version: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
          })
          .exactOptional(),
        keep_task_state: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
          })
          .exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        dag_runs: z.array(BulkDAGRunBodySchema).exactOptional(),
      }),
    )
    .output(z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearPartitions: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        partition_key: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
          })
          .exactOptional(),
        partition_date_start: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          })
          .exactOptional(),
        partition_date_end: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          })
          .exactOptional(),
        run_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
          })
          .exactOptional(),
        clear_task_instances: z
          .boolean()
          .default(false)
          .meta({ description: 'Also clear task instances on the matched runs.' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .default(true)
          .meta({ description: 'If True, compute counts without writing any changes.' })
          .exactOptional(),
      }),
    )
    .output(ClearPartitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagSourcesDagId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        version_number: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(DAGSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundles: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
          })
          .exactOptional(),
      }),
    )
    .output(DagBundleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleName: t.procedure
    .input(z.object({ bundle_name: z.string() }))
    .output(DagBundleDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleNameFiles: t.procedure
    .input(
      z.object({
        bundle_name: z.string(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(DagBundleFileCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagStats: t.procedure
    .input(z.object({ dag_ids: z.array(z.string()).exactOptional() }))
    .output(DagStatsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Config: t.procedure
    .input(z.object({ section: z.union([z.string(), z.null()]).exactOptional() }))
    .output(ConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConfigSectionSectionOptionOption: t.procedure
    .input(z.object({ section: z.string(), option: z.string() }))
    .output(ConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagWarnings: t.procedure
    .input(
      z.object({
        dag_id: z.union([z.string(), z.null()]).exactOptional(),
        warning_type: z
          .union([
            DagWarningTypeSchema,
            z
              .string()
              .regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
              .max(50),
            z.null(),
          ])
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
          })
          .exactOptional(),
      }),
    )
    .output(DAGWarningCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dags: t.procedure
    .input(
      z.object({
        is_scheduled: z
          .union([z.boolean(), z.null()])
          .meta({
            description: 'Filter Dags by whether their timetable can create scheduled runs.',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        tags_match_mode: z.union([z.enum(['any', 'all']), z.null()]).exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.boolean().default(true).exactOptional(),
        paused: z.union([z.boolean(), z.null()]).exactOptional(),
        has_import_errors: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
          })
          .exactOptional(),
        last_dag_run_state: z.union([DagRunStateSchema, z.null()]).exactOptional(),
        bundle_name: z.union([z.string(), z.null()]).exactOptional(),
        bundle_version: z.union([z.string(), z.null()]).exactOptional(),
        has_asset_schedule: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter Dags with asset-based scheduling' })
          .exactOptional(),
        asset_dependency: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter Dags by asset dependency (name or URI)' })
          .exactOptional(),
        dag_run_start_date_gte: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .exactOptional(),
        dag_run_start_date_gt: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .exactOptional(),
        dag_run_start_date_lte: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .exactOptional(),
        dag_run_start_date_lt: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .exactOptional(),
        dag_run_end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        dag_run_end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        dag_run_end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        dag_run_end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        dag_run_state: z.array(z.string()).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
          })
          .exactOptional(),
        is_favorite: z.union([z.boolean(), z.null()]).exactOptional(),
        timetable_type: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DAGCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Dags: t.procedure
    .input(
      z.object({
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        tags_match_mode: z.union([z.enum(['any', 'all']), z.null()]).exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.boolean().default(true).exactOptional(),
        paused: z.union([z.boolean(), z.null()]).exactOptional(),
        is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
        scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(DAGCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagId: t.procedure
    .input(z.object({ dag_id: z.string() }))
    .output(DAGResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagId: t.procedure
    .input(z.object({ dag_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
        scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(DAGResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDetails: t.procedure
    .input(z.object({ dag_id: z.string() }))
    .output(DAGDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsBulk: t.procedure
    .input(BulkBodyBulkDAGBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdFavorite: t.procedure.input(z.object({ dag_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2DagsDagIdUnfavorite: t.procedure.input(z.object({ dag_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2EventLogsEventLogId: t.procedure
    .input(z.object({ event_log_id: z.int() }))
    .output(EventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EventLogs: t.procedure
    .input(
      z.object({
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
          })
          .exactOptional(),
        dag_id: z.union([z.string(), z.null()]).exactOptional(),
        task_id: z.union([z.string(), z.null()]).exactOptional(),
        task_instance_id: z.union([z.uuid(), z.null()]).exactOptional(),
        run_id: z.union([z.string(), z.null()]).exactOptional(),
        map_index: z.union([z.int(), z.null()]).exactOptional(),
        try_number: z.union([z.int(), z.null()]).exactOptional(),
        owner: z.union([z.string(), z.null()]).exactOptional(),
        event: z.union([z.string(), z.null()]).exactOptional(),
        excluded_events: z.union([z.array(z.string()), z.null()]).exactOptional(),
        included_events: z.union([z.array(z.string()), z.null()]).exactOptional(),
        before: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        teams: z.array(z.string()).exactOptional(),
      }),
    )
    .output(EventLogCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        try_number: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(ExtraLinkCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrorsImportErrorId: t.procedure
    .input(z.object({ import_error_id: z.int() }))
    .output(ImportErrorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrors: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
          })
          .exactOptional(),
        filename_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Exact filename match. Returns only the import error for this specific file path.',
          })
          .exactOptional(),
        bundle_name: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Exact bundle name match. Returns only import errors from this specific bundle.',
          })
          .exactOptional(),
      }),
    )
    .output(ImportErrorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      z.object({
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
          })
          .exactOptional(),
        job_state: z.union([z.string(), z.null()]).exactOptional(),
        dag_id: z.union([z.string(), z.null()]).exactOptional(),
        job_type: z.union([z.string(), z.null()]).exactOptional(),
        hostname: z.union([z.string(), z.null()]).exactOptional(),
        executor_class: z.union([z.string(), z.null()]).exactOptional(),
        teams: z.array(z.string()).exactOptional(),
        is_alive: z.union([z.boolean(), z.null()]).exactOptional(),
      }),
    )
    .output(JobCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Plugins: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(PluginCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PluginsImportErrors: t.procedure
    .output(PluginImportErrorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PoolsPoolName: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(PoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PoolsPoolName: t.procedure.input(z.object({ pool_name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2PoolsPoolName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        pool: z.union([z.string(), z.null()]).exactOptional(),
        slots: z
          .union([
            z.int().min(-1).meta({ description: 'Number of slots. Use -1 for unlimited.' }),
            z.null(),
          ])
          .exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        include_deferred: z.union([z.boolean(), z.null()]).exactOptional(),
        team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
      }),
    )
    .output(PoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pools: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
          })
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(PoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Pools: t.procedure
    .input(PoolBodySchema)
    .output(PoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Pools: t.procedure
    .input(BulkBodyPoolBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Providers: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(ProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProvidersProviderName: t.procedure
    .input(z.object({ provider_name: z.string() }))
    .output(ProviderDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStore: t.procedure
    .input(
      z.object({
        asset_id: z.int(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(AssetStateStoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStore: t.procedure
    .input(z.object({ asset_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(z.object({ key: z.string(), asset_id: z.int() }))
    .output(AssetStateStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(z.object({ key: z.string(), asset_id: z.int(), value: JsonValueSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(z.object({ key: z.string(), asset_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        include_reserved: z
          .boolean()
          .default(false)
          .meta({ description: 'Include keys starting with ``__airflow_``, which Airflow writes.' })
          .exactOptional(),
      }),
    )
    .output(TaskStateStoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().min(-1).default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        all_map_indices: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskStateStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        value: JsonValueSchema,
        expires_at: z
          .union([z.iso.datetime({ offset: true }), z.literal('default'), z.null()])
          .default('default')
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        value: JsonValueSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        deserialize: z.boolean().default(false).exactOptional(),
        stringify: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.union([XComResponseNativeSchema, XComResponseStringSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
        value: z.any(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(XComResponseNativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        xcom_key: z.union([z.string(), z.null()]).exactOptional(),
        map_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        exclude_internal_keys: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        xcom_key_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        xcom_key_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index_filter: z.union([z.int(), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        teams: z.array(z.string()).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
          })
          .exactOptional(),
      }),
    )
    .output(XComCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        key: z.string(),
        value: z.any(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(XComResponseNativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.union([z.int(), z.null()]).exactOptional(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        duration_gte: z.union([z.number(), z.null()]).exactOptional(),
        duration_gt: z.union([z.number(), z.null()]).exactOptional(),
        duration_lte: z.union([z.number(), z.null()]).exactOptional(),
        duration_lt: z.union([z.number(), z.null()]).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        pool: z.array(z.string()).exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z.array(z.string()).exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z.array(z.string()).exactOptional(),
        version_number: z.array(z.int()).exactOptional(),
        try_number: z.array(z.int()).exactOptional(),
        operator: z.array(z.string()).exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z.array(z.int()).exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskDependencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskDependencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.union([z.int(), z.null()]),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        loop_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Task group id of a loop; matches every instance it produced.' })
          .exactOptional(),
        iteration: z
          .union([z.int().min(1), z.null()])
          .meta({
            description:
              'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        task_id: z.union([z.string(), z.null()]).exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        updated_at_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        duration_gte: z.union([z.number(), z.null()]).exactOptional(),
        duration_gt: z.union([z.number(), z.null()]).exactOptional(),
        duration_lte: z.union([z.number(), z.null()]).exactOptional(),
        duration_lt: z.union([z.number(), z.null()]).exactOptional(),
        task_display_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_display_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_group_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter by exact task group ID. Returns all tasks within the specified task group.',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        state: z.array(z.string()).exactOptional(),
        pool: z.array(z.string()).exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z.array(z.string()).exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z.array(z.string()).exactOptional(),
        version_number: z.array(z.int()).exactOptional(),
        teams: z.array(z.string()).exactOptional(),
        try_number: z.array(z.int()).exactOptional(),
        operator: z.array(z.string()).exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z.array(z.int()).exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        actions: z.array(
          z.xor([
            BulkCreateActionBulkTaskInstanceBodySchema,
            BulkUpdateActionBulkTaskInstanceBodySchema,
            BulkDeleteActionBulkTaskInstanceBodySchema,
          ]),
        ),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList: t.procedure
    .input(
      z.object({
        dag_id: z.literal('~'),
        dag_run_id: z.literal('~'),
        dag_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
        dag_run_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
        task_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
        state: z
          .union([z.array(z.union([TaskInstanceStateSchema, z.null()])), z.null()])
          .exactOptional(),
        run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        duration_gte: z.union([z.number(), z.null()]).exactOptional(),
        duration_gt: z.union([z.number(), z.null()]).exactOptional(),
        duration_lte: z.union([z.number(), z.null()]).exactOptional(),
        duration_lt: z.union([z.number(), z.null()]).exactOptional(),
        pool: z.union([z.array(z.string()), z.null()]).exactOptional(),
        queue: z.union([z.array(z.string()), z.null()]).exactOptional(),
        executor: z.union([z.array(z.string()), z.null()]).exactOptional(),
        page_offset: z.int().min(0).default(0).exactOptional(),
        page_limit: z.int().min(0).default(100).exactOptional(),
        order_by: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.int(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.int(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearTaskInstances: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dry_run: z.boolean().default(true).exactOptional(),
        start_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        end_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        only_failed: z.boolean().default(true).exactOptional(),
        only_running: z.boolean().default(false).exactOptional(),
        reset_dag_runs: z.boolean().default(true).exactOptional(),
        task_ids: z
          .union([z.array(z.union([z.string(), z.tuple([z.string(), z.int()])])), z.null()])
          .meta({
            description:
              'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
          })
          .exactOptional(),
        task_group_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
          })
          .exactOptional(),
        task_instance_ids: z
          .union([z.array(z.uuid()).min(1), z.null()])
          .meta({
            description:
              'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
          })
          .exactOptional(),
        whole_expansion_ids: z
          .array(z.uuid())
          .meta({
            description: 'Selected execution IDs whose entire mapped expansion should be cleared.',
          })
          .exactOptional(),
        include_later_loop_iterations: z
          .boolean()
          .default(true)
          .meta({ description: 'Clear later iterations when the selection includes a loop gate.' })
          .exactOptional(),
        dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_dependent_dags: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
          })
          .exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
        run_on_latest_version: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
          })
          .exactOptional(),
        prevent_running_task: z.boolean().default(false).exactOptional(),
        keep_task_state: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
          })
          .exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        group_id: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        group_id: z.string(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.union([z.int(), z.null()]),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.union([z.int(), z.null()]).exactOptional(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasks: t.procedure
    .input(
      z.object({ dag_id: z.string(), order_by: z.string().default('task_id').exactOptional() }),
    )
    .output(TaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasksTaskId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.any(),
        version_number: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
          })
          .exactOptional(),
        kind: z
          .array(TriggerKindSchema)
          .meta({ description: 'Return only triggers of these kinds.' })
          .exactOptional(),
        status: z
          .array(TriggerStatusSchema)
          .meta({ description: 'Return only triggers with one of these statuses.' })
          .exactOptional(),
        triggerer_hostname: z
          .union([z.string(), z.null()])
          .meta({ description: 'Return only the triggers assigned to the triggerer on this host.' })
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Return only the triggers of this Dag's task instances and callbacks.",
          })
          .exactOptional(),
        asset_id: z
          .union([z.int(), z.null()])
          .meta({ description: "Return only the triggers of this asset's watchers." })
          .exactOptional(),
        scheduled_dag_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
          })
          .exactOptional(),
        teams: z
          .array(z.string())
          .meta({ description: 'Return only the triggers of these teams.' })
          .exactOptional(),
      }),
    )
    .output(TriggerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(z.object({ trigger_id: z.int() }))
    .output(TriggerDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VariablesVariableKey: t.procedure
    .input(z.object({ variable_key: z.string() }))
    .output(VariableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VariablesVariableKey: t.procedure
    .input(z.object({ variable_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2VariablesVariableKey: t.procedure
    .input(
      z.object({
        variable_key: z.string(),
        update_mask: z.union([z.array(z.string()), z.null()]).exactOptional(),
        key: z.string().regex(/\S/).max(250),
        value: JsonValueSchema,
        description: z.union([z.string(), z.null()]).exactOptional(),
        team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
      }),
    )
    .output(VariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Variables: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
          })
          .exactOptional(),
        variable_key_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        variable_key_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(VariableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Variables: t.procedure
    .input(VariableBodySchema)
    .output(VariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Variables: t.procedure
    .input(BulkBodyVariableBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.int().min(0),
        full_content: z.boolean().default(false).exactOptional(),
        token: z.union([z.string(), z.null()]).exactOptional(),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(TaskInstancesLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.int().gt(0),
        map_index: z.int().default(-1).exactOptional(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
      }),
    )
    .output(ExternalLogUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ParseDagFileFileToken: t.procedure
    .input(z.object({ file_token: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagTags: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
          })
          .exactOptional(),
        tag_name_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        tag_name_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(DAGTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsDiff: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        base_version_number: z.int().gt(0).meta({ description: 'Version to compare from.' }),
        target_version_number: z.int().gt(0).meta({ description: 'Version to compare to.' }),
        max_changes: z
          .int()
          .gt(0)
          .max(5000)
          .default(500)
          .meta({
            description:
              'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
          })
          .exactOptional(),
      }),
    )
    .output(DagVersionDiffResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsVersionNumber: t.procedure
    .input(z.object({ dag_id: z.string(), version_number: z.int() }))
    .output(DagVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersions: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        version_number: z.int().exactOptional(),
        bundle_name: z.string().exactOptional(),
        bundle_version: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
          })
          .exactOptional(),
      }),
    )
    .output(DAGVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(HITLDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
        chosen_options: z.array(z.string()).min(1),
        params_input: z.any().exactOptional(),
        request_created_at: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
          })
          .exactOptional(),
      }),
    )
    .output(HITLDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        try_number: z.union([z.int(), z.null()]),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(HITLDetailHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetails: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        region_id: z.union([z.uuid(), z.null()]).exactOptional(),
        region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
        limit: z.int().min(0).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z
          .array(z.string())
          .default(['ti_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id: z.union([z.string(), z.null()]).exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z.union([z.int(), z.null()]).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        teams: z.array(z.string()).exactOptional(),
        response_received: z.union([z.boolean(), z.null()]).exactOptional(),
        responded_by_user_id: z.array(z.string()).exactOptional(),
        responded_by_user_name: z.array(z.string()).exactOptional(),
        subject_search: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        body_search: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        created_at_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        created_at_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        created_at_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        created_at_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(HITLDetailCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MonitorHealth: t.procedure.output(HealthInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Version: t.procedure.output(VersionInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthLogin: t.procedure
    .input(z.object({ next: z.union([z.string(), z.null()]).exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthCliMetadata: t.procedure.output(CliLoginMetadataResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthLogout: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
