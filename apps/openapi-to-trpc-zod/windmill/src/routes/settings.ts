import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const settingsRouter = t.router({
  postSettingsRefreshCustomInstanceUserPwd: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsExternalInstancePgStatus: t.procedure
    .output(ExternalInstancePgStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsExternalInstancePgSetup: t.procedure
    .input(z.object({ rotate_passwords: z.boolean().exactOptional() }))
    .output(ExternalInstancePgSetupReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsExternalInstancePgDatabases: t.procedure
    .output(z.record(z.string(), CustomInstanceDbSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsExternalInstancePgDatabasesName: t.procedure
    .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsExternalInstancePgDatabasesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsListCustomInstancePgDatabases: t.procedure
    .output(z.record(z.string(), CustomInstanceDbSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDatatableRoles: t.procedure
    .input(z.object({ cluster: DatatableRoleClusterSchema.exactOptional() }))
    .output(z.array(InstanceDatatableRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDatatableRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDatatableRolesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .output(InstanceDatatableRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDatatableRolesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsSetupCustomInstancePgDatabaseName: t.procedure
    .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
    .output(CustomInstanceDbSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDropCustomInstancePgDatabaseName: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGlobalKey: t.procedure
    .input(z.object({ key: z.string(), dangerously_reveal_secrets: z.boolean().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsGlobalKey: t.procedure
    .input(z.object({ key: z.string(), value: z.any().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceUi: t.procedure
    .output(
      z.object({
        instance_banner: z.any().exactOptional(),
        accent_color: z.any().exactOptional(),
        api_base_url: z.any().exactOptional(),
        api_base_url_applies_to: z.any().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLocal: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsClientIpTrust: t.procedure
    .output(z.object({ private_ranges_trusted: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsClientIpDiagnostics: t.procedure.output(ClientIpDiagnosticsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsSmtpConfigured: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsTestSmtp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestCriticalChannels: t.procedure
    .input(
      z.array(
        z.object({ email: z.string().exactOptional(), slack_channel: z.string().exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCriticalAlerts: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .int()
          .max(100)
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
          })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCriticalAlertsIdAcknowledge: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string().meta({ examples: ['Critical alert acknowledged'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCriticalAlertsAcknowledgeAll: t.procedure
    .output(z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestLicenseKey: t.procedure
    .input(z.object({ license_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestObjectStorageConfig: t.procedure.input(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsObjectStorageUsage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsObjectStorageUsage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRunLogCleanup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsLogCleanupStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsAuditLogsS3Status: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsAuditLogsS3Backfill: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsAuditLogsS3BackfillStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSendStats: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRestartWorkerGroupWorkerGroup: t.procedure
    .input(z.object({ worker_group: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGetStats: t.procedure
    .output(z.object({ signature: z.string().exactOptional(), data: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLatestKeyRenewalAttempt: t.procedure
    .output(
      z.object({ result: z.string(), attempted_at: z.iso.datetime({ offset: true }) }).nullable(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRenewLicenseKey: t.procedure
    .input(z.object({ license_key: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOfflineLicenseStatus: t.procedure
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
            .meta({
              description: 'Sum of CU rate across workers that pinged in the last 2 minutes.',
            })
            .exactOptional(),
          cu_cap: z.number().exactOptional(),
          cu_over_cap: z.boolean().exactOptional(),
        })
        .nullable(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceHash: t.procedure
    .output(z.object({ instance_hash: z.string().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCustomerPortal: t.procedure
    .input(z.object({ license_key: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsListGlobal: t.procedure
    .input(z.object({ dangerously_reveal_secrets: z.boolean().exactOptional() }))
    .output(z.array(GlobalSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGithubAppStaleWebhooks: t.procedure
    .output(
      z.array(
        z.object({
          workspace_id: z.string(),
          git_repo_resource_path: z.string(),
          registered_url: z.string().nullable().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceConfig: t.procedure
    .input(z.object({ dangerously_reveal_secrets: z.boolean().exactOptional() }))
    .output(InstanceConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsInstanceConfig: t.procedure.input(InstanceConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsTestSecretBackend: t.procedure.input(VaultSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMigrateSecretsToVault: t.procedure
    .input(VaultSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsToDatabase: t.procedure
    .input(VaultSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestAzureKvBackend: t.procedure.input(AzureKeyVaultSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMigrateSecretsToAzureKv: t.procedure
    .input(AzureKeyVaultSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromAzureKv: t.procedure
    .input(AzureKeyVaultSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestAwsSmBackend: t.procedure.input(AwsSecretsManagerSettingsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsMigrateSecretsToAwsSm: t.procedure
    .input(AwsSecretsManagerSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromAwsSm: t.procedure
    .input(AwsSecretsManagerSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestHttpStoreBackend: t.procedure
    .input(
      z.object({
        settings: HttpStoreSettingsSchema,
        workspace_id: z
          .string()
          .meta({ description: 'workspace of a variable whose secret exists in the store' }),
        path: z
          .string()
          .meta({ description: 'path of a variable whose secret exists in the store' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromHttpStore: t.procedure
    .input(HttpStoreSettingsSchema)
    .output(SecretMigrationReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
