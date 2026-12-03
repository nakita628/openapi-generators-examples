import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceReadReplicaRouter = t.router({
  getActionCreateDBInstanceReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          SourceDBInstanceIdentifier: Schema.optionalKey(Schema.String),
          DBInstanceClass: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MultiAZ: Schema.optionalKey(Schema.Boolean),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          OptionGroupName: Schema.optionalKey(Schema.String),
          DBParameterGroupName: Schema.optionalKey(Schema.String),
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
            ).annotate({
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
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
          StorageType: Schema.optionalKey(Schema.String),
          CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
          MonitoringInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MonitoringRoleArn: Schema.optionalKey(Schema.String),
          KmsKeyId: Schema.optionalKey(Schema.String),
          PreSignedUrl: Schema.optionalKey(Schema.String),
          EnableIAMDatabaseAuthentication: Schema.optionalKey(Schema.Boolean),
          EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
          PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
          PerformanceInsightsRetentionPeriod: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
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
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          Domain: Schema.optionalKey(Schema.String),
          DomainIAMRoleName: Schema.optionalKey(Schema.String),
          DomainFqdn: Schema.optionalKey(Schema.String),
          DomainOu: Schema.optionalKey(Schema.String),
          DomainAuthSecretArn: Schema.optionalKey(Schema.String),
          DomainDnsIps: Schema.optionalKey(Schema.Array(StringSchema)),
          ReplicaMode: Schema.optionalKey(Schema.Literals(['open-read-only', 'mounted'])),
          MaxAllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          CustomIamInstanceProfile: Schema.optionalKey(Schema.String),
          NetworkType: Schema.optionalKey(Schema.String),
          StorageThroughput: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          EnableCustomerOwnedIp: Schema.optionalKey(Schema.Boolean),
          AllocatedStorage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
          SourceRegion: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CreateDBInstanceReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstanceReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateDBInstanceReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
