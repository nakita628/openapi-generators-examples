import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonIndicesSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonIndexSettingsSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotCommonRepositorySchema,
  SnapshotCommonRepositorySettingsSchema,
  SnapshotCommonSnapshotInfoSchema,
  SnapshotCommonSnapshotStatusSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
} from '../components'

export const getSnapshot = os
  .route({
    method: 'GET',
    path: '/_snapshot',
    description: 'Returns information about a snapshot repository.',
  })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.record(v.string(), SnapshotCommonRepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotStatus = os
  .route({
    method: 'GET',
    path: '/_snapshot/_status',
    description: 'Returns information about the status of a snapshot.',
  })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ snapshots: v.array(SnapshotCommonSnapshotStatusSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotRepository = os
  .route({
    method: 'GET',
    path: '/_snapshot/{repository}',
    description: 'Returns information about a snapshot repository.',
  })
  .input(
    v.object({
      repository: CommonNamesSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.record(v.string(), SnapshotCommonRepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotRepository = os
  .route({
    method: 'POST',
    path: '/_snapshot/{repository}',
    description: 'Creates a snapshot repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      verify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      type: v.string(),
      settings: SnapshotCommonRepositorySettingsSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSnapshotRepository = os
  .route({
    method: 'PUT',
    path: '/_snapshot/{repository}',
    description: 'Creates a snapshot repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      verify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      type: v.string(),
      settings: SnapshotCommonRepositorySettingsSchema,
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotRepository = os
  .route({
    method: 'DELETE',
    path: '/_snapshot/{repository}',
    description: 'Deletes a snapshot repository.',
  })
  .input(
    v.object({
      repository: CommonNamesSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotRepositoryCleanup = os
  .route({
    method: 'POST',
    path: '/_snapshot/{repository}/_cleanup',
    description: 'Removes any stale data from a snapshot repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotRepositoryStatus = os
  .route({
    method: 'GET',
    path: '/_snapshot/{repository}/_status',
    description: 'Returns information about the status of a snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ snapshots: v.array(SnapshotCommonSnapshotStatusSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotRepositoryVerify = os
  .route({
    method: 'POST',
    path: '/_snapshot/{repository}/_verify',
    description: 'Verifies a repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ nodes: v.record(v.string(), SnapshotVerifyRepositoryCompactNodeInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotRepositorySnapshot = os
  .route({
    method: 'GET',
    path: '/_snapshot/{repository}/{snapshot}',
    description: 'Returns information about a snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNamesSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      verbose: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ snapshots: v.array(SnapshotCommonSnapshotInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotRepositorySnapshot = os
  .route({
    method: 'POST',
    path: '/_snapshot/{repository}/{snapshot}',
    description: 'Creates a snapshot within an existing repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      ignore_unavailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
          ),
        ),
      ),
      include_global_state: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          ),
        ),
      ),
      indices: v.optional(CommonIndicesSchema),
      feature_states: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
          ),
        ),
      ),
      metadata: v.optional(CommonMetadataSchema),
      partial: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          ),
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
            'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
          ),
        ),
        snapshot: SnapshotCommonSnapshotInfoSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSnapshotRepositorySnapshot = os
  .route({
    method: 'PUT',
    path: '/_snapshot/{repository}/{snapshot}',
    description: 'Creates a snapshot within an existing repository.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      ignore_unavailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
          ),
        ),
      ),
      include_global_state: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          ),
        ),
      ),
      indices: v.optional(CommonIndicesSchema),
      feature_states: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
          ),
        ),
      ),
      metadata: v.optional(CommonMetadataSchema),
      partial: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          ),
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
            'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
          ),
        ),
        snapshot: SnapshotCommonSnapshotInfoSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotRepositorySnapshot = os
  .route({
    method: 'DELETE',
    path: '/_snapshot/{repository}/{snapshot}',
    description: 'Deletes a snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSnapshotRepositorySnapshotCloneTargetSnapshot = os
  .route({
    method: 'PUT',
    path: '/_snapshot/{repository}/{snapshot}/_clone/{target_snapshot}',
    description:
      'Creates a clone of all or part of a snapshot in the same repository as the original snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNameSchema,
      target_snapshot: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      indices: v.string(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotRepositorySnapshotRestore = os
  .route({
    method: 'POST',
    path: '/_snapshot/{repository}/{snapshot}/_restore',
    description: 'Restores a snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      ignore_index_settings: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-delimited list of index settings to ignore when restoring indexes from a snapshot.',
          ),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'How to handle data streams or indexes that are missing or closed. \nWhen `false`, the request returns an error for any data stream or index that is missing or closed. \nWhen `true`, the request ignores data streams and indexes in indexes that are missing or closed. ',
          ),
        ),
      ),
      include_aliases: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'How to handle index aliases from the original snapshot. \nWhen `true`, index aliases from the original snapshot are restored. \nWhen `false`, aliases along with associated indexes are not restored. ',
          ),
        ),
      ),
      include_global_state: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to restore the current cluster state. When `false`, the cluster state is not restored. \nWhen `true`, the current cluster state is restored. ',
          ),
        ),
      ),
      index_settings: v.optional(IndicesCommonIndexSettingsSchema),
      indices: v.optional(CommonIndicesSchema),
      partial: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'How the restore operation will behave if indexes in the snapshot do not have all primary shards available.\nWhen `false`, the entire restore operation fails if any indexes in the snapshot do not have all primary shards available.\nWhen `true`, allows the restoration of a partial snapshot of indexes with unavailable shards. Only shards that were successfully included in the snapshot are restored. \nAll missing shards are recreated as empty. By default, the entire restore operation fails if one or more indexes included in the snapshot do not have all primary shards available. To change this behavior, set `partial` to `true`.',
          ),
        ),
      ),
      rename_pattern: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The pattern to apply to the restored data streams and indexes. Data streams and indexes matching the rename pattern will be renamed according to the `rename_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nThe request fails if two or more data streams or indexes are renamed into the same name.\nIf you rename a restored data stream, its backing indexes are also renamed. For example, if you rename the logs data stream to `recovered-logs`, the backing index `.ds-logs-1` is renamed to `.ds-recovered-logs-1`.\nIf you rename a restored stream, ensure an index template matches the new stream name. If there are no matching index template names, the stream cannot roll over and new backing indexes are not created.',
          ),
        ),
      ),
      rename_replacement: v.optional(
        v.pipe(v.string(), v.description('The rename replacement string.')),
      ),
      rename_alias_pattern: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The pattern to apply to the restored aliases. Aliases matching the rename pattern will be renamed according to the `rename_alias_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nIf two or more aliases are renamed into the same name, these aliases will be merged into one.',
          ),
        ),
      ),
      rename_alias_replacement: v.optional(
        v.pipe(v.string(), v.description('The rename replacement string for aliases.')),
      ),
      source_remote_store_repository: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the remote store repository of the source index being restored. If not provided, the Snapshot Restore API will use the repository that was registered when the snapshot was created.',
          ),
        ),
      ),
      storage_type: v.optional(
        v.pipe(
          v.optional(v.string(), 'local'),
          v.description(
            "Where will be the authoritative store of the restored indexes' data.\nA value of `local` indicates that all snapshot metadata and index data will be downloaded to local storage.\nA value of `remote_snapshot` indicates that snapshot metadata will be downloaded to the cluster, but the remote repository will remain the authoritative store of the index data. Data will be downloaded and cached as necessary to service queries. At least one node in the cluster must be configured with the search role in order to restore a snapshot using the type `remote_snapshot`.",
          ),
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
            'Returns `true` if the restore was accepted. Present when the request had `wait_for_completion` set to `false`.',
          ),
        ),
        snapshot: SnapshotRestoreSnapshotRestoreSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotRepositorySnapshotStatus = os
  .route({
    method: 'GET',
    path: '/_snapshot/{repository}/{snapshot}/_status',
    description: 'Returns information about the status of a snapshot.',
  })
  .input(
    v.object({
      repository: CommonNameSchema,
      snapshot: CommonNamesSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ snapshots: v.array(SnapshotCommonSnapshotStatusSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
