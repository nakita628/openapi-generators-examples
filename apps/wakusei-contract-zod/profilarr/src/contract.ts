import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getArr: oc
    .route({
      method: 'GET',
      path: '/arr',
      tags: ['Arr'],
      summary: 'List Arr Instances',
      description:
        'Returns all Arr instances (Radarr/Sonarr) with secrets stripped.\n\n**Use cases:**\n- Dashboard widgets showing connected instances\n- Automation scripts checking instance state\n- Prerequisite checks (e.g. onboarding)\n\n**Behavior:**\n- Returns an empty array if no instances are connected\n- The `api_key`, `basic_auth_username`, and `basic_auth_password` fields are never included\n',
      successDescription: 'List of Arr instances',
    })
    .output(
      z.array(
        z.object({
          id: z.int().meta({ description: 'Instance ID' }),
          name: z.string().meta({ description: 'Display name' }),
          type: z.enum(['radarr', 'sonarr']).meta({ description: 'Type of Arr instance' }),
          url: z
            .string()
            .meta({ description: "Instance URL used by Profilarr's backend for API calls" }),
          external_url: z
            .string()
            .nullable()
            .meta({
              description:
                'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
              examples: ['https://radarr.example.com'],
            })
            .exactOptional(),
          tags: z.string().nullable().meta({ description: 'JSON array of tags' }).exactOptional(),
          enabled: z.int().meta({ description: 'Whether the instance is active (0 or 1)' }),
          library_refresh_interval: z
            .int()
            .meta({ description: 'Library cache refresh interval in minutes (0 = manual)' }),
          library_last_refreshed_at: z
            .string()
            .nullable()
            .meta({ description: 'Last library refresh timestamp' })
            .exactOptional(),
          detected_version: z
            .string()
            .nullable()
            .meta({
              description:
                'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
              examples: ['5.0.0.2569'],
            })
            .exactOptional(),
          detected_api: z
            .string()
            .nullable()
            .meta({
              description:
                "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
              examples: ['v5'],
            })
            .exactOptional(),
          detected_at: z
            .string()
            .nullable()
            .meta({ description: 'When the last successful version probe ran' })
            .exactOptional(),
          created_at: z.string().meta({ description: 'Creation timestamp' }),
          updated_at: z.string().meta({ description: 'Last update timestamp' }),
        }),
      ),
    ),
  getDatabases: oc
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
    ),
  postDatabases: oc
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
  getDatabasesId: oc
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
  deleteDatabasesId: oc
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
    ),
  patchDatabasesId: oc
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
  postDatabasesIdSync: oc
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
    ),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['System'],
      summary: 'Health Check',
      description:
        'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
      successDescription: 'System is healthy or degraded (status field indicates which)',
    })
    .output(
      z.object({
        status: z
          .enum(['healthy', 'degraded', 'unhealthy'])
          .meta({ description: 'Overall health status' }),
        timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current server time' }),
      }),
    ),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['System'],
      summary: 'System Status',
      description:
        'Single-call overview designed for dashboard integrations (e.g. Homepage).\nThe `drift` field on each arr is reserved for future use and always null.\n',
      successDescription: 'System status',
    })
    .output(
      z.object({
        version: z.string().meta({ description: 'Application version' }),
        uptime: z.int().meta({ description: 'Server uptime in seconds' }),
        timezone: z
          .string()
          .meta({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
        databases: z.array(
          z.object({
            id: z.int().meta({ description: 'Database instance ID' }),
            name: z.string().meta({ description: 'Display name' }),
            enabled: z.boolean().meta({ description: 'Whether the database is active' }),
            lastSyncedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Last successful sync check timestamp' }),
            syncStrategy: z.enum(['manual', 'auto']).meta({ description: 'Sync strategy' }),
            counts: z.object({
              customFormats: z.int().meta({ description: 'Number of custom formats' }),
              qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
              regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
              delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
            }),
          }),
        ),
        arrs: z.array(
          z.object({
            id: z.int().meta({ description: 'Arr instance ID' }),
            name: z.string().meta({ description: 'Display name' }),
            type: z.enum(['radarr', 'sonarr']).meta({ description: 'Arr application type' }),
            enabled: z.boolean().meta({ description: 'Whether the instance is active' }),
            sync: z.object({
              qualityProfiles: z.object({
                count: z.int().meta({ description: 'Number of synced quality profiles' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
              delayProfiles: z.object({
                configured: z
                  .boolean()
                  .meta({ description: 'Whether this sync section has been configured' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
              mediaManagement: z.object({
                configured: z
                  .boolean()
                  .meta({ description: 'Whether this sync section has been configured' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
            }),
            drift: z
              .xor([
                z.object({
                  lastCheckedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When drift was last checked' }),
                  drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
                  details: z.object({
                    qualityProfiles: z
                      .int()
                      .meta({ description: 'Number of drifted quality profiles' }),
                    delayProfiles: z
                      .int()
                      .meta({ description: 'Number of drifted delay profiles' }),
                    mediaManagement: z
                      .int()
                      .meta({ description: 'Number of drifted media management configs' }),
                  }),
                }),
                z.null(),
              ])
              .meta({ description: 'Drift detection result (null until implemented)' }),
          }),
        ),
        jobs: z.object({
          active: z.int().meta({ description: 'Number of currently running jobs' }),
          queued: z.int().meta({ description: 'Number of queued jobs' }),
          nextRunAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Earliest scheduled job run time' }),
        }),
        backups: z.object({
          enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
          lastBackupAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Timestamp of last backup' }),
        }),
        announcements: z.object({
          unread: z
            .int()
            .meta({
              description:
                "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
            }),
        }),
      }),
    ),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      tags: ['System'],
      summary: 'OpenAPI Specification',
      description:
        'Returns the resolved OpenAPI 3.1 spec as a single JSON document.\nUseful for generating client SDKs or feeding to documentation tools.\n',
      successDescription: 'OpenAPI specification',
    })
    .output(z.object({})),
  getJobsId: oc
    .route({
      method: 'GET',
      path: '/jobs/{id}',
      tags: ['Jobs'],
      summary: 'Get Job Status',
      description:
        'Returns the current status of a job queue entry.\n\n**Use cases:**\n- Polling for completion after creating a backup\n- Checking if a scheduled job has run\n- Inspecting job errors after failure\n\n**Behavior:**\n- Returns the job queue record with its current status\n- If the job has executed, `result` includes the latest run history\n- If the job is still queued or running, `result` is null\n',
      successDescription: 'Job found',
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
        id: z.int().meta({ description: 'Job queue ID' }),
        jobType: z
          .string()
          .meta({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
        status: z
          .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
          .meta({ description: 'Current state of the job in the queue' }),
        source: z
          .enum(['manual', 'schedule', 'system'])
          .meta({ description: 'How the job was triggered' }),
        createdAt: z.string().meta({ description: 'When the job was enqueued' }),
        startedAt: z
          .string()
          .nullable()
          .meta({ description: 'When execution started (null if still queued)' }),
        finishedAt: z
          .string()
          .nullable()
          .meta({ description: 'When execution finished (null if not yet complete)' }),
        result: z
          .xor([
            z.object({
              status: z
                .enum(['success', 'failure', 'skipped', 'cancelled'])
                .meta({ description: 'Outcome of the job execution' }),
              output: z
                .string()
                .nullable()
                .meta({ description: 'Human-readable output from the handler' }),
              error: z.string().nullable().meta({ description: 'Error message if the job failed' }),
              durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
            }),
            z.null(),
          ])
          .meta({ description: 'Latest run result, or null if the job has not executed yet' }),
      }),
    ),
  getBackups: oc
    .route({
      method: 'GET',
      path: '/backups',
      tags: ['Backups'],
      summary: 'List Backups',
      successDescription: 'List of backup files, sorted newest first',
    })
    .output(
      z.array(
        z.object({
          filename: z
            .string()
            .meta({
              description: 'Backup archive filename',
              examples: ['backup-2026-03-15-100005.tar.gz'],
            }),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'File modification time (when the backup was created)' }),
          size: z.int().meta({ description: 'File size in bytes' }),
          sizeFormatted: z
            .string()
            .meta({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
        }),
      ),
    ),
  postBackups: oc
    .route({
      method: 'POST',
      path: '/backups',
      tags: ['Backups'],
      summary: 'Create Backup',
      description:
        'Async. Enqueues a `backup.create` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion. The backup includes a\nsanitized database copy with all secrets stripped.\n',
      successStatus: 202,
      successDescription: 'Backup job enqueued',
    })
    .output(
      z.object({
        jobId: z
          .int()
          .meta({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
      }),
    ),
  getBackupsFilename: oc
    .route({
      method: 'GET',
      path: '/backups/{filename}',
      tags: ['Backups'],
      summary: 'Download Backup',
      description:
        'Download a backup archive. The local file on disk is full-fidelity, but\nthe downloaded copy is sanitized on the fly so it is safer to share.\nThe following are removed from the downloaded archive:\n\n- Arr instances (URLs, API keys, sync configs, drift state, rename and\n  cleanup history)\n- Notification services (webhook URLs, tokens, history)\n- User accounts and active sessions\n- Personal access tokens for linked databases\n- AI and TMDB API keys\n\nThe local archive on the server is not modified. Restoring the\ndownloaded file on a different host will require re-adding the removed\nitems.\n',
      successDescription: 'Sanitized backup file download',
    })
    .input(z.object({ filename: z.string() })),
  deleteBackupsFilename: oc
    .route({
      method: 'DELETE',
      path: '/backups/{filename}',
      tags: ['Backups'],
      summary: 'Delete Backup',
      successDescription: 'Backup deleted',
    })
    .input(z.object({ filename: z.string() }))
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
  postBackupsUpload: oc
    .route({
      method: 'POST',
      path: '/backups/upload',
      tags: ['Backups'],
      summary: 'Upload Backup',
      description:
        'Only `.tar.gz` files, max 1GB. Archive contents are scanned for path\ntraversal entries (zip slip protection). Files without a `backup-` prefix\nare renamed to `backup-uploaded-{timestamp}.tar.gz`. Duplicates rejected.\n',
      successStatus: 201,
      successDescription: 'Backup uploaded',
    })
    .output(
      z.object({
        filename: z.string().meta({ description: 'Stored filename (may differ from upload name)' }),
        size: z.int().meta({ description: 'File size in bytes' }),
        sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
      }),
    ),
  getBackupsSettings: oc
    .route({
      method: 'GET',
      path: '/backups/settings',
      tags: ['Backups'],
      summary: 'Get Backup Settings',
      successDescription: 'Current backup settings',
    })
    .output(
      z.object({
        schedule: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .meta({ description: 'How often automatic backups run' }),
        retentionDays: z
          .int()
          .min(1)
          .max(365)
          .meta({ description: 'Days to keep backups before cleanup deletes them' }),
        enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
        includeDatabase: z
          .boolean()
          .meta({ description: 'Whether to include the database in backups' }),
        compressionEnabled: z
          .boolean()
          .meta({ description: 'Whether backup compression is enabled' }),
      }),
    ),
  patchBackupsSettings: oc
    .route({
      method: 'PATCH',
      path: '/backups/settings',
      tags: ['Backups'],
      summary: 'Update Backup Settings',
      description:
        'Partial update. After saving, backup jobs are rescheduled to match the\nnew settings.\n',
      successDescription: 'Updated backup settings',
    })
    .input(
      z
        .object({
          schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
          retentionDays: z.int().min(1).max(365).exactOptional(),
          enabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'All fields are optional. Only provided fields are updated.' }),
    )
    .output(
      z.object({
        schedule: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .meta({ description: 'How often automatic backups run' }),
        retentionDays: z
          .int()
          .min(1)
          .max(365)
          .meta({ description: 'Days to keep backups before cleanup deletes them' }),
        enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
        includeDatabase: z
          .boolean()
          .meta({ description: 'Whether to include the database in backups' }),
        compressionEnabled: z
          .boolean()
          .meta({ description: 'Whether backup compression is enabled' }),
      }),
    ),
  getAnnouncements: oc
    .route({
      method: 'GET',
      path: '/announcements',
      tags: ['Announcements'],
      summary: 'List Announcements',
      description:
        'Visible announcements only: withdrawn, expired, and version-incompatible\nentries are filtered out server-side. Bodies are not included; use the\ndetail endpoint to fetch one.\n',
      successDescription: 'Visible announcements, newest first.',
    })
    .output(
      z.array(
        z
          .object({
            id: z.string().meta({ description: 'ULID, immutable once published.' }),
            title: z.string(),
            severity: z
              .enum(['info', 'warning', 'critical'])
              .meta({
                description:
                  'Severity level. `critical` is reserved for genuine break-glass messages.',
              }),
            publishedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ISO-8601 UTC. Drives sort order.' }),
            expiresAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Null = no expiry.' }),
            minVersion: z
              .string()
              .nullable()
              .meta({ description: 'Minimum running version for this announcement to apply.' }),
            maxVersion: z
              .string()
              .nullable()
              .meta({ description: 'Maximum running version for this announcement to apply.' }),
            link: z.url().nullable().meta({ description: 'Optional external "Read more" URL.' }),
            readAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the announcement was opened in the app. Null = unread.' }),
          })
          .meta({ description: 'Announcement without body. Returned by the list endpoint.' }),
      ),
    ),
  getAnnouncementsId: oc
    .route({
      method: 'GET',
      path: '/announcements/{id}',
      tags: ['Announcements'],
      summary: 'Get Announcement',
      description:
        'Returns the full announcement including its markdown body. The body\nis lazy-fetched from the bulletin repo on first call and cached\nlocally; subsequent calls read from cache.\n\n404 is returned for unknown ids and for ids that have not yet been\ningested by the fetch job (e.g. calling the API between a new\nbulletin PR merging and the next scheduled reconcile).\n',
      successDescription: 'Announcement detail with body.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          id: z.string(),
          title: z.string(),
          severity: z
            .enum(['info', 'warning', 'critical'])
            .meta({
              description:
                'Severity level. `critical` is reserved for genuine break-glass messages.',
            }),
          publishedAt: z.iso.datetime({ offset: true }),
          expiresAt: z.iso.datetime({ offset: true }).nullable(),
          minVersion: z.string().nullable(),
          maxVersion: z.string().nullable(),
          link: z.url().nullable(),
          readAt: z.iso.datetime({ offset: true }).nullable(),
          body: z
            .string()
            .nullable()
            .meta({
              description:
                'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
            }),
        })
        .meta({
          description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
        }),
    ),
}
