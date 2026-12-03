import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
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
          auto_pull: z
            .int()
            .meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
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
          hasPat: z
            .boolean()
            .meta({ description: 'Whether a personal access token is configured' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesId: t.procedure
    .input(z.object({ id: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDatabasesId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesIdSync: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        jobId: z.int().meta({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
