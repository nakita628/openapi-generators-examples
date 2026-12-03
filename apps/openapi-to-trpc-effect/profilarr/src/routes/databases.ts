import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Database instance ID',
            }),
            uuid: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier',
            }),
            name: Schema.String.annotate({ description: 'Display name' }),
            repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
            sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Auto-sync interval in minutes (0 = manual only)',
            }),
            auto_pull: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Whether to automatically pull updates (0 or 1)',
            }),
            enabled: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Whether the database is active (0 or 1)',
            }),
            is_private: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Whether the repository is private (0 or 1)',
            }),
            local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Whether local ops editing is enabled (0 or 1)',
            }),
            git_user_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
            ),
            git_user_email: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
            ),
            conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
              description: 'How to handle conflicts between local tweaks and upstream updates',
            }),
            last_synced_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Last successful sync timestamp',
              }),
            ),
            created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
            updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
            hasPat: Schema.Boolean.annotate({
              description: 'Whether a personal access token is configured',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Display name (must be unique)' }),
          repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: "Git branch to clone (defaults to remote's default branch)",
            }),
          ),
          personal_access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
          ),
          git_user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          sync_strategy: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
          auto_pull: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to automatically pull updates' }),
          local_ops_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Force writes to local user ops even with a PAT (requires personal_access_token)',
          }),
          conflict_strategy: Schema.Literals(['override', 'align', 'ask'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('override')))
            .annotate({
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
          name: Schema.String.annotate({ description: 'Display name' }),
          repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
          sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Auto-sync interval in minutes (0 = manual only)',
          }),
          auto_pull: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether to automatically pull updates (0 or 1)',
          }),
          enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the database is active (0 or 1)',
          }),
          is_private: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the repository is private (0 or 1)',
          }),
          local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether local ops editing is enabled (0 or 1)',
          }),
          git_user_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
          ),
          conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
            description: 'How to handle conflicts between local tweaks and upstream updates',
          }),
          last_synced_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Last successful sync timestamp',
            }),
          ),
          created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
          updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
          hasPat: Schema.Boolean.annotate({
            description: 'Whether a personal access token is configured',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
          name: Schema.String.annotate({ description: 'Display name' }),
          repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
          sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Auto-sync interval in minutes (0 = manual only)',
          }),
          auto_pull: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether to automatically pull updates (0 or 1)',
          }),
          enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the database is active (0 or 1)',
          }),
          is_private: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the repository is private (0 or 1)',
          }),
          local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether local ops editing is enabled (0 or 1)',
          }),
          git_user_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
          ),
          conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
            description: 'How to handle conflicts between local tweaks and upstream updates',
          }),
          last_synced_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Last successful sync timestamp',
            }),
          ),
          created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
          updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
          hasPat: Schema.Boolean.annotate({
            description: 'Whether a personal access token is configured',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name (must be unique)' }),
          ),
          personal_access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
          ),
          git_user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          sync_strategy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Auto-sync interval in minutes (0 = manual only)',
            }),
          ),
          auto_pull: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to automatically pull updates' }),
          ),
          local_ops_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Force writes to local user ops even with a PAT (requires personal_access_token)',
            }),
          ),
          conflict_strategy: Schema.optionalKey(
            Schema.Literals(['override', 'align', 'ask']).annotate({
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
          uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
          name: Schema.String.annotate({ description: 'Display name' }),
          repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
          sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Auto-sync interval in minutes (0 = manual only)',
          }),
          auto_pull: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether to automatically pull updates (0 or 1)',
          }),
          enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the database is active (0 or 1)',
          }),
          is_private: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether the repository is private (0 or 1)',
          }),
          local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Whether local ops editing is enabled (0 or 1)',
          }),
          git_user_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
          ),
          conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
            description: 'How to handle conflicts between local tweaks and upstream updates',
          }),
          last_synced_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Last successful sync timestamp',
            }),
          ),
          created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
          updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
          hasPat: Schema.Boolean.annotate({
            description: 'Whether a personal access token is configured',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesIdSync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
