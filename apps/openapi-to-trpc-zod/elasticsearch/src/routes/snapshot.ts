import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesTypesIndexSettingsSchema,
  SearchableSnapshotsMountMountedSnapshotSchema,
  SearchableSnapshotsMountStorageOptionSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotGetSnapshotResponseItemSchema,
  SnapshotRepositoryAnalyzeDetailsInfoSchema,
  SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema,
  SnapshotRepositoryAnalyzeSummaryInfoSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotTypesRepositorySchema,
  SnapshotTypesSnapshotInfoSchema,
  SnapshotTypesSnapshotSortSchema,
  SnapshotTypesSnapshotStateSchema,
  SnapshotTypesStatusSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesByteSizeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitNanosSchema,
  TypesExpandWildcardsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesSortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const snapshotRouter = t.router({
  postSnapshotRepositorySnapshotMount: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        storage: SearchableSnapshotsMountStorageOptionSchema.default('full_copy').exactOptional(),
        index: TypesIndexNameSchema.meta({
          description:
            'The name of the index contained in the snapshot whose data is to be mounted.\nIf no `renamed_index` is specified, this name will also be used to create the new index.',
        }),
        renamed_index: TypesIndexNameSchema.meta({
          description: 'The name of the index that will be created.',
        }).exactOptional(),
        index_settings: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'The settings that should be added to the index when it is mounted.',
          })
          .exactOptional(),
        ignore_index_settings: z
          .array(z.string())
          .meta({
            description:
              'The names of settings that should be removed from the index when it is mounted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ snapshot: SearchableSnapshotsMountMountedSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryCleanup: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema.meta({
          description: 'Statistics for cleanup operations.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshotCloneTargetSnapshot: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        target_snapshot: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        indices: z
          .string()
          .meta({
            description:
              'A comma-separated list of indices to include in the snapshot.\nMulti-target syntax is supported.',
          }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshot: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        after: z.string().exactOptional(),
        from_sort_value: z.string().exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        index_details: z.boolean().default(false).exactOptional(),
        index_names: z.boolean().default(true).exactOptional(),
        include_repository: z.boolean().default(true).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        order: TypesSortOrderSchema.default('asc').exactOptional(),
        offset: z.number().default(0).exactOptional(),
        size: z.number().default(-1).exactOptional(),
        slm_policy_filter: TypesNameSchema.exactOptional(),
        sort: SnapshotTypesSnapshotSortSchema.default('start_time').exactOptional(),
        state: z
          .xor([SnapshotTypesSnapshotStateSchema, z.array(SnapshotTypesSnapshotStateSchema)])
          .exactOptional(),
        verbose: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        remaining: z
          .number()
          .meta({
            description:
              'The number of remaining snapshots that were not returned due to size limits and that can be fetched by additional requests using the `next` field value.',
          }),
        total: z
          .number()
          .meta({
            description:
              'The total number of snapshots that match the request when ignoring the size limit or `after` query parameter.',
          }),
        next: z
          .string()
          .meta({
            description:
              'If the request contained a size limit and there might be more results, a `next` field will be added to the response.\nIt can be used as the `after` query parameter to fetch additional results.',
          })
          .exactOptional(),
        responses: z.array(SnapshotGetSnapshotResponseItemSchema).exactOptional(),
        snapshots: z.array(SnapshotTypesSnapshotInfoSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshot: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all')
          .meta({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          })
          .exactOptional(),
        feature_states: z
          .array(z.string())
          .meta({
            description:
              'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
            },
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          })
          .exactOptional(),
        indices: TypesIndicesSchema.meta({
          description:
            "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description:
            'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
        }).exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .boolean()
          .meta({
            description:
              'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
          })
          .exactOptional(),
        snapshot: SnapshotTypesSnapshotInfoSchema.meta({
          description:
            'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshot: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all')
          .meta({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          })
          .exactOptional(),
        feature_states: z
          .array(z.string())
          .meta({
            description:
              'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
            },
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          })
          .exactOptional(),
        indices: TypesIndicesSchema.meta({
          description:
            "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description:
            'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
        }).exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .boolean()
          .meta({
            description:
              'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
          })
          .exactOptional(),
        snapshot: SnapshotTypesSnapshotInfoSchema.meta({
          description:
            'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepositorySnapshot: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepository: t.procedure
    .input(
      z.object({
        repository: TypesNamesSchema,
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), SnapshotTypesRepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepository: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        verify: z.boolean().default(true).exactOptional(),
        body: SnapshotTypesRepositorySchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepository: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        verify: z.boolean().default(true).exactOptional(),
        body: SnapshotTypesRepositorySchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepository: t.procedure
    .input(
      z.object({
        repository: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshot: t.procedure
    .input(
      z.object({
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), SnapshotTypesRepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryAnalyze: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        blob_count: z.number().default(100).exactOptional(),
        check_overwrite_protection: z.boolean().default(true).exactOptional(),
        concurrency: z.number().default(10).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        early_read_node_count: z.number().default(2).exactOptional(),
        max_blob_size: TypesByteSizeSchema.default('10mb').exactOptional(),
        max_total_data_size: TypesByteSizeSchema.default('1gb').exactOptional(),
        rare_action_probability: z.number().default(0.02).exactOptional(),
        rarely_abort_writes: z.boolean().default(true).exactOptional(),
        read_node_count: z.number().default(10).exactOptional(),
        register_operation_count: z.number().default(10).exactOptional(),
        seed: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        blob_count: z
          .number()
          .meta({ description: 'The number of blobs written to the repository during the test.' }),
        blob_path: z
          .string()
          .meta({
            description:
              'The path in the repository under which all the blobs were written during the test.',
          }),
        concurrency: z
          .number()
          .meta({
            description: 'The number of write operations performed concurrently during the test.',
          }),
        coordinating_node: SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema.meta({
          description: 'The node that coordinated the analysis and performed the final cleanup.',
        }),
        delete_elapsed: TypesDurationSchema.meta({
          description: 'The time it took to delete all the blobs in the container.',
        }),
        delete_elapsed_nanos: TypesDurationValueUnitNanosSchema.meta({
          description: 'The time it took to delete all the blobs in the container, in nanoseconds.',
        }),
        details: SnapshotRepositoryAnalyzeDetailsInfoSchema.meta({
          description: 'A description of every read and write operation performed during the test.',
        }),
        early_read_node_count: z
          .number()
          .meta({
            description:
              'The limit on the number of nodes on which early read operations were performed after writing each blob.',
          }),
        issues_detected: z
          .array(z.string())
          .meta({
            description:
              'A list of correctness issues detected, which is empty if the API succeeded.\nIt is included to emphasize that a successful response does not guarantee correct behaviour in future.',
          }),
        listing_elapsed: TypesDurationSchema.meta({
          description: 'The time it took to retrieve a list of all the blobs in the container.',
        }),
        listing_elapsed_nanos: TypesDurationValueUnitNanosSchema.meta({
          description:
            'The time it took to retrieve a list of all the blobs in the container, in nanoseconds.',
        }),
        max_blob_size: TypesByteSizeSchema.meta({
          description: 'The limit on the size of a blob written during the test.',
        }),
        max_blob_size_bytes: z
          .number()
          .meta({
            description: 'The limit, in bytes, on the size of a blob written during the test.',
          }),
        max_total_data_size: TypesByteSizeSchema.meta({
          description: 'The limit on the total size of all blob written during the test.',
        }),
        max_total_data_size_bytes: z
          .number()
          .meta({
            description:
              'The limit, in bytes, on the total size of all blob written during the test.',
          }),
        rare_action_probability: z
          .number()
          .meta({ description: 'The probability of performing rare actions during the test.' }),
        read_node_count: z
          .number()
          .meta({
            description:
              'The limit on the number of nodes on which read operations were performed after writing each blob.',
          }),
        repository: z
          .string()
          .meta({
            description: 'The name of the repository that was the subject of the analysis.',
          }),
        seed: z
          .number()
          .meta({
            description:
              'The seed for the pseudo-random number generator used to generate the operations used during the test.',
          }),
        summary: SnapshotRepositoryAnalyzeSummaryInfoSchema.meta({
          description: 'A collection of statistics that summarize the results of the test.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerifyIntegrity: t.procedure
    .input(
      z.object({
        repository: TypesNamesSchema,
        blob_thread_pool_concurrency: z.number().default(1).exactOptional(),
        index_snapshot_verification_concurrency: z.number().default(1).exactOptional(),
        index_verification_concurrency: z.number().default(0).exactOptional(),
        max_bytes_per_sec: z.string().default('10mb').exactOptional(),
        max_failed_shard_snapshots: z.number().default(10000).exactOptional(),
        meta_thread_pool_concurrency: z.number().default(0).exactOptional(),
        snapshot_verification_concurrency: z.number().default(0).exactOptional(),
        verify_blob_contents: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshotRestore: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        feature_states: z
          .array(z.string())
          .meta({
            description:
              'The feature states to restore.\nIf `include_global_state` is `true`, the request restores all feature states in the snapshot by default.\nIf `include_global_state` is `false`, the request restores no feature states by default.\nNote that specifying an empty array will result in the default behavior.\nTo restore no feature states, regardless of the `include_global_state` value, specify an array containing only the value `none` (`["none"]`).',
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
            },
          })
          .exactOptional(),
        ignore_index_settings: z
          .array(z.string())
          .meta({
            description:
              "The index settings to not restore from the snapshot.\nYou can't use this option to ignore `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, the request ignores any index or data stream in indices that's missing from the snapshot.\nIf `false`, the request returns an error for any missing index or data stream.",
          })
          .exactOptional(),
        include_aliases: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If `true`, the request restores aliases for any restored data streams and indices.\nIf `false`, the request doesn’t restore aliases.',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, restore the cluster state. The cluster state includes:\n\n* Persistent cluster settings\n* Index templates\n* Legacy index templates\n* Ingest pipelines\n* Index lifecycle management (ILM) policies\n* Stored scripts\n* For snapshots taken after 7.12.0, feature states\n\nIf `include_global_state` is `true`, the restore operation merges the legacy index templates in your cluster with the templates contained in the snapshot, replacing any existing ones whose name matches one in the snapshot.\nIt completely removes all persistent settings, non-legacy index templates, ingest pipelines, and ILM lifecycle policies that exist in your cluster and replaces them with the corresponding items from the snapshot.\n\nUse the `feature_states` parameter to configure how feature states are restored.\n\nIf `include_global_state` is `true` and a snapshot was created without a global state then the restore request will fail.',
          })
          .exactOptional(),
        index_settings: IndicesTypesIndexSettingsSchema.meta({
          description:
            "Index settings to add or change in restored indices, including backing indices.\nYou can't use this option to change `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
        }).exactOptional(),
        indices: TypesIndicesSchema.meta({
          description:
            "A comma-separated list of indices and data streams to restore.\nIt supports a multi-target syntax.\nThe default behavior is all regular indices and regular data streams in the snapshot.\n\nYou can't use this parameter to restore system indices or system data streams.\nUse `feature_states` instead.",
        }).exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available.\n\nIf true, it allows restoring a partial snapshot of indices with unavailable shards.\nOnly shards that were successfully included in the snapshot will be restored.\nAll missing shards will be recreated as empty.',
          })
          .exactOptional(),
        rename_pattern: z
          .string()
          .meta({
            description:
              'A rename pattern to apply to restored data streams and indices.\nData streams and indices matching the rename pattern will be renamed according to `rename_replacement`.\n\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text, according to the `appendReplacement` logic.',
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/util/regex/Matcher.html#appendReplacement-java.lang.StringBuffer-java.lang.String-',
            },
          })
          .exactOptional(),
        rename_replacement: z
          .string()
          .meta({
            description: 'The rename replacement string that is used with the `rename_pattern`.',
          })
          .exactOptional(),
        restore_over_existing: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If `true`, the request can restore over destination indices and data streams that already exist, without closing or deleting them first.\nAn open destination index is closed and restored over in a single step.\nA destination data stream is deleted, together with its backing and failure store indices, and recreated from the snapshot.\n\nIt can't be combined with `rename_pattern`, `rename_replacement`, `include_global_state`, or `partial`.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z.boolean().exactOptional(),
        snapshot: SnapshotRestoreSnapshotRestoreSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotStatus: t.procedure
    .input(
      z.object({
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositoryStatus: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshotStatus: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerify: t.procedure
    .input(
      z.object({
        repository: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z
          .record(z.string(), SnapshotVerifyRepositoryCompactNodeInfoSchema)
          .meta({
            description:
              'Information about the nodes connected to the snapshot repository.\nThe key is the ID of the node.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
