import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBName: Schema.optionalKey(Schema.String),
          DBInstanceIdentifier: Schema.String,
          AllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DBInstanceClass: Schema.String,
          Engine: Schema.String,
          MasterUsername: Schema.optionalKey(Schema.String),
          MasterUserPassword: Schema.optionalKey(Schema.String),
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
          AvailabilityZone: Schema.optionalKey(Schema.String),
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
          PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
          DBParameterGroupName: Schema.optionalKey(Schema.String),
          BackupRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PreferredBackupWindow: Schema.optionalKey(Schema.String),
          Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MultiAZ: Schema.optionalKey(Schema.Boolean),
          EngineVersion: Schema.optionalKey(Schema.String),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          LicenseModel: Schema.optionalKey(Schema.String),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          OptionGroupName: Schema.optionalKey(Schema.String),
          CharacterSetName: Schema.optionalKey(Schema.String),
          PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
          Tags: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = TagSchema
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
          DBClusterIdentifier: Schema.String,
          StorageType: Schema.optionalKey(Schema.String),
          TdeCredentialArn: Schema.optionalKey(Schema.String),
          TdeCredentialPassword: Schema.optionalKey(Schema.String),
          StorageEncrypted: Schema.optionalKey(Schema.Boolean),
          KmsKeyId: Schema.optionalKey(Schema.String),
          Domain: Schema.optionalKey(Schema.String),
          CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
          MonitoringInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MonitoringRoleArn: Schema.optionalKey(Schema.String),
          DomainIAMRoleName: Schema.optionalKey(Schema.String),
          PromotionTier: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Timezone: Schema.optionalKey(Schema.String),
          EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
          EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
          PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
          EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(StringSchema)),
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CreateDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
