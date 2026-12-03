import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AuditContextStringSchema,
  GetTemporaryGluePartitionCredentialsResponseSchema,
  PermissionSchema,
  PermissionTypeSchema,
  ValueStringListSchema,
} from '../components'

const t = initTRPC.create()

export const GetTemporaryGluePartitionCredentialsRouter = t.router({
  postGetTemporaryGluePartitionCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TableArn: Schema.String.annotate({ description: "The ARN of the partitions' table." }),
          Partition: Schema.Struct({
            Values: Schema.optionalKey(
              (() => {
                const M0 = ValueStringListSchema
                const M1 = Schema.Unknown.annotate({ description: 'The list of partition values.' })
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
          }).annotate({ description: 'Contains a list of values defining partitions.' }),
          Permissions: Schema.optionalKey(
            Schema.Array(PermissionSchema).annotate({
              description:
                'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
            }),
          ),
          DurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(43200),
            ).annotate({
              description:
                'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
            }),
          ),
          AuditContext: Schema.optionalKey(
            Schema.Struct({
              AdditionalAuditContext: Schema.optionalKey(
                (() => {
                  const M0 = AuditContextStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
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
                'A structure used to include auditing information on the privileged API. ',
            }),
          ),
          SupportedPermissionTypes: Schema.Array(PermissionTypeSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(255))
            .annotate({
              description:
                'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTemporaryGluePartitionCredentialsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
