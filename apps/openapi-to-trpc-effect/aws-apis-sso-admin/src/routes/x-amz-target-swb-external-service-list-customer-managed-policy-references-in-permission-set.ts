import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  InstanceArnSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
            InstanceArn: (() => {
              const M0 = InstanceArnSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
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
            PermissionSetArn: (() => {
              const M0 = PermissionSetArnSchema
              const M1 = Schema.Unknown.annotate({
                description: 'The ARN of the <code>PermissionSet</code>. ',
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
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
