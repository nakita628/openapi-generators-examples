import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CreateTopicRuleDestinationResponseSchema,
  DeleteTopicRuleDestinationResponseSchema,
  GetTopicRuleDestinationResponseSchema,
  HttpUrlDestinationConfigurationSchema,
  ListTopicRuleDestinationsResponseSchema,
  UpdateTopicRuleDestinationResponseSchema,
  VpcDestinationConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTopicRuleDestinationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationConfiguration: Schema.Struct({
            httpUrlConfiguration: Schema.optionalKey(
              (() => {
                const M0 = HttpUrlDestinationConfigurationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Configuration of the HTTP URL.',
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
            ),
            vpcConfiguration: Schema.optionalKey(
              (() => {
                const M0 = VpcDestinationConfigurationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Configuration of the virtual private cloud (VPC) connection.',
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
            ),
          }).annotate({ description: 'Configuration of the topic rule destination.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTopicRuleDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String.annotate({ description: 'The ARN of the topic rule destination.' }),
          status: Schema.Literals([
            'ENABLED',
            'IN_PROGRESS',
            'DISABLED',
            'ERROR',
            'DELETING',
          ]).annotate({
            description:
              '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTopicRuleDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTopicRuleDestinationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteTopicRuleDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
