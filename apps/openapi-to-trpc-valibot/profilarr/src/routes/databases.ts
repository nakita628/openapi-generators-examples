import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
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
          hasPat: v.pipe(
            v.boolean(),
            v.description('Whether a personal access token is configured'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesIdSync: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        jobId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
