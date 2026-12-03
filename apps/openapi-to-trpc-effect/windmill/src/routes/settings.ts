import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  postSettingsRefreshCustomInstanceUserPwd: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsExternalInstancePgStatus: t.procedure
    .output(Schema.toStandardSchemaV1(ExternalInstancePgStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsExternalInstancePgSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ rotate_passwords: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalInstancePgSetupReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsExternalInstancePgDatabases: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, CustomInstanceDbSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsExternalInstancePgDatabasesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsExternalInstancePgDatabasesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsListCustomInstancePgDatabases: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, CustomInstanceDbSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsDatatableRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.optionalKey(DatatableRoleClusterSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceDatatableRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDatatableRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          cluster: Schema.optionalKey(DatatableRoleClusterSchema),
          take_over: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceDatatableRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDatatableRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceDatatableRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsDatatableRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSetupCustomInstancePgDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomInstanceDbSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsDropCustomInstancePgDatabaseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGlobalKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          dangerously_reveal_secrets: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsGlobalKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String, value: Schema.optionalKey(Schema.Unknown) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceUi: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance_banner: Schema.optionalKey(Schema.Unknown),
          accent_color: Schema.optionalKey(Schema.Unknown),
          api_base_url: Schema.optionalKey(Schema.Unknown),
          api_base_url_applies_to: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLocal: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsClientIpTrust: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ private_ranges_trusted: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsClientIpDiagnostics: t.procedure
    .output(Schema.toStandardSchemaV1(ClientIpDiagnosticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsSmtpConfigured: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestSmtp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String,
          smtp: Schema.Struct({
            host: Schema.String,
            username: Schema.String,
            password: Schema.String,
            port: Schema.Number.check(Schema.isInt()),
            from: Schema.String,
            tls_implicit: Schema.Boolean,
            disable_tls: Schema.Boolean,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestCriticalChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(Schema.String),
            slack_channel: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCriticalAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page number to retrieve (minimum value is 1)' }),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Number of alerts per page (maximum is 100)' }),
          acknowledged: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alerts: Schema.optionalKey(Schema.Array(CriticalAlertSchema)),
          total_rows: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of rows matching the query.',
              jsonSchemaExamples: [100],
            }),
          ),
          total_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of pages based on the page size.',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCriticalAlertsIdAcknowledge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['Critical alert acknowledged'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCriticalAlertsAcknowledgeAll: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['All unacknowledged critical alerts acknowledged'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestLicenseKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestObjectStorageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsObjectStorageUsage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            running: Schema.Boolean,
            started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            finished_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            current_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
            scanned_objects: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            folders: Schema.Array(
              Schema.Struct({
                prefix: Schema.String,
                size: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                partial: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            error: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            running: Schema.Boolean,
            started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            finished_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            phase: Schema.String,
            total_service: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            processed_service: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            total_jobs: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            processed_jobs: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            s3_deleted: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            s3_not_found: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            orphans_scanned: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            orphans_deleted: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            errors: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            last_error: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsAuditLogsS3Status: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            last_xmin: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            last_ts: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            bootstrapping: Schema.Boolean,
            last_exported_audit_ts: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            last_run_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            last_run_exported: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            updated_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsAuditLogsS3Backfill: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'inclusive lower bound of the window to export' }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'exclusive upper bound of the window to export' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsAuditLogsS3BackfillStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            running: Schema.Boolean,
            started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            finished_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            phase: Schema.String,
            from: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            to: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            rows_written: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            objects_written: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            last_ts: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            errors: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            last_error: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsSendStats: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRestartWorkerGroupWorkerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGetStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsLatestKeyRenewalAttempt: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            result: Schema.String,
            attempted_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsRenewLicenseKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOfflineLicenseStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            seats_used: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Author-equivalent seats consumed (authors + 0.5 × operators)',
              }),
            ),
            seats_cap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            author_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            operator_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            current_cu: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Sum of CU rate across workers that pinged in the last 2 minutes.',
              }),
            ),
            cu_cap: Schema.optionalKey(Schema.Number),
            cu_over_cap: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceHash: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_hash: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsCustomerPortal: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsListGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dangerously_reveal_secrets: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GlobalSettingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsGithubAppStaleWebhooks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            workspace_id: Schema.String,
            git_repo_resource_path: Schema.String,
            registered_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsInstanceConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dangerously_reveal_secrets: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsInstanceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(InstanceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestSecretBackend: t.procedure
    .input(Schema.toStandardSchemaV1(VaultSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsToVault: t.procedure
    .input(Schema.toStandardSchemaV1(VaultSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsToDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(VaultSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestAzureKvBackend: t.procedure
    .input(Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsToAzureKv: t.procedure
    .input(Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromAzureKv: t.procedure
    .input(Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestAwsSmBackend: t.procedure
    .input(Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsToAwsSm: t.procedure
    .input(Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromAwsSm: t.procedure
    .input(Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTestHttpStoreBackend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: HttpStoreSettingsSchema,
          workspace_id: Schema.String.annotate({
            description: 'workspace of a variable whose secret exists in the store',
          }),
          path: Schema.String.annotate({
            description: 'path of a variable whose secret exists in the store',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsMigrateSecretsFromHttpStore: t.procedure
    .input(Schema.toStandardSchemaV1(HttpStoreSettingsSchema))
    .output(Schema.toStandardSchemaV1(SecretMigrationReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
