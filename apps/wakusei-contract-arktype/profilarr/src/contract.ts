import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type(
        type({
          id: type('number.integer').describe('Instance ID'),
          name: type('string').describe('Display name'),
          type: type("'radarr' | 'sonarr'").describe('Type of Arr instance'),
          url: type('string').describe("Instance URL used by Profilarr's backend for API calls"),
          'external_url?': type('string | null').describe(
            'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
          ),
          'tags?': type('string | null').describe('JSON array of tags'),
          enabled: type('number.integer').describe('Whether the instance is active (0 or 1)'),
          library_refresh_interval: type('number.integer').describe(
            'Library cache refresh interval in minutes (0 = manual)',
          ),
          'library_last_refreshed_at?': type('string | null').describe(
            'Last library refresh timestamp',
          ),
          'detected_version?': type('string | null').describe(
            'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
          ),
          'detected_api?': type('string | null').describe(
            "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
          ),
          'detected_at?': type('string | null').describe(
            'When the last successful version probe ran',
          ),
          created_at: type('string').describe('Creation timestamp'),
          updated_at: type('string').describe('Last update timestamp'),
        }),
      ).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Current server time'),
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
      type({
        version: type('string').describe('Application version'),
        uptime: type('number.integer').describe('Server uptime in seconds'),
        timezone: type('string').describe('Server timezone (IANA, e.g. "America/New_York")'),
        databases: type(
          type({
            id: type('number.integer').describe('Database instance ID'),
            name: type('string').describe('Display name'),
            enabled: type('boolean').describe('Whether the database is active'),
            lastSyncedAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('Last successful sync check timestamp'),
            syncStrategy: type("'manual' | 'auto'").describe('Sync strategy'),
            counts: type({
              customFormats: type('number.integer').describe('Number of custom formats'),
              qualityProfiles: type('number.integer').describe('Number of quality profiles'),
              regularExpressions: type('number.integer').describe('Number of regular expressions'),
              delayProfiles: type('number.integer').describe('Number of delay profiles'),
            }),
          }),
        ).array(),
        arrs: type(
          type({
            id: type('number.integer').describe('Arr instance ID'),
            name: type('string').describe('Display name'),
            type: type("'radarr' | 'sonarr'").describe('Arr application type'),
            enabled: type('boolean').describe('Whether the instance is active'),
            sync: type({
              qualityProfiles: type({
                count: type('number.integer').describe('Number of synced quality profiles'),
                status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
                lastSyncedAt: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('Last successful sync timestamp'),
              }),
              delayProfiles: type({
                configured: type('boolean').describe(
                  'Whether this sync section has been configured',
                ),
                status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
                lastSyncedAt: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('Last successful sync timestamp'),
              }),
              mediaManagement: type({
                configured: type('boolean').describe(
                  'Whether this sync section has been configured',
                ),
                status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
                lastSyncedAt: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('Last successful sync timestamp'),
              }),
            }),
            drift: type(
              type({
                lastCheckedAt: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When drift was last checked'),
                drifted: type('boolean').describe('Whether any section has drifted'),
                details: type({
                  qualityProfiles: type('number.integer').describe(
                    'Number of drifted quality profiles',
                  ),
                  delayProfiles: type('number.integer').describe(
                    'Number of drifted delay profiles',
                  ),
                  mediaManagement: type('number.integer').describe(
                    'Number of drifted media management configs',
                  ),
                }),
              }),
            )
              .or('null')
              .describe('Drift detection result (null until implemented)'),
          }),
        ).array(),
        jobs: type({
          active: type('number.integer').describe('Number of currently running jobs'),
          queued: type('number.integer').describe('Number of queued jobs'),
          nextRunAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Earliest scheduled job run time'),
        }),
        backups: type({
          enabled: type('boolean').describe('Whether automatic backups are enabled'),
          lastBackupAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Timestamp of last backup'),
        }),
        announcements: type({
          unread: type('number.integer').describe(
            "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
          ),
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
    .output(type({})),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        id: type('number.integer').describe('Job queue ID'),
        jobType: type('string').describe('Job type identifier (e.g. backup.create, arr.sync)'),
        status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
          'Current state of the job in the queue',
        ),
        source: type("'manual' | 'schedule' | 'system'").describe('How the job was triggered'),
        createdAt: type('string').describe('When the job was enqueued'),
        startedAt: type('string | null').describe('When execution started (null if still queued)'),
        finishedAt: type('string | null').describe(
          'When execution finished (null if not yet complete)',
        ),
        result: type(
          type({
            status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
              'Outcome of the job execution',
            ),
            output: type('string | null').describe('Human-readable output from the handler'),
            error: type('string | null').describe('Error message if the job failed'),
            durationMs: type('number.integer').describe('Execution time in milliseconds'),
          }),
        )
          .or('null')
          .describe('Latest run result, or null if the job has not executed yet'),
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
      type(
        type({
          filename: type('string').describe('Backup archive filename'),
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('File modification time (when the backup was created)'),
          size: type('number.integer').describe('File size in bytes'),
          sizeFormatted: type('string').describe('Human-readable file size'),
        }),
      ).array(),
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
      type({
        jobId: type('number.integer').describe(
          'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
        ),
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
    .input(type({ filename: type('string') })),
  deleteBackupsFilename: oc
    .route({
      method: 'DELETE',
      path: '/backups/{filename}',
      tags: ['Backups'],
      summary: 'Delete Backup',
      successDescription: 'Backup deleted',
    })
    .input(type({ filename: type('string') }))
    .output(type({ success: 'boolean' })),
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
      type({
        filename: type('string').describe('Stored filename (may differ from upload name)'),
        size: type('number.integer').describe('File size in bytes'),
        sizeFormatted: type('string').describe('Human-readable file size'),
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
      type({
        schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
          'How often automatic backups run',
        ),
        retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
          'Days to keep backups before cleanup deletes them',
        ),
        enabled: type('boolean').describe('Whether automatic backups are enabled'),
        includeDatabase: type('boolean').describe('Whether to include the database in backups'),
        compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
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
      type({
        'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
        'enabled?': 'boolean',
      }).describe('All fields are optional. Only provided fields are updated.'),
    )
    .output(
      type({
        schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
          'How often automatic backups run',
        ),
        retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
          'Days to keep backups before cleanup deletes them',
        ),
        enabled: type('boolean').describe('Whether automatic backups are enabled'),
        includeDatabase: type('boolean').describe('Whether to include the database in backups'),
        compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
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
      type(
        type({
          id: type('string').describe('ULID, immutable once published.'),
          title: 'string',
          severity: type("'info' | 'warning' | 'critical'").describe(
            'Severity level. `critical` is reserved for genuine break-glass messages.',
          ),
          publishedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ISO-8601 UTC. Drives sort order.'),
          expiresAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Null = no expiry.'),
          minVersion: type('string | null').describe(
            'Minimum running version for this announcement to apply.',
          ),
          maxVersion: type('string | null').describe(
            'Maximum running version for this announcement to apply.',
          ),
          link: type('string.url | null').describe('Optional external "Read more" URL.'),
          readAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the announcement was opened in the app. Null = unread.'),
        }).describe('Announcement without body. Returned by the list endpoint.'),
      ).array(),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        id: 'string',
        title: 'string',
        severity: type("'info' | 'warning' | 'critical'").describe(
          'Severity level. `critical` is reserved for genuine break-glass messages.',
        ),
        publishedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        expiresAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        minVersion: 'string | null',
        maxVersion: 'string | null',
        link: 'string.url | null',
        readAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        body: type('string | null').describe(
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
        ),
      }).describe('Announcement with the full markdown body. Returned by the detail endpoint.'),
    ),
}
