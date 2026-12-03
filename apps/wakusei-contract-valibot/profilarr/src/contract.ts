import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.array(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Instance ID')),
          name: v.pipe(v.string(), v.description('Display name')),
          type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Type of Arr instance')),
          url: v.pipe(
            v.string(),
            v.description("Instance URL used by Profilarr's backend for API calls"),
          ),
          external_url: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
              ),
              v.metadata({ examples: ['https://radarr.example.com'] }),
            ),
          ),
          tags: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON array of tags'))),
          enabled: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Whether the instance is active (0 or 1)'),
          ),
          library_refresh_interval: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Library cache refresh interval in minutes (0 = manual)'),
          ),
          library_last_refreshed_at: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Last library refresh timestamp')),
          ),
          detected_version: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
              ),
              v.metadata({ examples: ['5.0.0.2569'] }),
            ),
          ),
          detected_api: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
              ),
              v.metadata({ examples: ['v5'] }),
            ),
          ),
          detected_at: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('When the last successful version probe ran'),
            ),
          ),
          created_at: v.pipe(v.string(), v.description('Creation timestamp')),
          updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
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
      v.object({
        status: v.pipe(
          v.picklist(['healthy', 'degraded', 'unhealthy']),
          v.description('Overall health status'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Current server time'),
        ),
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
      v.object({
        version: v.pipe(v.string(), v.description('Application version')),
        uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('Server uptime in seconds')),
        timezone: v.pipe(
          v.string(),
          v.description('Server timezone (IANA, e.g. "America/New_York")'),
        ),
        databases: v.array(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
            name: v.pipe(v.string(), v.description('Display name')),
            enabled: v.pipe(v.boolean(), v.description('Whether the database is active')),
            lastSyncedAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last successful sync check timestamp'),
            ),
            syncStrategy: v.pipe(v.picklist(['manual', 'auto']), v.description('Sync strategy')),
            counts: v.object({
              customFormats: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of custom formats'),
              ),
              qualityProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of quality profiles'),
              ),
              regularExpressions: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of regular expressions'),
              ),
              delayProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of delay profiles'),
              ),
            }),
          }),
        ),
        arrs: v.array(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Arr instance ID')),
            name: v.pipe(v.string(), v.description('Display name')),
            type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Arr application type')),
            enabled: v.pipe(v.boolean(), v.description('Whether the instance is active')),
            sync: v.object({
              qualityProfiles: v.object({
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of synced quality profiles'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
              delayProfiles: v.object({
                configured: v.pipe(
                  v.boolean(),
                  v.description('Whether this sync section has been configured'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
              mediaManagement: v.object({
                configured: v.pipe(
                  v.boolean(),
                  v.description('Whether this sync section has been configured'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
            }),
            drift: v.pipe(
              v.union([
                v.object({
                  lastCheckedAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When drift was last checked'),
                  ),
                  drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
                  details: v.object({
                    qualityProfiles: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted quality profiles'),
                    ),
                    delayProfiles: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted delay profiles'),
                    ),
                    mediaManagement: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted media management configs'),
                    ),
                  }),
                }),
                v.null(),
              ]),
              v.description('Drift detection result (null until implemented)'),
            ),
          }),
        ),
        jobs: v.object({
          active: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of currently running jobs'),
          ),
          queued: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of queued jobs')),
          nextRunAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Earliest scheduled job run time'),
          ),
        }),
        backups: v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
          lastBackupAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Timestamp of last backup'),
          ),
        }),
        announcements: v.object({
          unread: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
            ),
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
    .output(v.object({})),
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
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Job queue ID')),
        jobType: v.pipe(
          v.string(),
          v.description('Job type identifier (e.g. backup.create, arr.sync)'),
        ),
        status: v.pipe(
          v.picklist(['queued', 'running', 'success', 'failed', 'cancelled']),
          v.description('Current state of the job in the queue'),
        ),
        source: v.pipe(
          v.picklist(['manual', 'schedule', 'system']),
          v.description('How the job was triggered'),
        ),
        createdAt: v.pipe(v.string(), v.description('When the job was enqueued')),
        startedAt: v.pipe(
          v.nullable(v.string()),
          v.description('When execution started (null if still queued)'),
        ),
        finishedAt: v.pipe(
          v.nullable(v.string()),
          v.description('When execution finished (null if not yet complete)'),
        ),
        result: v.pipe(
          v.union([
            v.object({
              status: v.pipe(
                v.picklist(['success', 'failure', 'skipped', 'cancelled']),
                v.description('Outcome of the job execution'),
              ),
              output: v.pipe(
                v.nullable(v.string()),
                v.description('Human-readable output from the handler'),
              ),
              error: v.pipe(
                v.nullable(v.string()),
                v.description('Error message if the job failed'),
              ),
              durationMs: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Execution time in milliseconds'),
              ),
            }),
            v.null(),
          ]),
          v.description('Latest run result, or null if the job has not executed yet'),
        ),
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
      v.array(
        v.object({
          filename: v.pipe(
            v.string(),
            v.description('Backup archive filename'),
            v.metadata({ examples: ['backup-2026-03-15-100005.tar.gz'] }),
          ),
          created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('File modification time (when the backup was created)'),
          ),
          size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
          sizeFormatted: v.pipe(
            v.string(),
            v.description('Human-readable file size'),
            v.metadata({ examples: ['12.34 MB'] }),
          ),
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
      v.object({
        jobId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.'),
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
    .input(v.object({ filename: v.string() })),
  deleteBackupsFilename: oc
    .route({
      method: 'DELETE',
      path: '/backups/{filename}',
      tags: ['Backups'],
      summary: 'Delete Backup',
      successDescription: 'Backup deleted',
    })
    .input(v.object({ filename: v.string() }))
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        filename: v.pipe(
          v.string(),
          v.description('Stored filename (may differ from upload name)'),
        ),
        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
        sizeFormatted: v.pipe(v.string(), v.description('Human-readable file size')),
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
      v.object({
        schedule: v.pipe(
          v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
          v.description('How often automatic backups run'),
        ),
        retentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
          v.description('Days to keep backups before cleanup deletes them'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
        includeDatabase: v.pipe(
          v.boolean(),
          v.description('Whether to include the database in backups'),
        ),
        compressionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether backup compression is enabled'),
        ),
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
      v.pipe(
        v.partial(
          v.object({
            schedule: v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
            retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
            enabled: v.boolean(),
          }),
        ),
        v.description('All fields are optional. Only provided fields are updated.'),
      ),
    )
    .output(
      v.object({
        schedule: v.pipe(
          v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
          v.description('How often automatic backups run'),
        ),
        retentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
          v.description('Days to keep backups before cleanup deletes them'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
        includeDatabase: v.pipe(
          v.boolean(),
          v.description('Whether to include the database in backups'),
        ),
        compressionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether backup compression is enabled'),
        ),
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
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('ULID, immutable once published.')),
            title: v.string(),
            severity: v.pipe(
              v.picklist(['info', 'warning', 'critical']),
              v.description(
                'Severity level. `critical` is reserved for genuine break-glass messages.',
              ),
            ),
            publishedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ISO-8601 UTC. Drives sort order.'),
            ),
            expiresAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Null = no expiry.'),
            ),
            minVersion: v.pipe(
              v.nullable(v.string()),
              v.description('Minimum running version for this announcement to apply.'),
            ),
            maxVersion: v.pipe(
              v.nullable(v.string()),
              v.description('Maximum running version for this announcement to apply.'),
            ),
            link: v.pipe(
              v.nullable(v.pipe(v.string(), v.url())),
              v.description('Optional external "Read more" URL.'),
            ),
            readAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the announcement was opened in the app. Null = unread.'),
            ),
          }),
          v.description('Announcement without body. Returned by the list endpoint.'),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.object({
          id: v.string(),
          title: v.string(),
          severity: v.pipe(
            v.picklist(['info', 'warning', 'critical']),
            v.description(
              'Severity level. `critical` is reserved for genuine break-glass messages.',
            ),
          ),
          publishedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          expiresAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minVersion: v.nullable(v.string()),
          maxVersion: v.nullable(v.string()),
          link: v.nullable(v.pipe(v.string(), v.url())),
          readAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          body: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
            ),
          ),
        }),
        v.description('Announcement with the full markdown body. Returned by the detail endpoint.'),
      ),
    ),
}
