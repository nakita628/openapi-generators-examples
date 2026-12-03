import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiV2Assets: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets',
      tags: ['Asset'],
      summary: 'Get Assets',
      description: 'Get assets.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
          })
          .exactOptional(),
        uri_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        uri_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        trigger_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: "Return only the assets this trigger's watchers watch." })
              .nullable(),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
          })
          .exactOptional(),
      }),
    )
    .output(AssetCollectionResponseSchema),
  getApiV2AssetsAliases: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/aliases',
      tags: ['Asset'],
      summary: 'Get Asset Aliases',
      description: 'Get asset aliases.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
          })
          .exactOptional(),
      }),
    )
    .output(AssetAliasCollectionResponseSchema),
  getApiV2AssetsAliasesAssetAliasId: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/aliases/{asset_alias_id}',
      tags: ['Asset'],
      summary: 'Get Asset Alias',
      description: 'Get an asset alias.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_alias_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.any()),
  getApiV2AssetsEvents: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/events',
      tags: ['Asset'],
      summary: 'Get Asset Events',
      description: 'Get asset events.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['timestamp'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
          })
          .exactOptional(),
        asset_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        trigger_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: "Return only the events of the assets this trigger's watchers watch.",
              })
              .nullable(),
          )
          .exactOptional(),
        source_dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_task_instance_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        source_map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key_regexp_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter results by matching this regular expression against the field value.',
          })
          .exactOptional(),
        name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        extra: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
          })
          .exactOptional(),
        timestamp_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        timestamp_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    )
    .output(AssetEventCollectionResponseSchema),
  postApiV2AssetsEvents: oc
    .route({
      method: 'POST',
      path: '/api/v2/assets/events',
      tags: ['Asset'],
      summary: 'Create Asset Event',
      description: 'Create asset events.',
      successDescription: 'Successful Response',
    })
    .input(CreateAssetEventsBodySchema)
    .output(AssetEventResponseSchema),
  postApiV2AssetsAssetIdMaterialize: oc
    .route({
      method: 'POST',
      path: '/api/v2/assets/{asset_id}/materialize',
      tags: ['Asset'],
      summary: 'Materialize Asset',
      description: 'Materialize an asset by triggering a Dag run that produces it.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(DAGRunResponseSchema),
  getApiV2AssetsAssetIdQueuedEvents: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/{asset_id}/queuedEvents',
      tags: ['Asset'],
      summary: 'Get Asset Queued Events',
      description: 'Get queued asset events for an asset.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(QueuedEventCollectionResponseSchema),
  deleteApiV2AssetsAssetIdQueuedEvents: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/assets/{asset_id}/queuedEvents',
      tags: ['Asset'],
      summary: 'Delete Asset Queued Events',
      description: 'Delete queued asset events for an asset.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
  getApiV2AssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/{asset_id}',
      tags: ['Asset'],
      summary: 'Get Asset',
      description: 'Get an asset.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AssetResponseSchema),
  getApiV2DagsDagIdAssetsQueuedEvents: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/assets/queuedEvents',
      tags: ['Asset'],
      summary: 'Get Dag Asset Queued Events',
      description: 'Get queued asset events for a Dag.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(QueuedEventCollectionResponseSchema),
  deleteApiV2DagsDagIdAssetsQueuedEvents: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/assets/queuedEvents',
      tags: ['Asset'],
      summary: 'Delete Dag Asset Queued Events',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
  getApiV2DagsDagIdAssetsAssetIdQueuedEvents: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents',
      tags: ['Asset'],
      summary: 'Get Dag Asset Queued Event',
      description: 'Get a queued asset event for a Dag.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(QueuedEventResponseSchema),
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents',
      tags: ['Asset'],
      summary: 'Delete Dag Asset Queued Event',
      description: 'Delete a queued asset event for a Dag.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        before: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        partition_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
          })
          .exactOptional(),
      }),
    ),
  getApiV2Backfills: oc
    .route({
      method: 'GET',
      path: '/api/v2/backfills',
      tags: ['Backfill'],
      summary: 'List Backfills',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
          })
          .exactOptional(),
      }),
    )
    .output(BackfillCollectionResponseSchema),
  postApiV2Backfills: oc
    .route({
      method: 'POST',
      path: '/api/v2/backfills',
      tags: ['Backfill'],
      summary: 'Create Backfill',
      successDescription: 'Successful Response',
    })
    .input(BackfillPostBodySchema)
    .output(BackfillResponseSchema),
  getApiV2BackfillsBackfillId: oc
    .route({
      method: 'GET',
      path: '/api/v2/backfills/{backfill_id}',
      tags: ['Backfill'],
      summary: 'Get Backfill',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    )
    .output(BackfillResponseSchema),
  getApiV2BackfillsBackfillIdDagRuns: oc
    .route({
      method: 'GET',
      path: '/api/v2/backfills/{backfill_id}/dag_runs',
      tags: ['Backfill'],
      summary: 'List Backfill Dag Runs',
      description: 'List Dag runs associated with a backfill, including skipped slots.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['sort_ordinal'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
          })
          .exactOptional(),
      }),
    )
    .output(BackfillDagRunCollectionResponseSchema),
  putApiV2BackfillsBackfillIdPause: oc
    .route({
      method: 'PUT',
      path: '/api/v2/backfills/{backfill_id}/pause',
      tags: ['Backfill'],
      summary: 'Pause Backfill',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    )
    .output(BackfillResponseSchema),
  putApiV2BackfillsBackfillIdUnpause: oc
    .route({
      method: 'PUT',
      path: '/api/v2/backfills/{backfill_id}/unpause',
      tags: ['Backfill'],
      summary: 'Unpause Backfill',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    )
    .output(BackfillResponseSchema),
  putApiV2BackfillsBackfillIdCancel: oc
    .route({
      method: 'PUT',
      path: '/api/v2/backfills/{backfill_id}/cancel',
      tags: ['Backfill'],
      summary: 'Cancel Backfill',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        backfill_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    )
    .output(BackfillResponseSchema),
  postApiV2BackfillsDryRun: oc
    .route({
      method: 'POST',
      path: '/api/v2/backfills/dry_run',
      tags: ['Backfill'],
      summary: 'Create Backfill Dry Run',
      successDescription: 'Successful Response',
    })
    .input(BackfillPostBodySchema)
    .output(DryRunBackfillCollectionResponseSchema),
  getApiV2ConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/api/v2/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Get Connection',
      description: 'Get a connection entry.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ connection_id: z.string() }))
    .output(ConnectionResponseSchema),
  deleteApiV2ConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Delete Connection',
      description: 'Delete a connection entry.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ connection_id: z.string() })),
  patchApiV2ConnectionsConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Patch Connection',
      description: 'Update a connection entry.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        connection_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .output(ConnectionResponseSchema),
  getApiV2ConnectionsEnqueueTest: oc
    .route({
      method: 'GET',
      path: '/api/v2/connections/enqueue-test',
      tags: ['Connection'],
      summary: 'Get Connection Test',
      description:
        'Poll for the status of an enqueued connection test by its token (passed as a header).',
      successDescription: 'Successful Response',
    })
    .output(AsyncConnectionTestResponseSchema),
  postApiV2ConnectionsEnqueueTest: oc
    .route({
      method: 'POST',
      path: '/api/v2/connections/enqueue-test',
      tags: ['Connection'],
      summary: 'Enqueue Connection Test',
      description:
        'Enqueue a connection test for deferred execution on a worker; returns a polling token.',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(ConnectionTestRequestBodySchema)
    .output(ConnectionTestQueuedResponseSchema),
  getApiV2Connections: oc
    .route({
      method: 'GET',
      path: '/api/v2/connections',
      tags: ['Connection'],
      summary: 'Get Connections',
      description: 'Get all connection entries.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
          })
          .exactOptional(),
        connection_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        connection_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(ConnectionCollectionResponseSchema),
  postApiV2Connections: oc
    .route({
      method: 'POST',
      path: '/api/v2/connections',
      tags: ['Connection'],
      summary: 'Post Connection',
      description: 'Create connection entry.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(ConnectionBodySchema)
    .output(ConnectionResponseSchema),
  patchApiV2Connections: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/connections',
      tags: ['Connection'],
      summary: 'Bulk Connections',
      description: 'Bulk create, update, and delete connections.',
      successDescription: 'Successful Response',
    })
    .input(BulkBodyConnectionBodySchema)
    .output(BulkResponseSchema),
  postApiV2ConnectionsTest: oc
    .route({
      method: 'POST',
      path: '/api/v2/connections/test',
      tags: ['Connection'],
      summary: 'Test Connection',
      description:
        'Test an API connection.\n\nThis method first creates an in-memory transient conn_id & exports that to an env var,\nas some hook classes tries to find out the `conn` from their __init__ method & errors out if not found.\nIt also deletes the conn id env connection after the test.',
      successDescription: 'Successful Response',
    })
    .input(ConnectionBodySchema)
    .output(ConnectionTestResponseSchema),
  postApiV2ConnectionsDefaults: oc.route({
    method: 'POST',
    path: '/api/v2/connections/defaults',
    tags: ['Connection'],
    summary: 'Create Default Connections',
    description: 'Create default connections.',
    successStatus: 204,
    successDescription: 'Successful Response',
  }),
  getApiV2DagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DagRun'],
      summary: 'Get Dag Run',
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(DAGRunResponseSchema),
  deleteApiV2DagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DagRun'],
      summary: 'Delete Dag Run',
      description: 'Delete a Dag Run entry.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() })),
  patchApiV2DagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DagRun'],
      summary: 'Patch Dag Run',
      description: 'Modify a Dag Run.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        state: z.union([DagRunMutableStatesSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
      }),
    )
    .output(DAGRunResponseSchema),
  getApiV2DagsDagIdDagRuns: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns',
      tags: ['DagRun'],
      summary: 'Get Dag Runs',
      description:
        'Get all Dag Runs.\n\nThis endpoint allows specifying `~` as the dag_id to retrieve Dag Runs for all Dags.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many runs match).\n``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is ``null``\non the first page.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        partition_date_gte: z
          .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
          })
          .exactOptional(),
        partition_date_lte: z
          .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        conf_contains: z.string().exactOptional(),
        run_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_version: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        triggering_user_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        partition_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        consuming_asset_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
          })
          .exactOptional(),
      }),
    )
    .output(DAGRunCollectionResponseSchema),
  postApiV2DagsDagIdDagRuns: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/dagRuns',
      tags: ['DagRun'],
      summary: 'Trigger Dag Run',
      description: 'Trigger a Dag.',
      successDescription: 'Successful Response',
    })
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
    .output(DAGRunResponseSchema),
  patchApiV2DagsDagIdDagRuns: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns',
      tags: ['DagRun'],
      summary: 'Bulk Dag Runs',
      description: 'Bulk update or delete Dag Runs.',
      successDescription: 'Successful Response',
    })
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
    .output(BulkResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamAssetEvents',
      tags: ['DagRun'],
      summary: 'Get Upstream Asset Events',
      description: 'If dag run is asset-triggered, return the asset events that triggered it.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(AssetEventCollectionResponseSchema),
  postApiV2DagsDagIdDagRunsDagRunIdClear: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/clear',
      tags: ['DagRun'],
      summary: 'Clear Dag Run',
      successDescription: 'Successful Response',
    })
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
    .output(z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema])),
  getApiV2DagsDagIdDagRunsDagRunIdWait: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/wait',
      tags: ['DagRun', 'experimental'],
      summary:
        'Experimental: Wait for a dag run to complete, and return task results if requested.',
      description:
        '🚧 This is an experimental endpoint and may change or be removed without notice.Successful response are streamed as newline-delimited JSON (NDJSON). Each line is a JSON object representing the Dag run state.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(0),
          )
          .meta({ description: 'Seconds to wait between dag run state checks' }),
        result: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postApiV2DagsDagIdDagRunsList: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/dagRuns/list',
      tags: ['DagRun'],
      summary: 'Get List Dag Runs Batch',
      description: 'Get a list of Dag Runs.',
      successDescription: 'Successful Response',
    })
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
    .output(DAGRunCollectionResponseSchema),
  postApiV2DagsDagIdClearDagRuns: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/clearDagRuns',
      tags: ['DagRun'],
      summary: 'Clear Dag Runs',
      description: 'Clear multiple Dag Runs in a single request.',
      successDescription: 'Successful Response',
    })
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
    .output(z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema])),
  postApiV2DagsDagIdClearPartitions: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/clearPartitions',
      tags: ['DagRun'],
      summary: 'Clear Dag Run Partitions',
      description: 'Reset partition_key and partition_date fields on matching Dag Runs.',
      successDescription: 'Successful Response',
    })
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
    .output(ClearPartitionsResponseSchema),
  getApiV2DagSourcesDagId: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagSources/{dag_id}',
      tags: ['DagSource'],
      summary: 'Get Dag Source',
      description: 'Get source code using file token.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        version_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(DAGSourceResponseSchema),
  getApiV2DagBundles: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagBundles',
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundles',
      description:
        "List the Dag bundles Airflow knows about.\n\nReports the version of each bundle Airflow currently holds and when a Dag processor last\nrefreshed it, so whoever deployed the code can tell whether it has been picked up yet.\n\nNeeds ``AccessView.DAG_BUNDLES``. In a multi-team deployment it is checked against each\nbundle's team, and bundles of a team the caller cannot see are left out.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
          })
          .exactOptional(),
      }),
    )
    .output(DagBundleCollectionResponseSchema),
  getApiV2DagBundlesBundleName: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagBundles/{bundle_name}',
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundle',
      description: 'Get a Dag bundle.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ bundle_name: z.string() }))
    .output(DagBundleDetailResponseSchema),
  getApiV2DagBundlesBundleNameFiles: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagBundles/{bundle_name}/files',
      tags: ['Dag Bundle'],
      summary: 'Get Dag Bundle Files',
      description:
        "List the files in a Dag bundle, ordered by path.\n\nEvery file the bundle holds is listed, with counts covering the whole file: the bundle is\nauthorized as a unit, so its contents are not narrowed to the Dags the caller may read. What a\nfile's Dags contain, and the text of its import error, stay behind their own permissions.\n\n``can_read_import_error`` is per caller, unlike the counts: it says whether ``GET /importErrors``\nwould return the file's error to them.\n\n``dag_count`` counts live Dags only. Dag rows are never deleted: a file that fails to import\nhas every Dag in it marked stale, and so does a file dropped from the bundle. A file therefore\nstays listed on the strength of a live Dag *or* an import error, so a file that has just broken\ndoes not vanish from the page someone opened to find out why, while a file deleted long ago\ndrops out instead of lingering forever.\n\nParse times come from the Dags in the file rather than the file itself, which is the only\nrecord Airflow keeps: a file whose every Dag was removed keeps no parse time of its own.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        bundle_name: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(DagBundleFileCollectionResponseSchema),
  getApiV2DagStats: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagStats',
      tags: ['DagStats'],
      summary: 'Get Dag Stats',
      description: 'Get Dag statistics.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(DagStatsCollectionResponseSchema),
  getApiV2Config: oc
    .route({
      method: 'GET',
      path: '/api/v2/config',
      tags: ['Config'],
      summary: 'Get Config',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        section: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(ConfigSchema),
  getApiV2ConfigSectionSectionOptionOption: oc
    .route({
      method: 'GET',
      path: '/api/v2/config/section/{section}/option/{option}',
      tags: ['Config'],
      summary: 'Get Config Value',
      successDescription: 'Successful Response',
    })
    .input(z.object({ section: z.string(), option: z.string() }))
    .output(ConfigSchema),
  getApiV2DagWarnings: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagWarnings',
      tags: ['DagWarning'],
      summary: 'List Dag Warnings',
      description: 'Get a list of Dag warnings.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        warning_type: z
          .union([
            DagWarningTypeSchema,
            z
              .string()
              .regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
              .max(50),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
          })
          .exactOptional(),
      }),
    )
    .output(DAGWarningCollectionResponseSchema),
  getApiV2Dags: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags',
      tags: ['DAG'],
      summary: 'Get Dags',
      description: 'Get all Dags.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        is_scheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter Dags by whether their timetable can create scheduled runs.',
              })
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        owners: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.stringbool().default(true).exactOptional(),
        paused: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        has_import_errors: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        last_dag_run_state: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                DagRunStateSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        bundle_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        has_asset_schedule: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter Dags with asset-based scheduling' })
              .nullable(),
          )
          .exactOptional(),
        asset_dependency: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter Dags by asset dependency (name or URI)' })
          .exactOptional(),
        dag_run_start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_run_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
          })
          .exactOptional(),
        is_favorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        timetable_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(DAGCollectionResponseSchema),
  patchApiV2Dags: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags',
      tags: ['DAG'],
      summary: 'Patch Dags',
      description:
        'Patch multiple Dags.\n\nIf neither `dag_id_pattern` nor `dag_id_prefix_pattern` is provided, no Dags will be\nmatched regardless of other filters. To match all Dags, pass a wildcard value such as\n`~` or `%` for `dag_id_pattern`.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_match_mode: z
          .union([
            z.enum(['any', 'all']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        owners: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        exclude_stale: z.stringbool().default(true).exactOptional(),
        paused: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
        scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(DAGCollectionResponseSchema),
  getApiV2DagsDagId: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Get Dag',
      description: 'Get basic information about a Dag.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string() }))
    .output(DAGResponseSchema),
  deleteApiV2DagsDagId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Delete Dag',
      description: 'Delete the specific Dag.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string() }))
    .output(z.any()),
  patchApiV2DagsDagId: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Patch Dag',
      description: 'Patch the specific Dag.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
        scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(DAGResponseSchema),
  getApiV2DagsDagIdDetails: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/details',
      tags: ['DAG'],
      summary: 'Get Dag Details',
      description: 'Get details of Dag.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string() }))
    .output(DAGDetailsResponseSchema),
  patchApiV2DagsBulk: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/bulk',
      tags: ['DAG'],
      summary: 'Bulk Dags',
      description: 'Bulk pause, resume, or drain Dags by id.',
      successDescription: 'Successful Response',
    })
    .input(BulkBodyBulkDAGBodySchema)
    .output(BulkResponseSchema),
  postApiV2DagsDagIdFavorite: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/favorite',
      tags: ['DAG'],
      summary: 'Favorite Dag',
      description: 'Mark the Dag as favorite.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string() })),
  postApiV2DagsDagIdUnfavorite: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/unfavorite',
      tags: ['DAG'],
      summary: 'Unfavorite Dag',
      description: 'Unmark the Dag as favorite.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ dag_id: z.string() })),
  getApiV2EventLogsEventLogId: oc
    .route({
      method: 'GET',
      path: '/api/v2/eventLogs/{event_log_id}',
      tags: ['Event Log'],
      summary: 'Get Event Log',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        event_log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(EventLogResponseSchema),
  getApiV2EventLogs: oc
    .route({
      method: 'GET',
      path: '/api/v2/eventLogs',
      tags: ['Event Log'],
      summary: 'Get Event Logs',
      description:
        'Get all Event Logs.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many events match).\n``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is ``null`` on\nthe first page.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
          })
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_instance_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        owner: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        event: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        excluded_events: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        included_events: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        owner_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        event_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(EventLogCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
      tags: ['Extra Links', 'Task Instance'],
      summary: 'Get Extra Links',
      description: 'Get extra links for task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ExtraLinkCollectionResponseSchema),
  getApiV2ImportErrorsImportErrorId: oc
    .route({
      method: 'GET',
      path: '/api/v2/importErrors/{import_error_id}',
      tags: ['Import Error'],
      summary: 'Get Import Error',
      description: 'Get an import error.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        import_error_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ImportErrorResponseSchema),
  getApiV2ImportErrors: oc
    .route({
      method: 'GET',
      path: '/api/v2/importErrors',
      tags: ['Import Error'],
      summary: 'Get Import Errors',
      description: 'Get all import errors.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
          })
          .exactOptional(),
        filename_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        filename: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Exact filename match. Returns only the import error for this specific file path.',
          })
          .exactOptional(),
        bundle_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Exact bundle name match. Returns only import errors from this specific bundle.',
          })
          .exactOptional(),
      }),
    )
    .output(ImportErrorCollectionResponseSchema),
  getApiV2Jobs: oc
    .route({
      method: 'GET',
      path: '/api/v2/jobs',
      tags: ['Job'],
      summary: 'Get Jobs',
      description: 'Get all jobs.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
          })
          .exactOptional(),
        job_state: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        job_type: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        hostname: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        executor_class: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        is_alive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(JobCollectionResponseSchema),
  getApiV2Plugins: oc
    .route({
      method: 'GET',
      path: '/api/v2/plugins',
      tags: ['Plugin'],
      summary: 'Get Plugins',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(PluginCollectionResponseSchema),
  getApiV2PluginsImportErrors: oc
    .route({
      method: 'GET',
      path: '/api/v2/plugins/importErrors',
      tags: ['Plugin'],
      summary: 'Import Errors',
      successDescription: 'Successful Response',
    })
    .output(PluginImportErrorCollectionResponseSchema),
  getApiV2PoolsPoolName: oc
    .route({
      method: 'GET',
      path: '/api/v2/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Get Pool',
      description: 'Get a pool.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ pool_name: z.string() }))
    .output(PoolResponseSchema),
  deleteApiV2PoolsPoolName: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Delete Pool',
      description: 'Delete a pool entry.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ pool_name: z.string() })),
  patchApiV2PoolsPoolName: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Patch Pool',
      description: 'Update a Pool.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        pool_name: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .output(PoolResponseSchema),
  getApiV2Pools: oc
    .route({
      method: 'GET',
      path: '/api/v2/pools',
      tags: ['Pool'],
      summary: 'Get Pools',
      description: 'Get all pools entries.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
          })
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(PoolCollectionResponseSchema),
  postApiV2Pools: oc
    .route({
      method: 'POST',
      path: '/api/v2/pools',
      tags: ['Pool'],
      summary: 'Post Pool',
      description: 'Create a Pool.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(PoolBodySchema)
    .output(PoolResponseSchema),
  patchApiV2Pools: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/pools',
      tags: ['Pool'],
      summary: 'Bulk Pools',
      description: 'Bulk create, update, and delete pools.',
      successDescription: 'Successful Response',
    })
    .input(BulkBodyPoolBodySchema)
    .output(BulkResponseSchema),
  getApiV2Providers: oc
    .route({
      method: 'GET',
      path: '/api/v2/providers',
      tags: ['Provider'],
      summary: 'Get Providers',
      description: 'Get providers.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(ProviderCollectionResponseSchema),
  getApiV2ProvidersProviderName: oc
    .route({
      method: 'GET',
      path: '/api/v2/providers/{provider_name}',
      tags: ['Provider'],
      summary: 'Get Provider',
      description: 'Get detailed information about an installed provider.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ provider_name: z.string() }))
    .output(ProviderDetailsResponseSchema),
  getApiV2AssetsAssetIdStateStore: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/{asset_id}/state-store',
      tags: ['Asset State Store'],
      summary: 'List Asset State Store',
      description: 'List all state store entries for an asset.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(AssetStateStoreCollectionResponseSchema),
  deleteApiV2AssetsAssetIdStateStore: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/assets/{asset_id}/state-store',
      tags: ['Asset State Store'],
      summary: 'Clear Asset State Store',
      description: 'Delete all state store keys for an asset.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getApiV2AssetsAssetIdStateStoreKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/assets/{asset_id}/state-store/{key}',
      tags: ['Asset State Store'],
      summary: 'Get Asset State Store',
      description: 'Get a single asset state store entry.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AssetStateStoreResponseSchema),
  putApiV2AssetsAssetIdStateStoreKey: oc
    .route({
      method: 'PUT',
      path: '/api/v2/assets/{asset_id}/state-store/{key}',
      tags: ['Asset State Store'],
      summary: 'Set Asset State Store',
      description: 'Set an asset state store value. Creates or overwrites the key.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        value: JsonValueSchema,
      }),
    ),
  deleteApiV2AssetsAssetIdStateStoreKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/assets/{asset_id}/state-store/{key}',
      tags: ['Asset State Store'],
      summary: 'Delete Asset State Store',
      description: 'Delete a single asset state store key. No-op if the key does not exist.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        asset_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
      tags: ['Task State Store'],
      summary: 'List Task State Store',
      description: 'List all task state store entries for a task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        include_reserved: z
          .stringbool()
          .default(false)
          .meta({ description: 'Include keys starting with ``__airflow_``, which Airflow writes.' })
          .exactOptional(),
      }),
    )
    .output(TaskStateStoreCollectionResponseSchema),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
      tags: ['Task State Store'],
      summary: 'Clear Task State Store',
      description:
        'Delete all task state store keys for a task instance.\n\nWhen ``all_map_indices=true``, state store is cleared for every map index of the task and\nthe ``map_index`` parameter is ignored.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        all_map_indices: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
      tags: ['Task State Store'],
      summary: 'Get Task State Store',
      description: 'Get a single task state store entry.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskStateStoreResponseSchema),
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: oc
    .route({
      method: 'PUT',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
      tags: ['Task State Store'],
      summary: 'Set Task State Store',
      description: 'Set a task state store value. Creates or overwrites the key.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        value: JsonValueSchema,
        expires_at: z
          .union([z.iso.datetime({ offset: true }), z.literal('default'), z.null()])
          .default('default')
          .exactOptional(),
      }),
    ),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
      tags: ['Task State Store'],
      summary: 'Delete Task State Store',
      description: 'Delete a single task state store key. No-op if the key does not exist.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
      tags: ['Task State Store'],
      summary: 'Patch Task State Store',
      description: 'Update the value of an existing task state store key.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        key: z.string(),
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        value: JsonValueSchema,
      }),
    )
    .output(z.any()),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
      tags: ['XCom'],
      summary: 'Get Xcom Entry',
      description: 'Get an XCom entry.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        deserialize: z.stringbool().default(false).exactOptional(),
        stringify: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.union([XComResponseNativeSchema, XComResponseStringSchema])),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
      tags: ['XCom'],
      summary: 'Delete Xcom Entry',
      description: 'Delete an XCom entry.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.string(),
        dag_run_id: z.string(),
        xcom_key: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
      tags: ['XCom'],
      summary: 'Update Xcom Entry',
      description: 'Update an existing XCom entry.',
      successDescription: 'Successful Response',
    })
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
    .output(XComResponseNativeSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
      tags: ['XCom'],
      summary: 'Get Xcom Entries',
      description:
        'Get all XCom entries.\n\nThis endpoint allows specifying `~` as the dag_id, dag_run_id, task_id to retrieve XCom entries for all Dags.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        xcom_key: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        exclude_internal_keys: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        xcom_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        xcom_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index_filter: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
          })
          .exactOptional(),
      }),
    )
    .output(XComCollectionResponseSchema),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
      tags: ['XCom'],
      summary: 'Create Xcom Entry',
      description: 'Create an XCom entry.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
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
    .output(XComResponseNativeSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
      tags: ['Task Instance'],
      summary: 'Get Task Instance',
      description: 'Get task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceResponseSchema),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
      tags: ['Task Instance'],
      summary: 'Delete Task Instance',
      description: 'Delete a task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.any()),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
      tags: ['Task Instance'],
      summary: 'Patch Task Instance',
      description: 'Update a task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instances',
      description: 'Get list of mapped task instances.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        operator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dependencies',
      tags: ['Task Instance'],
      summary: 'Get Task Instance Dependencies',
      description: 'Get dependencies blocking task from getting scheduled.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskDependencyCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dependencies',
      tags: ['Task Instance'],
      summary: 'Get Task Instance Dependencies',
      description: 'Get dependencies blocking task from getting scheduled.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskDependencyCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries',
      tags: ['Task Instance'],
      summary: 'Get Task Instance Tries',
      description:
        'Get list of task instances history.\n\nTries recorded before the task had regions are not included once it has them.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries',
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance Tries',
      description:
        'Get list of task instances history for a mapped task instance.\n\nTries recorded before the task had regions are not included once it has them.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance',
      description: 'Get task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
      tags: ['Task Instance'],
      summary: 'Patch Task Instance',
      description: 'Update a task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstances: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
      tags: ['Task Instance'],
      summary: 'Get Task Instances',
      description:
        'Get list of task instances.\n\nThis endpoint allows specifying `~` as the dag_id, dag_run_id\nto retrieve task instances for all Dags and Dag runs.\n\nSupports two pagination modes:\n\n**Offset (default):** use `limit` and `offset` query parameters. Returns `total_entries`.\n\n**Cursor:** pass `cursor` (empty string for the first page, then `next_cursor` from the response).\nWhen `cursor` is provided, `offset` is ignored and `total_entries` is capped at\n`total_entries_limit` (a value equal to that limit means at least that many task instances\nmatch). ``next_cursor`` is ``null`` when there are no more pages; ``previous_cursor`` is\n``null`` on the first page.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        loop_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Task group id of a loop; matches every instance it produced.' })
          .exactOptional(),
        iteration: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
              })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
          })
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        run_after_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        run_after_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        logical_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        start_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        end_date_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        updated_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        duration_gte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_gt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        duration_lt: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        task_display_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_display_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_group_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by exact task group ID. Returns all tasks within the specified task group.',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        run_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        pool_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        queue_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        executor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        try_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        operator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        operator_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        operator_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        rendered_map_index_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        rendered_map_index_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['map_index'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
          })
          .exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
      tags: ['Task Instance'],
      summary: 'Bulk Task Instances',
      description: 'Bulk update, and delete task instances.',
      successDescription: 'Successful Response',
    })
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
    .output(BulkResponseSchema),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/list',
      tags: ['Task Instance'],
      summary: 'Get Task Instances Batch',
      description: 'Get list of task instances.',
      successDescription: 'Successful Response',
    })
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
    .output(TaskInstanceCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries/{task_try_number}',
      tags: ['Task Instance'],
      summary: 'Get Task Instance Try Details',
      description: 'Get task instance details by try number.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries/{task_try_number}',
      tags: ['Task Instance'],
      summary: 'Get Mapped Task Instance Try Details',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstanceHistoryResponseSchema),
  postApiV2DagsDagIdClearTaskInstances: oc
    .route({
      method: 'POST',
      path: '/api/v2/dags/{dag_id}/clearTaskInstances',
      tags: ['Task Instance'],
      summary: 'Post Clear Task Instances',
      description: 'Clear task instances.',
      successDescription: 'Successful Response',
    })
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
    .output(TaskInstanceCollectionResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}',
      tags: ['Task Instance'],
      summary: 'Patch Task Group Instances',
      description: 'Update the state of all task instances in a task group.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        group_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}/dry_run',
      tags: ['Task Instance'],
      summary: 'Patch Task Group Instances Dry Run',
      description: 'Dry-run of updating the state of all task instances in a task group.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        group_id: z.string(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dry_run',
      tags: ['Task Instance'],
      summary: 'Patch Task Instance Dry Run',
      description: 'Update a task instance dry_run mode.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dry_run',
      tags: ['Task Instance'],
      summary: 'Patch Task Instance Dry Run',
      description: 'Update a task instance dry_run mode.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
        note: z.union([z.string().max(1000), z.null()]).exactOptional(),
        include_upstream: z.boolean().default(false).exactOptional(),
        include_downstream: z.boolean().default(false).exactOptional(),
        include_future: z.boolean().default(false).exactOptional(),
        include_past: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema),
  getApiV2DagsDagIdTasks: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/tasks',
      tags: ['Task'],
      summary: 'Get Tasks',
      description: 'Get tasks for Dag.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ dag_id: z.string(), order_by: z.string().default('task_id').exactOptional() }),
    )
    .output(TaskCollectionResponseSchema),
  getApiV2DagsDagIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/tasks/{task_id}',
      tags: ['Task'],
      summary: 'Get Task',
      description:
        "Get simplified representation of a task.\n\nPass ``version_number`` (e.g. a task instance's ``dag_version.version_number``) to get the task\nas defined in that Dag version. Without it the latest version is used. Returns 404 if that\nversion of the Dag does not exist.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        task_id: z.any(),
        version_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskResponseSchema),
  getApiV2Triggers: oc
    .route({
      method: 'GET',
      path: '/api/v2/triggers',
      tags: ['Trigger'],
      summary: 'Get Triggers',
      description:
        'Get the triggers the caller can see, of every kind, and how each is doing.\n\nA trigger is visible to whoever can see what it is used by: the task instance or Dag run of its Dag, or\nan asset one of its watchers watches.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
          })
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TriggerKindSchema),
          )
          .meta({ description: 'Return only triggers of these kinds.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TriggerStatusSchema),
          )
          .meta({ description: 'Return only triggers with one of these statuses.' })
          .exactOptional(),
        triggerer_hostname: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Return only the triggers assigned to the triggerer on this host.' })
          .exactOptional(),
        dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Return only the triggers of this Dag's task instances and callbacks.",
          })
          .exactOptional(),
        asset_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: "Return only the triggers of this asset's watchers." })
              .nullable(),
          )
          .exactOptional(),
        scheduled_dag_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
          })
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Return only the triggers of these teams.' })
          .exactOptional(),
      }),
    )
    .output(TriggerCollectionResponseSchema),
  getApiV2TriggersTriggerId: oc
    .route({
      method: 'GET',
      path: '/api/v2/triggers/{trigger_id}',
      tags: ['Trigger'],
      summary: 'Get Trigger',
      description: 'Get a trigger, who it runs for, and how it is doing.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        trigger_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TriggerDetailResponseSchema),
  getApiV2VariablesVariableKey: oc
    .route({
      method: 'GET',
      path: '/api/v2/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Get Variable',
      description: 'Get a variable entry.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ variable_key: z.string() }))
    .output(VariableResponseSchema),
  deleteApiV2VariablesVariableKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Delete Variable',
      description: 'Delete a variable entry.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ variable_key: z.string() })),
  patchApiV2VariablesVariableKey: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Patch Variable',
      description: 'Update a variable by key.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        variable_key: z.string(),
        update_mask: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        key: z.string().regex(/\S/).max(250),
        value: JsonValueSchema,
        description: z.union([z.string(), z.null()]).exactOptional(),
        team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
      }),
    )
    .output(VariableResponseSchema),
  getApiV2Variables: oc
    .route({
      method: 'GET',
      path: '/api/v2/variables',
      tags: ['Variable'],
      summary: 'Get Variables',
      description: 'Get all Variables entries.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
          })
          .exactOptional(),
        variable_key_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        variable_key_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(VariableCollectionResponseSchema),
  postApiV2Variables: oc
    .route({
      method: 'POST',
      path: '/api/v2/variables',
      tags: ['Variable'],
      summary: 'Post Variable',
      description: 'Create a variable.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(VariableBodySchema)
    .output(VariableResponseSchema),
  patchApiV2Variables: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/variables',
      tags: ['Variable'],
      summary: 'Bulk Variables',
      description: 'Bulk create, update, and delete variables.',
      successDescription: 'Successful Response',
    })
    .input(BulkBodyVariableBodySchema)
    .output(BulkResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{try_number}',
      tags: ['Task Instance'],
      summary: 'Get Log',
      description: 'Get logs for a specific task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        full_content: z.stringbool().default(false).exactOptional(),
        token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(TaskInstancesLogResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/externalLogUrl/{try_number}',
      tags: ['Task Instance'],
      summary: 'Get External Log Url',
      description: 'Get external log URL for a specific task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0),
        ),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ExternalLogUrlResponseSchema),
  putApiV2ParseDagFileFileToken: oc
    .route({
      method: 'PUT',
      path: '/api/v2/parseDagFile/{file_token}',
      tags: ['DAG Parsing'],
      summary: 'Reparse Dag File',
      description: 'Request re-parsing a Dag file.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(z.object({ file_token: z.string() }))
    .output(z.any()),
  getApiV2DagTags: oc
    .route({
      method: 'GET',
      path: '/api/v2/dagTags',
      tags: ['DAG'],
      summary: 'Get Dag Tags',
      description: 'Get all Dag tags.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['name'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
          })
          .exactOptional(),
        tag_name_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        tag_name_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
      }),
    )
    .output(DAGTagCollectionResponseSchema),
  getApiV2DagsDagIdDagVersionsDiff: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagVersions/diff',
      tags: ['DagVersion', 'experimental'],
      summary: 'Experimental: Compare what two stored versions of a Dag currently hold.',
      description:
        "🚧 This is an experimental endpoint and may change or be removed without notice.\n\nReports observed state — what the two stored versions currently hold — not why a version was created. Version access returns the changed structure with identifying path components masked; the raw values behind those changes, and the paths that name them, are disclosed only to a caller who may also read the Dag's code.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        base_version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .meta({ description: 'Version to compare from.' }),
        target_version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .meta({ description: 'Version to compare to.' }),
        max_changes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(5000),
          )
          .default(500)
          .meta({
            description:
              'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
          })
          .exactOptional(),
      }),
    )
    .output(DagVersionDiffResponseSchema),
  getApiV2DagsDagIdDagVersionsVersionNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagVersions/{version_number}',
      tags: ['DagVersion'],
      summary: 'Get Dag Version',
      description: 'Get one Dag Version.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        version_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DagVersionResponseSchema),
  getApiV2DagsDagIdDagVersions: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagVersions',
      tags: ['DagVersion'],
      summary: 'Get Dag Versions',
      description:
        'Get all Dag Versions.\n\nThis endpoint allows specifying `~` as the dag_id to retrieve Dag Versions for all Dags.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bundle_name: z.string().exactOptional(),
        bundle_version: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
          })
          .exactOptional(),
      }),
    )
    .output(DAGVersionCollectionResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
      tags: ['Task Instance'],
      summary: 'Get Hitl Detail',
      description: 'Get a Human-in-the-loop detail of a specific task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(HITLDetailSchema),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
      tags: ['Task Instance'],
      summary: 'Update Hitl Detail',
      description: 'Update a Human-in-the-loop detail.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .output(HITLDetailResponseSchema),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails/tries/{try_number}',
      tags: ['Task Instance'],
      summary: 'Get Hitl Detail Try Detail',
      description: 'Get a Human-in-the-loop detail of a specific task instance.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        try_number: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        ),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(HITLDetailHistorySchema),
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetails: oc
    .route({
      method: 'GET',
      path: '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/hitlDetails',
      tags: ['Task Instance'],
      summary: 'Get Hitl Details',
      description: 'Get Human-in-the-loop details.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        region_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        region_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(-1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['ti_id'])
          .meta({
            description:
              'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
          })
          .exactOptional(),
        dag_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        dag_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        task_id_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        task_id_prefix_pattern: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
          })
          .exactOptional(),
        map_index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        response_received: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        responded_by_user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        responded_by_user_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        body_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
          })
          .exactOptional(),
        created_at_gte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_gt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_lte: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_at_lt: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    )
    .output(HITLDetailCollectionSchema),
  getApiV2MonitorHealth: oc
    .route({
      method: 'GET',
      path: '/api/v2/monitor/health',
      tags: ['Monitor'],
      summary: 'Get Health',
      successDescription: 'Successful Response',
    })
    .output(HealthInfoResponseSchema),
  getApiV2Version: oc
    .route({
      method: 'GET',
      path: '/api/v2/version',
      tags: ['Version'],
      summary: 'Get Version',
      description: 'Get version information.',
      successDescription: 'Successful Response',
    })
    .output(VersionInfoSchema),
  getApiV2AuthLogin: oc
    .route({
      method: 'GET',
      path: '/api/v2/auth/login',
      tags: ['Login'],
      summary: 'Login',
      description: 'Redirect to the login URL depending on the AuthManager configured.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        next: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getApiV2AuthCliMetadata: oc
    .route({
      method: 'GET',
      path: '/api/v2/auth/cli/metadata',
      tags: ['Login'],
      summary: 'Get Cli Login Metadata',
      description:
        'Return the login methods the AuthManager configured offers to command-line clients.',
      successDescription: 'Successful Response',
    })
    .output(CliLoginMetadataResponseSchema),
  getApiV2AuthLogout: oc
    .route({
      method: 'GET',
      path: '/api/v2/auth/logout',
      tags: ['Login'],
      summary: 'Logout',
      description: 'Logout the user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
}
