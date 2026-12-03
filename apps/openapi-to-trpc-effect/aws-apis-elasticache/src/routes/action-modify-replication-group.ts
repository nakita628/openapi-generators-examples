import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  LogDeliveryConfigurationRequestSchema,
  StringSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupRouter = t.router({
  getActionModifyReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.String,
          ReplicationGroupDescription: Schema.optionalKey(Schema.String),
          PrimaryClusterId: Schema.optionalKey(Schema.String),
          SnapshottingClusterId: Schema.optionalKey(Schema.String),
          AutomaticFailoverEnabled: Schema.optionalKey(Schema.Boolean),
          MultiAZEnabled: Schema.optionalKey(Schema.Boolean),
          NodeGroupId: Schema.optionalKey(Schema.String),
          CacheSecurityGroupNames: Schema.optionalKey(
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
          SecurityGroupIds: Schema.optionalKey(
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
          PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
          NotificationTopicArn: Schema.optionalKey(Schema.String),
          CacheParameterGroupName: Schema.optionalKey(Schema.String),
          NotificationTopicStatus: Schema.optionalKey(Schema.String),
          ApplyImmediately: Schema.optionalKey(Schema.Boolean),
          EngineVersion: Schema.optionalKey(Schema.String),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          SnapshotRetentionLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          SnapshotWindow: Schema.optionalKey(Schema.String),
          CacheNodeType: Schema.optionalKey(Schema.String),
          AuthToken: Schema.optionalKey(Schema.String),
          AuthTokenUpdateStrategy: Schema.optionalKey(Schema.Literals(['SET', 'ROTATE', 'DELETE'])),
          UserGroupIdsToAdd: Schema.optionalKey(Schema.Array(UserGroupIdSchema)),
          UserGroupIdsToRemove: Schema.optionalKey(Schema.Array(UserGroupIdSchema)),
          RemoveUserGroups: Schema.optionalKey(Schema.Boolean),
          LogDeliveryConfigurations: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = LogDeliveryConfigurationRequestSchema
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
          IpDiscovery: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          TransitEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
          TransitEncryptionMode: Schema.optionalKey(Schema.Literals(['preferred', 'required'])),
          ClusterMode: Schema.optionalKey(Schema.Literals(['enabled', 'disabled', 'compatible'])),
          Action: Schema.Literal('ModifyReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
