import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterRouter = t.router({
  getActionCreateDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AvailabilityZones: Schema.optionalKey(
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
          BackupRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DBClusterIdentifier: Schema.String,
          DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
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
          DBSubnetGroupName: Schema.optionalKey(Schema.String),
          Engine: Schema.String,
          EngineVersion: Schema.optionalKey(Schema.String),
          Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          MasterUsername: Schema.optionalKey(Schema.String),
          MasterUserPassword: Schema.optionalKey(Schema.String),
          PreferredBackupWindow: Schema.optionalKey(Schema.String),
          PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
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
          StorageEncrypted: Schema.optionalKey(Schema.Boolean),
          KmsKeyId: Schema.optionalKey(Schema.String),
          PreSignedUrl: Schema.optionalKey(Schema.String),
          EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(StringSchema)),
          DeletionProtection: Schema.optionalKey(Schema.Boolean),
          GlobalClusterIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z][0-9A-Za-z-:._]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Action: Schema.Literal('CreateDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
