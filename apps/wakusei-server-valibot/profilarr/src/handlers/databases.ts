import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDatabases = os
  .route({
    method: 'GET',
    path: '/databases',
    tags: ['Databases'],
    summary: 'List Databases',
    description:
      'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
    successDescription: 'List of linked databases',
  })
  .output(
    v.array(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier'),
        ),
        name: v.pipe(v.string(), v.description('Display name')),
        repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
        sync_strategy: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Auto-sync interval in minutes (0 = manual only)'),
        ),
        auto_pull: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Whether to automatically pull updates (0 or 1)'),
        ),
        enabled: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Whether the database is active (0 or 1)'),
        ),
        is_private: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Whether the repository is private (0 or 1)'),
        ),
        local_ops_enabled: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Whether local ops editing is enabled (0 or 1)'),
        ),
        git_user_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
        ),
        git_user_email: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
        ),
        conflict_strategy: v.pipe(
          v.picklist(['override', 'align', 'ask']),
          v.description('How to handle conflicts between local tweaks and upstream updates'),
        ),
        last_synced_at: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
        ),
        created_at: v.pipe(v.string(), v.description('Creation timestamp')),
        updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
        hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabases = os
  .route({
    method: 'POST',
    path: '/databases',
    tags: ['Databases'],
    summary: 'Link Database',
    description:
      'Clones the repository, validates its PCD manifest, and processes dependencies.\nThis is synchronous and may take several seconds for large repositories.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
    successStatus: 201,
    successDescription: 'Database linked',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Display name (must be unique)')),
      repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
      branch: v.optional(
        v.pipe(
          v.string(),
          v.description("Git branch to clone (defaults to remote's default branch)"),
        ),
      ),
      personal_access_token: v.optional(
        v.pipe(v.string(), v.description('GitHub PAT for private repos and push access')),
      ),
      git_user_name: v.optional(
        v.pipe(v.string(), v.description('Required when personal_access_token is set')),
      ),
      git_user_email: v.optional(
        v.pipe(v.string(), v.description('Required when personal_access_token is set')),
      ),
      sync_strategy: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to automatically pull updates'),
      ),
      local_ops_enabled: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
      ),
      conflict_strategy: v.pipe(
        v.optional(v.picklist(['override', 'align', 'ask']), 'override'),
        v.description(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier'),
      ),
      name: v.pipe(v.string(), v.description('Display name')),
      repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
      sync_strategy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether to automatically pull updates (0 or 1)'),
      ),
      enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the database is active (0 or 1)'),
      ),
      is_private: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the repository is private (0 or 1)'),
      ),
      local_ops_enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether local ops editing is enabled (0 or 1)'),
      ),
      git_user_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
      ),
      git_user_email: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
      ),
      conflict_strategy: v.pipe(
        v.picklist(['override', 'align', 'ask']),
        v.description('How to handle conflicts between local tweaks and upstream updates'),
      ),
      last_synced_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
      ),
      created_at: v.pipe(v.string(), v.description('Creation timestamp')),
      updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
      hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatabasesId = os
  .route({
    method: 'GET',
    path: '/databases/{id}',
    tags: ['Databases'],
    summary: 'Get Database',
    description:
      'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
    successDescription: 'Database detail',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier'),
      ),
      name: v.pipe(v.string(), v.description('Display name')),
      repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
      sync_strategy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether to automatically pull updates (0 or 1)'),
      ),
      enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the database is active (0 or 1)'),
      ),
      is_private: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the repository is private (0 or 1)'),
      ),
      local_ops_enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether local ops editing is enabled (0 or 1)'),
      ),
      git_user_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
      ),
      git_user_email: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
      ),
      conflict_strategy: v.pipe(
        v.picklist(['override', 'align', 'ask']),
        v.description('How to handle conflicts between local tweaks and upstream updates'),
      ),
      last_synced_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
      ),
      created_at: v.pipe(v.string(), v.description('Creation timestamp')),
      updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
      hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatabasesId = os
  .route({
    method: 'DELETE',
    path: '/databases/{id}',
    tags: ['Databases'],
    summary: 'Unlink Database',
    description:
      'Removes the database row, deletes the cloned repository from disk,\nand cancels any scheduled sync jobs.\n',
    successStatus: 204,
    successDescription: 'Database unlinked',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatabasesId = os
  .route({
    method: 'PATCH',
    path: '/databases/{id}',
    tags: ['Databases'],
    summary: 'Update Database',
    description:
      'Partial update. Only the provided fields are changed. Unknown fields\nare silently ignored.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
    successDescription: 'Database updated',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Display name (must be unique)'))),
      personal_access_token: v.optional(
        v.pipe(v.string(), v.description('GitHub PAT for private repos and push access')),
      ),
      git_user_name: v.optional(
        v.pipe(v.string(), v.description('Required when personal_access_token is set')),
      ),
      git_user_email: v.optional(
        v.pipe(v.string(), v.description('Required when personal_access_token is set')),
      ),
      sync_strategy: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Auto-sync interval in minutes (0 = manual only)'),
        ),
      ),
      auto_pull: v.optional(
        v.pipe(v.boolean(), v.description('Whether to automatically pull updates')),
      ),
      local_ops_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
          ),
        ),
      ),
      conflict_strategy: v.optional(
        v.pipe(
          v.picklist(['override', 'align', 'ask']),
          v.description(
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier'),
      ),
      name: v.pipe(v.string(), v.description('Display name')),
      repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
      sync_strategy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether to automatically pull updates (0 or 1)'),
      ),
      enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the database is active (0 or 1)'),
      ),
      is_private: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the repository is private (0 or 1)'),
      ),
      local_ops_enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether local ops editing is enabled (0 or 1)'),
      ),
      git_user_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
      ),
      git_user_email: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
      ),
      conflict_strategy: v.pipe(
        v.picklist(['override', 'align', 'ask']),
        v.description('How to handle conflicts between local tweaks and upstream updates'),
      ),
      last_synced_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
      ),
      created_at: v.pipe(v.string(), v.description('Creation timestamp')),
      updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
      hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatabasesIdSync = os
  .route({
    method: 'POST',
    path: '/databases/{id}/sync',
    tags: ['Databases'],
    summary: 'Trigger Sync',
    description:
      'Async. Enqueues a `pcd.sync` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion.\n',
    successStatus: 202,
    successDescription: 'Sync job enqueued',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.object({
      jobId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
