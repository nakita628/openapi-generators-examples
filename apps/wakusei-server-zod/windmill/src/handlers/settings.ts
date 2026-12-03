import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({}))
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
  .input(z.object({ rotate_passwords: z.boolean().exactOptional() }))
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
  .output(z.record(z.string(), CustomInstanceDbSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsExternalInstancePgDatabasesName = os
  .route({
    method: 'POST',
    path: '/settings/external_instance_pg/databases/{name}',
    tags: ['setting'],
    summary: 'Creates a database on the external instance cluster (enterprise edition only)',
    successDescription: 'database created',
  })
  .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
  .output(z.any())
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
  .input(z.object({ name: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsListCustomInstancePgDatabases = os
  .route({
    method: 'POST',
    path: '/settings/list_custom_instance_pg_databases',
    tags: ['setting'],
    summary: 'Returns the set-up statuses of custom instance pg databases',
    successDescription: 'Statuses of all custom instance dbs',
  })
  .output(z.record(z.string(), CustomInstanceDbSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsDatatableRoles = os
  .route({
    method: 'GET',
    path: '/settings/datatable_roles',
    tags: ['setting'],
    summary: 'list the data table roles of one Windmill-managed Postgres cluster',
    successDescription: "the cluster's role catalog",
  })
  .input(z.object({ cluster: DatatableRoleClusterSchema.exactOptional() }))
  .output(z.array(InstanceDatatableRoleSchema))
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
    z.object({
      name: z.string(),
      cluster: DatatableRoleClusterSchema.exactOptional(),
      take_over: z
        .boolean()
        .meta({
          description:
            'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      name: z.string().exactOptional(),
      enabled: z.boolean().exactOptional(),
    }),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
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
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsGlobalKey = os
  .route({
    method: 'GET',
    path: '/settings/global/{key}',
    tags: ['setting'],
    summary: 'get global settings',
    successDescription: 'status',
  })
  .input(z.object({ key: z.string(), dangerously_reveal_secrets: z.stringbool().exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsGlobalKey = os
  .route({
    method: 'POST',
    path: '/settings/global/{key}',
    tags: ['setting'],
    summary: 'post global settings',
    successDescription: 'status',
  })
  .input(z.object({ key: z.string(), value: z.any().exactOptional() }))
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
    z.object({
      instance_banner: z.any().exactOptional(),
      accent_color: z.any().exactOptional(),
      api_base_url: z.any().exactOptional(),
      api_base_url_applies_to: z.any().exactOptional(),
    }),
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
  .output(z.any())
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
  .output(z.object({ private_ranges_trusted: z.boolean() }))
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
  .output(z.boolean())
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
    z.object({
      to: z.string(),
      smtp: z.object({
        host: z.string(),
        username: z.string(),
        password: z.string(),
        port: z.int(),
        from: z.string(),
        tls_implicit: z.boolean(),
        disable_tls: z.boolean(),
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
  .input(
    z.array(
      z.object({ email: z.string().exactOptional(), slack_channel: z.string().exactOptional() }),
    ),
  )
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ description: 'The page number to retrieve (minimum value is 1)' })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(10)
        .meta({ description: 'Number of alerts per page (maximum is 100)' })
        .exactOptional(),
      acknowledged: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      alerts: z.array(CriticalAlertSchema).exactOptional(),
      total_rows: z
        .int()
        .meta({ description: 'Total number of rows matching the query.', examples: [100] })
        .exactOptional(),
      total_pages: z
        .int()
        .meta({ description: 'Total number of pages based on the page size.', examples: [10] })
        .exactOptional(),
    }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.string().meta({ examples: ['Critical alert acknowledged'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCriticalAlertsAcknowledgeAll = os
  .route({
    method: 'POST',
    path: '/settings/critical_alerts/acknowledge_all',
    tags: ['setting'],
    summary: 'Acknowledge all unacknowledged critical alerts',
    successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
  })
  .output(z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestLicenseKey = os
  .route({
    method: 'POST',
    path: '/settings/test_license_key',
    tags: ['setting'],
    summary: 'test license key',
    successDescription: 'status',
  })
  .input(z.object({ license_key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTestObjectStorageConfig = os
  .route({
    method: 'POST',
    path: '/settings/test_object_storage_config',
    tags: ['setting'],
    summary: 'test object storage config',
    successDescription: 'status',
  })
  .input(z.any())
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
    z
      .object({
        running: z.boolean(),
        started_at: z.iso.datetime({ offset: true }),
        finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        current_prefix: z.string().nullable().exactOptional(),
        scanned_objects: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        folders: z.array(
          z.object({
            prefix: z.string(),
            size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            partial: z.boolean().exactOptional(),
          }),
        ),
        error: z.string().nullable().exactOptional(),
      })
      .nullable(),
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
    z
      .object({
        running: z.boolean(),
        started_at: z.iso.datetime({ offset: true }),
        finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        phase: z.string(),
        total_service: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        processed_service: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        total_jobs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        processed_jobs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        s3_deleted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        s3_not_found: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        orphans_scanned: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        orphans_deleted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        errors: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        last_error: z.string().nullable().exactOptional(),
      })
      .nullable(),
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
    z
      .object({
        last_xmin: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        bootstrapping: z.boolean(),
        last_exported_audit_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        last_run_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        last_run_exported: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        updated_at: z.iso.datetime({ offset: true }),
        owner: z.string().nullable().exactOptional(),
      })
      .nullable(),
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
    z.object({
      from: z.iso
        .datetime({ offset: true })
        .meta({ description: 'inclusive lower bound of the window to export' }),
      to: z.iso
        .datetime({ offset: true })
        .meta({ description: 'exclusive upper bound of the window to export' }),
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
    z
      .object({
        running: z.boolean(),
        started_at: z.iso.datetime({ offset: true }),
        finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        phase: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        rows_written: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        objects_written: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        errors: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        last_error: z.string().nullable().exactOptional(),
      })
      .nullable(),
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
  .input(z.object({ worker_group: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsGetStats = os
  .route({
    method: 'GET',
    path: '/settings/get_stats',
    tags: ['setting'],
    summary: 'get telemetry stats with HMAC signature (EE only)',
    successDescription: 'telemetry stats JSON with signature',
  })
  .output(z.object({ signature: z.string().exactOptional(), data: z.string().exactOptional() }))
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
    z.object({ result: z.string(), attempted_at: z.iso.datetime({ offset: true }) }).nullable(),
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
  .input(z.object({ license_key: z.string().exactOptional() }))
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
    z
      .object({
        seats_used: z
          .number()
          .meta({ description: 'Author-equivalent seats consumed (authors + 0.5 × operators)' })
          .exactOptional(),
        seats_cap: z.int().exactOptional(),
        author_count: z.int().exactOptional(),
        operator_count: z.int().exactOptional(),
        current_cu: z
          .number()
          .meta({ description: 'Sum of CU rate across workers that pinged in the last 2 minutes.' })
          .exactOptional(),
        cu_cap: z.number().exactOptional(),
        cu_over_cap: z.boolean().exactOptional(),
      })
      .nullable(),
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
  .output(z.object({ instance_hash: z.string().nullable().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsCustomerPortal = os
  .route({
    method: 'POST',
    path: '/settings/customer_portal',
    tags: ['setting'],
    summary: 'create customer portal session',
    successDescription: 'url to portal',
  })
  .input(z.object({ license_key: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsListGlobal = os
  .route({
    method: 'GET',
    path: '/settings/list_global',
    tags: ['setting'],
    summary: 'list global settings',
    successDescription: 'list of settings',
  })
  .input(z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }))
  .output(z.array(GlobalSettingSchema))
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
    z.array(
      z.object({
        workspace_id: z.string(),
        git_repo_resource_path: z.string(),
        registered_url: z.string().nullable().exactOptional(),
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
  .input(z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }))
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
    z.object({
      settings: HttpStoreSettingsSchema,
      workspace_id: z
        .string()
        .meta({ description: 'workspace of a variable whose secret exists in the store' }),
      path: z.string().meta({ description: 'path of a variable whose secret exists in the store' }),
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
