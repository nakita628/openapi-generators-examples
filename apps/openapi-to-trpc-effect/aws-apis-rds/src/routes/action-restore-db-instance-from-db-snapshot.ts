import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceFromDBSnapshotRouter = t.router({
  getActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          DBSnapshotIdentifier: Schema.optionalKey(Schema.String),
          DBInstanceClass: Schema.optionalKey(Schema.String),
          Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
          MultiAZ: Schema.optionalKey(Schema.Boolean),
          PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          LicenseModel: Schema.optionalKey(Schema.String),
          DBName: Schema.optionalKey(Schema.String),
          Engine: Schema.optionalKey(Schema.String),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          OptionGroupName: Schema.optionalKey(Schema.String),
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
            ).annotate({
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          StorageType: Schema.optionalKey(Schema.String),
          TdeCredentialArn: Schema.optionalKey(Schema.String),
          TdeCredentialPassword: Schema.optionalKey(Schema.String),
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
          Domain: Schema.optionalKey(Schema.String),
          DomainFqdn: Schema.optionalKey(Schema.String),
          DomainOu: Schema.optionalKey(Schema.String),
          DomainAuthSecretArn: Schema.optionalKey(Schema.String),
          DomainDnsIps: Schema.optionalKey(Schema.Array(StringSchema)),
          CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
          DomainIAMRoleName: Schema.optionalKey(Schema.String),
          EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
          EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(StringSchema)),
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
          DBParameterGroupName: Schema.optionalKey(Schema.String),
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
          CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
          BackupTarget: Schema.optionalKey(Schema.String),
          NetworkType: Schema.optionalKey(Schema.String),
          StorageThroughput: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DBClusterSnapshotIdentifier: Schema.optionalKey(Schema.String),
          AllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('RestoreDBInstanceFromDBSnapshot'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RestoreDBInstanceFromDBSnapshot'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
