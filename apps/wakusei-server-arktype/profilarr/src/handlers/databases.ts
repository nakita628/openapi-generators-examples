import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type(
      type({
        id: type('number.integer').describe('Database instance ID'),
        uuid: type('string.uuid').describe('Unique identifier'),
        name: type('string').describe('Display name'),
        repository_url: type('string').describe('GitHub repository URL'),
        sync_strategy: type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        auto_pull: type('number.integer').describe(
          'Whether to automatically pull updates (0 or 1)',
        ),
        enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
        is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
        local_ops_enabled: type('number.integer').describe(
          'Whether local ops editing is enabled (0 or 1)',
        ),
        'git_user_name?': type('string | null').describe('Git user name for commits'),
        'git_user_email?': type('string | null').describe('Git user email for commits'),
        conflict_strategy: type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts between local tweaks and upstream updates',
        ),
        'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
        hasPat: type('boolean').describe('Whether a personal access token is configured'),
      }),
    ).array(),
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
    type({
      name: type('string').describe('Display name (must be unique)'),
      repository_url: type('string').describe('GitHub repository URL'),
      'branch?': type('string').describe(
        "Git branch to clone (defaults to remote's default branch)",
      ),
      'personal_access_token?': type('string').describe(
        'GitHub PAT for private repos and push access',
      ),
      'git_user_name?': type('string').describe('Required when personal_access_token is set'),
      'git_user_email?': type('string').describe('Required when personal_access_token is set'),
      'sync_strategy?': type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
      'local_ops_enabled?': type('boolean').describe(
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      ),
      'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      ),
    }),
  )
  .output(
    type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe('Display name (must be unique)'),
      'personal_access_token?': type('string').describe(
        'GitHub PAT for private repos and push access',
      ),
      'git_user_name?': type('string').describe('Required when personal_access_token is set'),
      'git_user_email?': type('string').describe('Required when personal_access_token is set'),
      'sync_strategy?': type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
      'local_ops_enabled?': type('boolean').describe(
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      ),
      'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      ),
    }),
  )
  .output(
    type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      jobId: type('number.integer').describe('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
