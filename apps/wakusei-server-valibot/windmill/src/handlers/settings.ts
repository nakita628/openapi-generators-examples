import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AwsSecretsManagerSettingsSchema,
  AzureKeyVaultSettingsSchema,
  ClientIpDiagnosticsSchema,
  CriticalAlertSchema,
  CustomInstanceDbSchema,
  CustomInstanceDbTagSchema,
  DatatableRoleClusterSchema,
  ExternalInstancePgSetupReportSchema,
  ExternalInstancePgStatusSchema,
  GlobalSettingSchema,
  HttpStoreSettingsSchema,
  InstanceConfigSchema,
  InstanceDatatableRoleSchema,
  SecretMigrationReportSchema,
  VaultSettingsSchema,
} from '../components'

export const postSettingsRefreshCustomInstanceUserPwd = os
  .route({
    method: 'POST',
    path: '/settings/refresh_custom_instance_user_pwd',
    tags: ['setting'],
    summary:
      'Refreshes the passwords for the custom_instance_user and the custom_instance_replication_user (used by postgres triggers)',
    successDescription: 'Success',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsExternalInstancePgStatus = os
  .route({
    method: 'GET',
    path: '/settings/external_instance_pg/status',
    tags: ['setting'],
    summary:
      'Returns whether the external instance cluster is configured and how its last setup went',
    successDescription: 'external instance cluster status',
  })
  .output(ExternalInstancePgStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsExternalInstancePgSetup = os
  .route({
    method: 'POST',
    path: '/settings/external_instance_pg/setup',
    tags: ['setting'],
    summary:
      'Sets up the external instance cluster with its saved admin login, optionally rotating the passwords Windmill manages on it (enterprise edition only)',
    successDescription: 'the setup report, also stored as the last setup',
  })
  .input(v.partial(v.object({ rotate_passwords: v.boolean() })))
  .output(ExternalInstancePgSetupReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsExternalInstancePgDatabases = os
  .route({
    method: 'GET',
    path: '/settings/external_instance_pg/databases',
    tags: ['setting'],
    summary:
      'Lists the databases Windmill created on the external instance cluster, with the workspaces whose data tables, Ducklake catalogs or pending fork cleanups use each',
    successDescription: 'databases by name',
  })
  .output(v.record(v.string(), CustomInstanceDbSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsExternalInstancePgDatabasesName = os
  .route({
    method: 'POST',
    path: '/settings/external_instance_pg/databases/{name}',
    tags: ['setting'],
    summary: 'Creates a database on the external instance cluster (enterprise edition only)',
    successDescription: 'database created',
  })
  .input(v.object({ name: v.string(), tag: v.optional(CustomInstanceDbTagSchema) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsExternalInstancePgDatabasesName = os
  .route({
    method: 'DELETE',
    path: '/settings/external_instance_pg/databases/{name}',
    tags: ['setting'],
    summary:
      'Drops a database Windmill created on the external instance cluster, refused while a data table, Ducklake catalog or pending fork cleanup uses it',
    successDescription: 'database dropped',
  })
  .input(v.object({ name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsListCustomInstancePgDatabases = os
  .route({
    method: 'POST',
    path: '/settings/list_custom_instance_pg_databases',
    tags: ['setting'],
    summary: 'Returns the set-up statuses of custom instance pg databases',
    successDescription: 'Statuses of all custom instance dbs',
  })
  .output(v.record(v.string(), CustomInstanceDbSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsDatatableRoles = os
  .route({
    method: 'GET',
    path: '/settings/datatable_roles',
    tags: ['setting'],
    summary: 'list the data table roles of one Windmill-managed Postgres cluster',
    successDescription: "the cluster's role catalog",
  })
  .input(v.object({ cluster: v.optional(DatatableRoleClusterSchema) }))
  .output(v.array(InstanceDatatableRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsDatatableRoles = os
  .route({
    method: 'POST',
    path: '/settings/datatable_roles',
    tags: ['setting'],
    summary: 'create a data table role on a Windmill-managed Postgres cluster',
    successDescription: 'the created role',
  })
  .input(
    v.object({
      name: v.string(),
      cluster: v.optional(DatatableRoleClusterSchema),
      take_over: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
          ),
        ),
      ),
    }),
  )
  .output(InstanceDatatableRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsDatatableRolesId = os
  .route({
    method: 'POST',
    path: '/settings/datatable_roles/{id}',
    tags: ['setting'],
    summary: 'rename a data table role or turn its login on and off',
    successDescription: 'the updated role',
  })
  .input(
    v.object({ id: v.string(), name: v.optional(v.string()), enabled: v.optional(v.boolean()) }),
  )
  .output(InstanceDatatableRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsDatatableRolesId = os
  .route({
    method: 'DELETE',
    path: '/settings/datatable_roles/{id}',
    tags: ['setting'],
    summary: 'drop a data table role from the cluster and from every workspace that named it',
    successDescription: 'deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsSetupCustomInstancePgDatabaseName = os
  .route({
    method: 'POST',
    path: '/settings/setup_custom_instance_pg_database/{name}',
    tags: ['setting'],
    summary:
      'Runs CREATE DATABASE on the Windmill Postgres and grants access to the custom_instance_user',
    successDescription: 'status',
  })
  .input(v.object({ name: v.string(), tag: v.optional(CustomInstanceDbTagSchema) }))
  .output(CustomInstanceDbSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsDropCustomInstancePgDatabaseName = os
  .route({
    method: 'POST',
    path: '/settings/drop_custom_instance_pg_database/{name}',
    tags: ['setting'],
    summary: 'Drops a custom instance database (superadmin only, irreversible)',
    successDescription: 'status',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsGlobalKey = os
  .route({
    method: 'GET',
    path: '/settings/global/{key}',
    tags: ['setting'],
    summary: 'get global settings',
    successDescription: 'status',
  })
  .input(
    v.object({
      key: v.string(),
      dangerously_reveal_secrets: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsGlobalKey = os
  .route({
    method: 'POST',
    path: '/settings/global/{key}',
    tags: ['setting'],
    summary: 'post global settings',
    successDescription: 'status',
  })
  .input(v.object({ key: v.string(), value: v.optional(v.any()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsInstanceUi = os
  .route({
    method: 'GET',
    path: '/settings/instance_ui',
    tags: ['setting'],
    summary: 'get the instance-wide announcement banner, accent color and API base url',
    description:
      'Readable by any authenticated user; every page load reads it. Each value\nis the raw stored setting, or null when unset.\n',
    successDescription:
      'the instance_banner, accent_color, api_base_url and api_base_url_applies_to settings',
  })
  .output(
    v.partial(
      v.object({
        instance_banner: v.any(),
        accent_color: v.any(),
        api_base_url: v.any(),
        api_base_url_applies_to: v.any(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsLocal = os
  .route({
    method: 'GET',
    path: '/settings/local',
    tags: ['setting'],
    summary: 'get local settings',
    successDescription: 'status',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsClientIpTrust = os
  .route({
    method: 'GET',
    path: '/settings/client_ip_trust',
    tags: ['setting'],
    summary: 'whether a whole private range is trusted as proxies',
    description:
      "Any signed-in user. True while a whole private range is trusted as proxies (the default\nwith nothing configured, `private`, or a range such as 10.0.0.0/8): a host on the\ninstance's private network can then claim an address a token's allowlist accepts.\n",
    successDescription: 'whether a whole private range is trusted as proxies',
  })
  .output(v.object({ private_ranges_trusted: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsClientIpDiagnostics = os
  .route({
    method: 'GET',
    path: '/settings/client_ip_diagnostics',
    tags: ['setting'],
    summary: "what the server believes about the caller's client IP and the proxies it has seen",
    description:
      'Superadmin only. How the server resolves the client address of this very request, which\nproxies it trusts for token IP allowlists (enforced) and, when it differs by Cloudflare, for\naudit entries and login rate limits (attributed), and the peers whose forwarding headers\nwere not believed, as seen by the server process answering.\n',
    successDescription: 'client IP diagnostics',
  })
  .output(ClientIpDiagnosticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsSmtpConfigured = os
  .route({
    method: 'GET',
    path: '/settings/smtp_configured',
    tags: ['setting'],
    summary: 'whether instance SMTP is configured',
    description:
      'Readable by any authenticated user. True when this build can send email\nand SMTP is set, either in the smtp_settings instance setting or through\nthe SMTP_* environment variables.\n',
    successDescription: 'whether email notifications can be sent',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestSmtp = os
  .route({
    method: 'POST',
    path: '/settings/test_smtp',
    tags: ['setting'],
    summary: 'test smtp',
    successDescription: 'status',
  })
  .input(
    v.object({
      to: v.string(),
      smtp: v.object({
        host: v.string(),
        username: v.string(),
        password: v.string(),
        port: v.pipe(v.number(), v.integer()),
        from: v.string(),
        tls_implicit: v.boolean(),
        disable_tls: v.boolean(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestCriticalChannels = os
  .route({
    method: 'POST',
    path: '/settings/test_critical_channels',
    tags: ['setting'],
    summary: 'test critical channels',
    successDescription: 'status',
  })
  .input(v.array(v.partial(v.object({ email: v.string(), slack_channel: v.string() }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCriticalAlerts = os
  .route({
    method: 'GET',
    path: '/settings/critical_alerts',
    tags: ['setting'],
    summary: 'Get all critical alerts',
    successDescription: 'Successfully retrieved all critical alerts',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.description('The page number to retrieve (minimum value is 1)'),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('Number of alerts per page (maximum is 100)'),
          v.metadata({ default: 10 }),
        ),
      ),
      acknowledged: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description(
            'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        alerts: v.array(CriticalAlertSchema),
        total_rows: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of rows matching the query.'),
          v.metadata({ examples: [100] }),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of pages based on the page size.'),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCriticalAlertsIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/settings/critical_alerts/{id}/acknowledge',
    tags: ['setting'],
    summary: 'Acknowledge a critical alert',
    successDescription: 'Successfully acknowledged the critical alert',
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
  .output(v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCriticalAlertsAcknowledgeAll = os
  .route({
    method: 'POST',
    path: '/settings/critical_alerts/acknowledge_all',
    tags: ['setting'],
    summary: 'Acknowledge all unacknowledged critical alerts',
    successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
  })
  .output(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestLicenseKey = os
  .route({
    method: 'POST',
    path: '/settings/test_license_key',
    tags: ['setting'],
    summary: 'test license key',
    successDescription: 'status',
  })
  .input(v.object({ license_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestObjectStorageConfig = os
  .route({
    method: 'POST',
    path: '/settings/test_object_storage_config',
    tags: ['setting'],
    summary: 'test object storage config',
    successDescription: 'status',
  })
  .input(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsObjectStorageUsage = os
  .route({
    method: 'GET',
    path: '/settings/object_storage_usage',
    tags: ['setting'],
    summary: 'get current or last object storage usage computation (null if never run)',
    successDescription: 'current or last storage-usage computation state',
  })
  .output(
    v.nullable(
      v.object({
        running: v.boolean(),
        started_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        finished_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        current_prefix: v.optional(v.nullable(v.string())),
        scanned_objects: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folders: v.array(
          v.object({
            prefix: v.string(),
            size: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            partial: v.optional(v.boolean()),
          }),
        ),
        error: v.optional(v.nullable(v.string())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsObjectStorageUsage = os
  .route({
    method: 'POST',
    path: '/settings/object_storage_usage',
    tags: ['setting'],
    summary: 'start a background computation of object storage usage by top-level folder',
    successStatus: 202,
    successDescription: 'computation started',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRunLogCleanup = os
  .route({
    method: 'POST',
    path: '/settings/run_log_cleanup',
    tags: ['setting'],
    summary: 'start a manual cleanup of expired logs from object storage',
    successStatus: 202,
    successDescription: 'cleanup started',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsLogCleanupStatus = os
  .route({
    method: 'GET',
    path: '/settings/log_cleanup_status',
    tags: ['setting'],
    summary: 'get status of the manual log cleanup task',
    successDescription: 'current or last log cleanup status (null if never run)',
  })
  .output(
    v.nullable(
      v.object({
        running: v.boolean(),
        started_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        finished_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        phase: v.string(),
        total_service: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        processed_service: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        total_jobs: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        processed_jobs: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        s3_deleted: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        s3_not_found: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        orphans_scanned: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        orphans_deleted: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        errors: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        last_error: v.optional(v.nullable(v.string())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsAuditLogsS3Status = os
  .route({
    method: 'GET',
    path: '/settings/audit_logs_s3_status',
    tags: ['setting'],
    summary: 'get status of the audit-log object-store export cursor',
    successDescription: 'current export status (null if the feature was never enabled)',
  })
  .output(
    v.nullable(
      v.object({
        last_xmin: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        last_ts: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        bootstrapping: v.boolean(),
        last_exported_audit_ts: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        last_run_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        last_run_exported: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        owner: v.optional(v.nullable(v.string())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsAuditLogsS3Backfill = os
  .route({
    method: 'POST',
    path: '/settings/audit_logs_s3_backfill',
    tags: ['setting'],
    summary: 'start an opt-in historical backfill of audit logs to object storage',
    successStatus: 202,
    successDescription: 'backfill started',
  })
  .input(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('inclusive lower bound of the window to export'),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('exclusive upper bound of the window to export'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsAuditLogsS3BackfillStatus = os
  .route({
    method: 'GET',
    path: '/settings/audit_logs_s3_backfill_status',
    tags: ['setting'],
    summary: 'get status of the audit-log object-store historical backfill',
    successDescription: 'current backfill status (null if never run)',
  })
  .output(
    v.nullable(
      v.object({
        running: v.boolean(),
        started_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        finished_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        phase: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        rows_written: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        objects_written: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        last_ts: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        errors: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        last_error: v.optional(v.nullable(v.string())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsSendStats = os
  .route({
    method: 'POST',
    path: '/settings/send_stats',
    tags: ['setting'],
    summary: 'send stats',
    successDescription: 'status',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRestartWorkerGroupWorkerGroup = os
  .route({
    method: 'POST',
    path: '/settings/restart_worker_group/{worker_group}',
    tags: ['setting'],
    summary: 'restart worker group',
    description:
      'Send a restart signal to all workers in the specified worker group. Workers will gracefully shut down and are expected to be restarted by their supervisor. Requires devops role.',
    successDescription: 'restart signal sent',
  })
  .input(v.object({ worker_group: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsGetStats = os
  .route({
    method: 'GET',
    path: '/settings/get_stats',
    tags: ['setting'],
    summary: 'get telemetry stats with HMAC signature (EE only)',
    successDescription: 'telemetry stats JSON with signature',
  })
  .output(v.partial(v.object({ signature: v.string(), data: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsLatestKeyRenewalAttempt = os
  .route({
    method: 'GET',
    path: '/settings/latest_key_renewal_attempt',
    tags: ['setting'],
    summary: 'get latest key renewal attempt',
    successDescription: 'status',
  })
  .output(
    v.nullable(
      v.object({
        result: v.string(),
        attempted_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsRenewLicenseKey = os
  .route({
    method: 'POST',
    path: '/settings/renew_license_key',
    tags: ['setting'],
    summary: 'renew license key',
    successDescription: 'status',
  })
  .input(v.object({ license_key: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsOfflineLicenseStatus = os
  .route({
    method: 'GET',
    path: '/settings/offline_license_status',
    tags: ['setting'],
    summary: 'get cap-usage status for the currently-loaded offline license',
    description:
      'Returns the live cap status (seats used vs cap, current CU vs cap) for\nthe offline license key currently in use. Returns `null` if no offline\nlicense is loaded. Super-admin only.\n',
    successDescription: 'cap status (or null when no offline license)',
  })
  .output(
    v.nullable(
      v.partial(
        v.object({
          seats_used: v.pipe(
            v.number(),
            v.description('Author-equivalent seats consumed (authors + 0.5 × operators)'),
          ),
          seats_cap: v.pipe(v.number(), v.integer()),
          author_count: v.pipe(v.number(), v.integer()),
          operator_count: v.pipe(v.number(), v.integer()),
          current_cu: v.pipe(
            v.number(),
            v.description('Sum of CU rate across workers that pinged in the last 2 minutes.'),
          ),
          cu_cap: v.number(),
          cu_over_cap: v.boolean(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsInstanceHash = os
  .route({
    method: 'GET',
    path: '/settings/instance_hash',
    tags: ['setting'],
    summary: 'per-instance binding hash for offline license issuance',
    description:
      'Returns the hash a superadmin shares with Windmill support when\nrequesting an offline license. Super-admin only.\n',
    successDescription: 'instance hash',
  })
  .output(v.partial(v.object({ instance_hash: v.nullable(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCustomerPortal = os
  .route({
    method: 'POST',
    path: '/settings/customer_portal',
    tags: ['setting'],
    summary: 'create customer portal session',
    successDescription: 'url to portal',
  })
  .input(v.object({ license_key: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsListGlobal = os
  .route({
    method: 'GET',
    path: '/settings/list_global',
    tags: ['setting'],
    summary: 'list global settings',
    successDescription: 'list of settings',
  })
  .input(
    v.object({
      dangerously_reveal_secrets: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(GlobalSettingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsGithubAppStaleWebhooks = os
  .route({
    method: 'GET',
    path: '/settings/github_app_stale_webhooks',
    tags: ['setting'],
    summary: 'list git-sync repositories whose webhook still points at a previous receiver',
    successDescription: 'repositories needing their git sync settings re-saved',
  })
  .output(
    v.array(
      v.object({
        workspace_id: v.string(),
        git_repo_resource_path: v.string(),
        registered_url: v.optional(v.nullable(v.string())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsInstanceConfig = os
  .route({
    method: 'GET',
    path: '/settings/instance_config',
    tags: ['setting'],
    summary: 'get full instance config (global settings + worker configs)',
    successDescription: 'full instance configuration',
  })
  .input(
    v.object({
      dangerously_reveal_secrets: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(InstanceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettingsInstanceConfig = os
  .route({
    method: 'PUT',
    path: '/settings/instance_config',
    tags: ['setting'],
    summary:
      'update instance config (bulk upsert, no deletes). Empty or missing global_settings/worker_configs are skipped.',
    successDescription: 'instance config updated',
  })
  .input(InstanceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestSecretBackend = os
  .route({
    method: 'POST',
    path: '/settings/test_secret_backend',
    tags: ['setting'],
    summary: 'test secret backend connection (HashiCorp Vault)',
    successDescription: 'connection successful',
  })
  .input(VaultSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsToVault = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_to_vault',
    tags: ['setting'],
    summary: 'migrate secrets from database to HashiCorp Vault',
    successDescription: 'migration report',
  })
  .input(VaultSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsToDatabase = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_to_database',
    tags: ['setting'],
    summary: 'migrate secrets from HashiCorp Vault to database',
    successDescription: 'migration report',
  })
  .input(VaultSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestAzureKvBackend = os
  .route({
    method: 'POST',
    path: '/settings/test_azure_kv_backend',
    tags: ['setting'],
    summary: 'test Azure Key Vault connection',
    successDescription: 'connection successful',
  })
  .input(AzureKeyVaultSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsToAzureKv = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_to_azure_kv',
    tags: ['setting'],
    summary: 'migrate secrets from database to Azure Key Vault',
    successDescription: 'migration report',
  })
  .input(AzureKeyVaultSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsFromAzureKv = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_from_azure_kv',
    tags: ['setting'],
    summary: 'migrate secrets from Azure Key Vault to database',
    successDescription: 'migration report',
  })
  .input(AzureKeyVaultSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestAwsSmBackend = os
  .route({
    method: 'POST',
    path: '/settings/test_aws_sm_backend',
    tags: ['setting'],
    summary: 'test connection to AWS Secrets Manager',
    successDescription: 'connection test result',
  })
  .input(AwsSecretsManagerSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsToAwsSm = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_to_aws_sm',
    tags: ['setting'],
    summary: 'migrate secrets from database to AWS Secrets Manager',
    successDescription: 'migration report',
  })
  .input(AwsSecretsManagerSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsFromAwsSm = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_from_aws_sm',
    tags: ['setting'],
    summary: 'migrate secrets from AWS Secrets Manager to database',
    successDescription: 'migration report',
  })
  .input(AwsSecretsManagerSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestHttpStoreBackend = os
  .route({
    method: 'POST',
    path: '/settings/test_http_store_backend',
    tags: ['setting'],
    summary: 'test the HTTP secret store by reading one secret',
    successDescription: 'connection test result',
  })
  .input(
    v.object({
      settings: HttpStoreSettingsSchema,
      workspace_id: v.pipe(
        v.string(),
        v.description('workspace of a variable whose secret exists in the store'),
      ),
      path: v.pipe(
        v.string(),
        v.description('path of a variable whose secret exists in the store'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsMigrateSecretsFromHttpStore = os
  .route({
    method: 'POST',
    path: '/settings/migrate_secrets_from_http_store',
    tags: ['setting'],
    summary: 'copy the values of HTTP secret store references into the database',
    successDescription: 'migration report',
  })
  .input(HttpStoreSettingsSchema)
  .output(SecretMigrationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
