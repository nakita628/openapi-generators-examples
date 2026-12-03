import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        storage: v.optional(SearchableSnapshotsMountStorageOptionSchema, 'full_copy'),
        index: v.pipe(
          TypesIndexNameSchema,
          v.description(
            'The name of the index contained in the snapshot whose data is to be mounted.\nIf no `renamed_index` is specified, this name will also be used to create the new index.',
          ),
        ),
        renamed_index: v.optional(
          v.pipe(
            TypesIndexNameSchema,
            v.description('The name of the index that will be created.'),
          ),
        ),
        index_settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('The settings that should be added to the index when it is mounted.'),
          ),
        ),
        ignore_index_settings: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The names of settings that should be removed from the index when it is mounted.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ snapshot: SearchableSnapshotsMountMountedSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryCleanup: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        results: v.pipe(
          SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
          v.description('Statistics for cleanup operations.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshotCloneTargetSnapshot: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        target_snapshot: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        indices: v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of indices to include in the snapshot.\nMulti-target syntax is supported.',
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshot: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        after: v.optional(v.string()),
        from_sort_value: v.optional(v.string()),
        ignore_unavailable: v.optional(v.boolean(), false),
        index_details: v.optional(v.boolean(), false),
        index_names: v.optional(v.boolean(), true),
        include_repository: v.optional(v.boolean(), true),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        order: v.optional(TypesSortOrderSchema, 'asc'),
        offset: v.optional(v.number(), 0),
        size: v.optional(v.number(), -1),
        slm_policy_filter: v.optional(TypesNameSchema),
        sort: v.optional(SnapshotTypesSnapshotSortSchema, 'start_time'),
        state: v.optional(
          v.union([SnapshotTypesSnapshotStateSchema, v.array(SnapshotTypesSnapshotStateSchema)]),
        ),
        verbose: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.object({
        remaining: v.pipe(
          v.number(),
          v.description(
            'The number of remaining snapshots that were not returned due to size limits and that can be fetched by additional requests using the `next` field value.',
          ),
        ),
        total: v.pipe(
          v.number(),
          v.description(
            'The total number of snapshots that match the request when ignoring the size limit or `after` query parameter.',
          ),
        ),
        next: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the request contained a size limit and there might be more results, a `next` field will be added to the response.\nIt can be used as the `after` query parameter to fetch additional results.',
            ),
          ),
        ),
        responses: v.optional(v.array(SnapshotGetSnapshotResponseItemSchema)),
        snapshots: v.optional(v.array(SnapshotTypesSnapshotInfoSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshot: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        expand_wildcards: v.pipe(
          v.optional(TypesExpandWildcardsSchema, 'all'),
          v.description(
            'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          ),
        ),
        feature_states: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
        ),
        ignore_unavailable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          ),
        ),
        include_global_state: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          ),
        ),
        indices: v.optional(
          v.pipe(
            TypesIndicesSchema,
            v.description(
              "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            ),
          ),
        ),
        partial: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          accepted: v.pipe(
            v.boolean(),
            v.description(
              'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
            ),
          ),
          snapshot: v.pipe(
            SnapshotTypesSnapshotInfoSchema,
            v.description(
              'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshot: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        expand_wildcards: v.pipe(
          v.optional(TypesExpandWildcardsSchema, 'all'),
          v.description(
            'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          ),
        ),
        feature_states: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
        ),
        ignore_unavailable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          ),
        ),
        include_global_state: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          ),
        ),
        indices: v.optional(
          v.pipe(
            TypesIndicesSchema,
            v.description(
              "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            ),
          ),
        ),
        partial: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          accepted: v.pipe(
            v.boolean(),
            v.description(
              'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
            ),
          ),
          snapshot: v.pipe(
            SnapshotTypesSnapshotInfoSchema,
            v.description(
              'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepositorySnapshot: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepository: t.procedure
    .input(
      v.object({
        repository: TypesNamesSchema,
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), SnapshotTypesRepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepository: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        verify: v.optional(v.boolean(), true),
        body: SnapshotTypesRepositorySchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepository: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        verify: v.optional(v.boolean(), true),
        body: SnapshotTypesRepositorySchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepository: t.procedure
    .input(
      v.object({
        repository: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshot: t.procedure
    .input(
      v.object({
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), SnapshotTypesRepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryAnalyze: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        blob_count: v.optional(v.number(), 100),
        check_overwrite_protection: v.optional(v.boolean(), true),
        concurrency: v.optional(v.number(), 10),
        detailed: v.optional(v.boolean(), false),
        early_read_node_count: v.optional(v.number(), 2),
        max_blob_size: v.optional(TypesByteSizeSchema, '10mb'),
        max_total_data_size: v.optional(TypesByteSizeSchema, '1gb'),
        rare_action_probability: v.optional(v.number(), 0.02),
        rarely_abort_writes: v.optional(v.boolean(), true),
        read_node_count: v.optional(v.number(), 10),
        register_operation_count: v.optional(v.number(), 10),
        seed: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        blob_count: v.pipe(
          v.number(),
          v.description('The number of blobs written to the repository during the test.'),
        ),
        blob_path: v.pipe(
          v.string(),
          v.description(
            'The path in the repository under which all the blobs were written during the test.',
          ),
        ),
        concurrency: v.pipe(
          v.number(),
          v.description('The number of write operations performed concurrently during the test.'),
        ),
        coordinating_node: v.pipe(
          SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema,
          v.description('The node that coordinated the analysis and performed the final cleanup.'),
        ),
        delete_elapsed: v.pipe(
          TypesDurationSchema,
          v.description('The time it took to delete all the blobs in the container.'),
        ),
        delete_elapsed_nanos: v.pipe(
          TypesDurationValueUnitNanosSchema,
          v.description(
            'The time it took to delete all the blobs in the container, in nanoseconds.',
          ),
        ),
        details: v.pipe(
          SnapshotRepositoryAnalyzeDetailsInfoSchema,
          v.description(
            'A description of every read and write operation performed during the test.',
          ),
        ),
        early_read_node_count: v.pipe(
          v.number(),
          v.description(
            'The limit on the number of nodes on which early read operations were performed after writing each blob.',
          ),
        ),
        issues_detected: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of correctness issues detected, which is empty if the API succeeded.\nIt is included to emphasize that a successful response does not guarantee correct behaviour in future.',
          ),
        ),
        listing_elapsed: v.pipe(
          TypesDurationSchema,
          v.description('The time it took to retrieve a list of all the blobs in the container.'),
        ),
        listing_elapsed_nanos: v.pipe(
          TypesDurationValueUnitNanosSchema,
          v.description(
            'The time it took to retrieve a list of all the blobs in the container, in nanoseconds.',
          ),
        ),
        max_blob_size: v.pipe(
          TypesByteSizeSchema,
          v.description('The limit on the size of a blob written during the test.'),
        ),
        max_blob_size_bytes: v.pipe(
          v.number(),
          v.description('The limit, in bytes, on the size of a blob written during the test.'),
        ),
        max_total_data_size: v.pipe(
          TypesByteSizeSchema,
          v.description('The limit on the total size of all blob written during the test.'),
        ),
        max_total_data_size_bytes: v.pipe(
          v.number(),
          v.description(
            'The limit, in bytes, on the total size of all blob written during the test.',
          ),
        ),
        rare_action_probability: v.pipe(
          v.number(),
          v.description('The probability of performing rare actions during the test.'),
        ),
        read_node_count: v.pipe(
          v.number(),
          v.description(
            'The limit on the number of nodes on which read operations were performed after writing each blob.',
          ),
        ),
        repository: v.pipe(
          v.string(),
          v.description('The name of the repository that was the subject of the analysis.'),
        ),
        seed: v.pipe(
          v.number(),
          v.description(
            'The seed for the pseudo-random number generator used to generate the operations used during the test.',
          ),
        ),
        summary: v.pipe(
          SnapshotRepositoryAnalyzeSummaryInfoSchema,
          v.description('A collection of statistics that summarize the results of the test.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerifyIntegrity: t.procedure
    .input(
      v.object({
        repository: TypesNamesSchema,
        blob_thread_pool_concurrency: v.optional(v.number(), 1),
        index_snapshot_verification_concurrency: v.optional(v.number(), 1),
        index_verification_concurrency: v.optional(v.number(), 0),
        max_bytes_per_sec: v.optional(v.string(), '10mb'),
        max_failed_shard_snapshots: v.optional(v.number(), 10000),
        meta_thread_pool_concurrency: v.optional(v.number(), 0),
        snapshot_verification_concurrency: v.optional(v.number(), 0),
        verify_blob_contents: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshotRestore: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        feature_states: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The feature states to restore.\nIf `include_global_state` is `true`, the request restores all feature states in the snapshot by default.\nIf `include_global_state` is `false`, the request restores no feature states by default.\nNote that specifying an empty array will result in the default behavior.\nTo restore no feature states, regardless of the `include_global_state` value, specify an array containing only the value `none` (`["none"]`).',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
        ),
        ignore_index_settings: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The index settings to not restore from the snapshot.\nYou can't use this option to ignore `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            ),
          ),
        ),
        ignore_unavailable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, the request ignores any index or data stream in indices that's missing from the snapshot.\nIf `false`, the request returns an error for any missing index or data stream.",
          ),
        ),
        include_aliases: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the request restores aliases for any restored data streams and indices.\nIf `false`, the request doesn’t restore aliases.',
          ),
        ),
        include_global_state: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, restore the cluster state. The cluster state includes:\n\n* Persistent cluster settings\n* Index templates\n* Legacy index templates\n* Ingest pipelines\n* Index lifecycle management (ILM) policies\n* Stored scripts\n* For snapshots taken after 7.12.0, feature states\n\nIf `include_global_state` is `true`, the restore operation merges the legacy index templates in your cluster with the templates contained in the snapshot, replacing any existing ones whose name matches one in the snapshot.\nIt completely removes all persistent settings, non-legacy index templates, ingest pipelines, and ILM lifecycle policies that exist in your cluster and replaces them with the corresponding items from the snapshot.\n\nUse the `feature_states` parameter to configure how feature states are restored.\n\nIf `include_global_state` is `true` and a snapshot was created without a global state then the restore request will fail.',
          ),
        ),
        index_settings: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description(
              "Index settings to add or change in restored indices, including backing indices.\nYou can't use this option to change `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            ),
          ),
        ),
        indices: v.optional(
          v.pipe(
            TypesIndicesSchema,
            v.description(
              "A comma-separated list of indices and data streams to restore.\nIt supports a multi-target syntax.\nThe default behavior is all regular indices and regular data streams in the snapshot.\n\nYou can't use this parameter to restore system indices or system data streams.\nUse `feature_states` instead.",
            ),
          ),
        ),
        partial: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available.\n\nIf true, it allows restoring a partial snapshot of indices with unavailable shards.\nOnly shards that were successfully included in the snapshot will be restored.\nAll missing shards will be recreated as empty.',
          ),
        ),
        rename_pattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A rename pattern to apply to restored data streams and indices.\nData streams and indices matching the rename pattern will be renamed according to `rename_replacement`.\n\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text, according to the `appendReplacement` logic.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/util/regex/Matcher.html#appendReplacement-java.lang.StringBuffer-java.lang.String-',
              },
            }),
          ),
        ),
        rename_replacement: v.optional(
          v.pipe(
            v.string(),
            v.description('The rename replacement string that is used with the `rename_pattern`.'),
          ),
        ),
        restore_over_existing: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, the request can restore over destination indices and data streams that already exist, without closing or deleting them first.\nAn open destination index is closed and restored over in a single step.\nA destination data stream is deleted, together with its backing and failure store indices, and recreated from the snapshot.\n\nIt can't be combined with `rename_pattern`, `rename_replacement`, `include_global_state`, or `partial`.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ accepted: v.boolean(), snapshot: SnapshotRestoreSnapshotRestoreSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotStatus: t.procedure
    .input(
      v.object({
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ snapshots: v.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositoryStatus: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ snapshots: v.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshotStatus: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        snapshot: TypesNamesSchema,
        ignore_unavailable: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ snapshots: v.array(SnapshotTypesStatusSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerify: t.procedure
    .input(
      v.object({
        repository: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        nodes: v.pipe(
          v.record(v.string(), SnapshotVerifyRepositoryCompactNodeInfoSchema),
          v.description(
            'Information about the nodes connected to the snapshot repository.\nThe key is the ID of the node.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
