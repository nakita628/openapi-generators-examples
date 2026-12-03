import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { LogTypeListSchema, ProcessorFeatureSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          AllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DBInstanceClass: Schema.optionalKey(Schema.String),
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
          DBSecurityGroups: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          VpcSecurityGroupIds: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          ApplyImmediately: Schema.optionalKey(Schema.Boolean),
          MasterUserPassword: Schema.optionalKey(Schema.String),
          DBParameterGroupName: Schema.optionalKey(Schema.String),
          BackupRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PreferredBackupWindow: Schema.optionalKey(Schema.String),
          PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
          MultiAZ: Schema.optionalKey(Schema.Boolean),
          EngineVersion: Schema.optionalKey(Schema.String),
          AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          LicenseModel: Schema.optionalKey(Schema.String),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          OptionGroupName: Schema.optionalKey(Schema.String),
          NewDBInstanceIdentifier: Schema.optionalKey(Schema.String),
          StorageType: Schema.optionalKey(Schema.String),
          TdeCredentialArn: Schema.optionalKey(Schema.String),
          TdeCredentialPassword: Schema.optionalKey(Schema.String),
          CACertificateIdentifier: Schema.optionalKey(Schema.String),
          Domain: Schema.optionalKey(Schema.String),
          DomainFqdn: Schema.optionalKey(Schema.String),
          DomainOu: Schema.optionalKey(Schema.String),
          DomainAuthSecretArn: Schema.optionalKey(Schema.String),
          DomainDnsIps: Schema.optionalKey(Schema.Array(StringSchema)),
          CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
          MonitoringInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DBPortNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
          MonitoringRoleArn: Schema.optionalKey(Schema.String),
          DomainIAMRoleName: Schema.optionalKey(Schema.String),
          DisableDomain: Schema.optionalKey(Schema.Boolean),
          PromotionTier: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
          EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
          PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
          PerformanceInsightsRetentionPeriod: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
          CloudwatchLogsExportConfiguration: Schema.optionalKey(
            Schema.Struct({
              EnableLogTypes: Schema.optionalKey(
                (() => {
                  const M0 = LogTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The list of log types to enable.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              DisableLogTypes: Schema.optionalKey(
                (() => {
                  const M0 = LogTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The list of log types to disable.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            }),
          ),
          ProcessorFeatures: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = ProcessorFeatureSchema
                const M1 = Schema.Unknown
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
          UseDefaultProcessorFeatures: Schema.optionalKey(Schema.Boolean),
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          MaxAllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          CertificateRotationRestart: Schema.optionalKey(Schema.Boolean),
          ReplicaMode: Schema.optionalKey(Schema.Literals(['open-read-only', 'mounted'])),
          EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
          AwsBackupRecoveryPointArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 43, {
                expected: 'a string of at least 43 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 350, {
                expected: 'a string of at most 350 characters',
              }),
            ),
          ),
          AutomationMode: Schema.optionalKey(Schema.Literals(['full', 'all-paused'])),
          ResumeFullAutomationModeMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          NetworkType: Schema.optionalKey(Schema.String),
          StorageThroughput: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
          RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
          MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
          Engine: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
