import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          storage: SearchableSnapshotsMountStorageOptionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('full_copy')),
          ),
          index: TypesIndexNameSchema.annotate({
            description:
              'The name of the index contained in the snapshot whose data is to be mounted.\nIf no `renamed_index` is specified, this name will also be used to create the new index.',
          }),
          renamed_index: Schema.optionalKey(
            TypesIndexNameSchema.annotate({
              description: 'The name of the index that will be created.',
            }),
          ),
          index_settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'The settings that should be added to the index when it is mounted.',
            }),
          ),
          ignore_index_settings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of settings that should be removed from the index when it is mounted.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshot: SearchableSnapshotsMountMountedSnapshotSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryCleanup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema.annotate({
            description: 'Statistics for cleanup operations.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshotCloneTargetSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          target_snapshot: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          indices: Schema.String.annotate({
            description:
              'A comma-separated list of indices to include in the snapshot.\nMulti-target syntax is supported.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNamesSchema,
          after: Schema.optionalKey(Schema.String),
          from_sort_value: Schema.optionalKey(Schema.String),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          index_details: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          index_names: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_repository: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          order: TypesSortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
          slm_policy_filter: Schema.optionalKey(TypesNameSchema),
          sort: SnapshotTypesSnapshotSortSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('start_time')),
          ),
          state: Schema.optionalKey(
            Schema.Union([
              SnapshotTypesSnapshotStateSchema,
              Schema.Array(SnapshotTypesSnapshotStateSchema),
            ]),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remaining: Schema.Number.annotate({
            description:
              'The number of remaining snapshots that were not returned due to size limits and that can be fetched by additional requests using the `next` field value.',
          }),
          total: Schema.Number.annotate({
            description:
              'The total number of snapshots that match the request when ignoring the size limit or `after` query parameter.',
          }),
          next: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the request contained a size limit and there might be more results, a `next` field will be added to the response.\nIt can be used as the `after` query parameter to fetch additional results.',
            }),
          ),
          responses: Schema.optionalKey(Schema.Array(SnapshotGetSnapshotResponseItemSchema)),
          snapshots: Schema.optionalKey(Schema.Array(SnapshotTypesSnapshotInfoSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepositorySnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          }),
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          }),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
            }),
          ),
          snapshot: Schema.optionalKey(
            SnapshotTypesSnapshotInfoSchema.annotate({
              description:
                'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          }),
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          }),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
            }),
          ),
          snapshot: Schema.optionalKey(
            SnapshotTypesSnapshotInfoSchema.annotate({
              description:
                'Snapshot information. Present when the request had `wait_for_completion` set to `true`',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepositorySnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNamesSchema,
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, SnapshotTypesRepositorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnapshotRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          body: SnapshotTypesRepositorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          body: SnapshotTypesRepositorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, SnapshotTypesRepositorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          blob_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          check_overwrite_protection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          concurrency: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          early_read_node_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(2))),
          max_blob_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10mb')),
          ),
          max_total_data_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ),
          rare_action_probability: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0.02)),
          ),
          rarely_abort_writes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          read_node_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          register_operation_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          seed: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blob_count: Schema.Number.annotate({
            description: 'The number of blobs written to the repository during the test.',
          }),
          blob_path: Schema.String.annotate({
            description:
              'The path in the repository under which all the blobs were written during the test.',
          }),
          concurrency: Schema.Number.annotate({
            description: 'The number of write operations performed concurrently during the test.',
          }),
          coordinating_node: SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema.annotate({
            description: 'The node that coordinated the analysis and performed the final cleanup.',
          }),
          delete_elapsed: TypesDurationSchema.annotate({
            description: 'The time it took to delete all the blobs in the container.',
          }),
          delete_elapsed_nanos: TypesDurationValueUnitNanosSchema.annotate({
            description:
              'The time it took to delete all the blobs in the container, in nanoseconds.',
          }),
          details: SnapshotRepositoryAnalyzeDetailsInfoSchema.annotate({
            description:
              'A description of every read and write operation performed during the test.',
          }),
          early_read_node_count: Schema.Number.annotate({
            description:
              'The limit on the number of nodes on which early read operations were performed after writing each blob.',
          }),
          issues_detected: Schema.Array(Schema.String).annotate({
            description:
              'A list of correctness issues detected, which is empty if the API succeeded.\nIt is included to emphasize that a successful response does not guarantee correct behaviour in future.',
          }),
          listing_elapsed: TypesDurationSchema.annotate({
            description: 'The time it took to retrieve a list of all the blobs in the container.',
          }),
          listing_elapsed_nanos: TypesDurationValueUnitNanosSchema.annotate({
            description:
              'The time it took to retrieve a list of all the blobs in the container, in nanoseconds.',
          }),
          max_blob_size: TypesByteSizeSchema.annotate({
            description: 'The limit on the size of a blob written during the test.',
          }),
          max_blob_size_bytes: Schema.Number.annotate({
            description: 'The limit, in bytes, on the size of a blob written during the test.',
          }),
          max_total_data_size: TypesByteSizeSchema.annotate({
            description: 'The limit on the total size of all blob written during the test.',
          }),
          max_total_data_size_bytes: Schema.Number.annotate({
            description:
              'The limit, in bytes, on the total size of all blob written during the test.',
          }),
          rare_action_probability: Schema.Number.annotate({
            description: 'The probability of performing rare actions during the test.',
          }),
          read_node_count: Schema.Number.annotate({
            description:
              'The limit on the number of nodes on which read operations were performed after writing each blob.',
          }),
          repository: Schema.String.annotate({
            description: 'The name of the repository that was the subject of the analysis.',
          }),
          seed: Schema.Number.annotate({
            description:
              'The seed for the pseudo-random number generator used to generate the operations used during the test.',
          }),
          summary: SnapshotRepositoryAnalyzeSummaryInfoSchema.annotate({
            description: 'A collection of statistics that summarize the results of the test.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerifyIntegrity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNamesSchema,
          blob_thread_pool_concurrency: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          index_snapshot_verification_concurrency: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          index_verification_concurrency: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_bytes_per_sec: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('10mb'))),
          max_failed_shard_snapshots: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          meta_thread_pool_concurrency: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          snapshot_verification_concurrency: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          verify_blob_contents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositorySnapshotRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to restore.\nIf `include_global_state` is `true`, the request restores all feature states in the snapshot by default.\nIf `include_global_state` is `false`, the request restores no feature states by default.\nNote that specifying an empty array will result in the default behavior.\nTo restore no feature states, regardless of the `include_global_state` value, specify an array containing only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_index_settings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The index settings to not restore from the snapshot.\nYou can't use this option to ignore `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, the request ignores any index or data stream in indices that's missing from the snapshot.\nIf `false`, the request returns an error for any missing index or data stream.",
          }),
          include_aliases: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the request restores aliases for any restored data streams and indices.\nIf `false`, the request doesn’t restore aliases.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, restore the cluster state. The cluster state includes:\n\n* Persistent cluster settings\n* Index templates\n* Legacy index templates\n* Ingest pipelines\n* Index lifecycle management (ILM) policies\n* Stored scripts\n* For snapshots taken after 7.12.0, feature states\n\nIf `include_global_state` is `true`, the restore operation merges the legacy index templates in your cluster with the templates contained in the snapshot, replacing any existing ones whose name matches one in the snapshot.\nIt completely removes all persistent settings, non-legacy index templates, ingest pipelines, and ILM lifecycle policies that exist in your cluster and replaces them with the corresponding items from the snapshot.\n\nUse the `feature_states` parameter to configure how feature states are restored.\n\nIf `include_global_state` is `true` and a snapshot was created without a global state then the restore request will fail.',
          }),
          index_settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description:
                "Index settings to add or change in restored indices, including backing indices.\nYou can't use this option to change `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            }),
          ),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of indices and data streams to restore.\nIt supports a multi-target syntax.\nThe default behavior is all regular indices and regular data streams in the snapshot.\n\nYou can't use this parameter to restore system indices or system data streams.\nUse `feature_states` instead.",
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available.\n\nIf true, it allows restoring a partial snapshot of indices with unavailable shards.\nOnly shards that were successfully included in the snapshot will be restored.\nAll missing shards will be recreated as empty.',
          }),
          rename_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A rename pattern to apply to restored data streams and indices.\nData streams and indices matching the rename pattern will be renamed according to `rename_replacement`.\n\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text, according to the `appendReplacement` logic.',
              jsonSchemaExternalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/util/regex/Matcher.html#appendReplacement-java.lang.StringBuffer-java.lang.String-',
              },
            }),
          ),
          rename_replacement: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rename replacement string that is used with the `rename_pattern`.',
            }),
          ),
          restore_over_existing: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, the request can restore over destination indices and data streams that already exist, without closing or deleting them first.\nAn open destination index is closed and restored over in a single step.\nA destination data stream is deleted, together with its backing and failure store indices, and recreated from the snapshot.\n\nIt can't be combined with `rename_pattern`, `rename_replacement`, `include_global_state`, or `partial`.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(Schema.Boolean),
          snapshot: Schema.optionalKey(SnapshotRestoreSnapshotRestoreSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshots: Schema.Array(SnapshotTypesStatusSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositoryStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshots: Schema.Array(SnapshotTypesStatusSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotRepositorySnapshotStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNamesSchema,
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshots: Schema.Array(SnapshotTypesStatusSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotRepositoryVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(
            Schema.String,
            SnapshotVerifyRepositoryCompactNodeInfoSchema,
          ).annotate({
            description:
              'Information about the nodes connected to the snapshot repository.\nThe key is the ID of the node.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
