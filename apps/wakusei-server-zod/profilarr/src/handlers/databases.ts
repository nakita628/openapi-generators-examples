import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.array(
      z.object({
        id: z.int().meta({ description: 'Database instance ID' }),
        uuid: z.uuid().meta({ description: 'Unique identifier' }),
        name: z.string().meta({ description: 'Display name' }),
        repository_url: z.string().meta({ description: 'GitHub repository URL' }),
        sync_strategy: z
          .int()
          .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
        auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
        enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
        is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
        local_ops_enabled: z
          .int()
          .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
        git_user_name: z
          .string()
          .nullable()
          .meta({ description: 'Git user name for commits' })
          .exactOptional(),
        git_user_email: z
          .string()
          .nullable()
          .meta({ description: 'Git user email for commits' })
          .exactOptional(),
        conflict_strategy: z
          .enum(['override', 'align', 'ask'])
          .meta({
            description: 'How to handle conflicts between local tweaks and upstream updates',
          }),
        last_synced_at: z
          .string()
          .nullable()
          .meta({ description: 'Last successful sync timestamp' })
          .exactOptional(),
        created_at: z.string().meta({ description: 'Creation timestamp' }),
        updated_at: z.string().meta({ description: 'Last update timestamp' }),
        hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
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
    z.object({
      name: z.string().meta({ description: 'Display name (must be unique)' }),
      repository_url: z.string().meta({ description: 'GitHub repository URL' }),
      branch: z
        .string()
        .meta({ description: "Git branch to clone (defaults to remote's default branch)" })
        .exactOptional(),
      personal_access_token: z
        .string()
        .meta({ description: 'GitHub PAT for private repos and push access' })
        .exactOptional(),
      git_user_name: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      git_user_email: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      sync_strategy: z
        .int()
        .default(0)
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
        .exactOptional(),
      auto_pull: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to automatically pull updates' })
        .exactOptional(),
      local_ops_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
        })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .default('override')
        .meta({
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'Database instance ID' }),
      uuid: z.uuid().meta({ description: 'Unique identifier' }),
      name: z.string().meta({ description: 'Display name' }),
      repository_url: z.string().meta({ description: 'GitHub repository URL' }),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
      auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
      enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
      is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
      local_ops_enabled: z
        .int()
        .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
      git_user_name: z
        .string()
        .nullable()
        .meta({ description: 'Git user name for commits' })
        .exactOptional(),
      git_user_email: z
        .string()
        .nullable()
        .meta({ description: 'Git user email for commits' })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
      last_synced_at: z
        .string()
        .nullable()
        .meta({ description: 'Last successful sync timestamp' })
        .exactOptional(),
      created_at: z.string().meta({ description: 'Creation timestamp' }),
      updated_at: z.string().meta({ description: 'Last update timestamp' }),
      hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'Database instance ID' }),
      uuid: z.uuid().meta({ description: 'Unique identifier' }),
      name: z.string().meta({ description: 'Display name' }),
      repository_url: z.string().meta({ description: 'GitHub repository URL' }),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
      auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
      enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
      is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
      local_ops_enabled: z
        .int()
        .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
      git_user_name: z
        .string()
        .nullable()
        .meta({ description: 'Git user name for commits' })
        .exactOptional(),
      git_user_email: z
        .string()
        .nullable()
        .meta({ description: 'Git user email for commits' })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
      last_synced_at: z
        .string()
        .nullable()
        .meta({ description: 'Last successful sync timestamp' })
        .exactOptional(),
      created_at: z.string().meta({ description: 'Creation timestamp' }),
      updated_at: z.string().meta({ description: 'Last update timestamp' }),
      hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().meta({ description: 'Display name (must be unique)' }).exactOptional(),
      personal_access_token: z
        .string()
        .meta({ description: 'GitHub PAT for private repos and push access' })
        .exactOptional(),
      git_user_name: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      git_user_email: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
        .exactOptional(),
      auto_pull: z
        .boolean()
        .meta({ description: 'Whether to automatically pull updates' })
        .exactOptional(),
      local_ops_enabled: z
        .boolean()
        .meta({
          description:
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
        })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'Database instance ID' }),
      uuid: z.uuid().meta({ description: 'Unique identifier' }),
      name: z.string().meta({ description: 'Display name' }),
      repository_url: z.string().meta({ description: 'GitHub repository URL' }),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
      auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
      enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
      is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
      local_ops_enabled: z
        .int()
        .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
      git_user_name: z
        .string()
        .nullable()
        .meta({ description: 'Git user name for commits' })
        .exactOptional(),
      git_user_email: z
        .string()
        .nullable()
        .meta({ description: 'Git user email for commits' })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
      last_synced_at: z
        .string()
        .nullable()
        .meta({ description: 'Last successful sync timestamp' })
        .exactOptional(),
      created_at: z.string().meta({ description: 'Creation timestamp' }),
      updated_at: z.string().meta({ description: 'Last update timestamp' }),
      hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      jobId: z.int().meta({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
