import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BooleanSchema,
  CreateSipMediaApplicationCallResponseSchema,
  CreateSipMediaApplicationResponseSchema,
  GetSipMediaApplicationLoggingConfigurationResponseSchema,
  GetSipMediaApplicationResponseSchema,
  ListSipMediaApplicationsResponseSchema,
  PutSipMediaApplicationLoggingConfigurationResponseSchema,
  SensitiveStringSchema,
  SipMediaApplicationEndpointSchema,
  UpdateSipMediaApplicationCallResponseSchema,
  UpdateSipMediaApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sipMediaApplicationsRouter = t.router({
  getSipMediaApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 65535, {
                expected: 'a string of at most 65535 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSipMediaApplicationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AwsRegion: Schema.String.annotate({
            description: 'The AWS Region assigned to the SIP media application.',
          }),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The SIP media application name.' }),
          Endpoints: Schema.Array(SipMediaApplicationEndpointSchema)
            .check(Schema.isBetweenLength(1, 1))
            .annotate({
              description:
                'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSipMediaApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          FromPhoneNumber: Schema.String.check(Schema.isPattern(/^\+?[1-9]\d{1,14}$/)).annotate({
            description:
              'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
          }),
          ToPhoneNumber: Schema.String.check(Schema.isPattern(/^\+?[1-9]\d{1,14}$/)).annotate({
            description: 'The phone number that the service should call.',
          }),
          SipHeaders: Schema.optionalKey(
            Schema.Record(Schema.String, SensitiveStringSchema).annotate({
              description: 'The SIP headers added to an outbound call leg.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSipMediaApplicationCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSipMediaApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The new name for the specified SIP media application.' }),
          ),
          Endpoints: Schema.optionalKey(
            Schema.Array(SipMediaApplicationEndpointSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description: 'The new set of endpoints for the specified SIP media application.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSipMediaApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSipMediaApplicationLoggingConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          SipMediaApplicationLoggingConfiguration: Schema.optionalKey(
            Schema.Struct({
              EnableSipMediaApplicationMessageLogs: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Enables application message logs for the SIP media application.',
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
            }).annotate({ description: 'Logging configuration of the SIP media application.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutSipMediaApplicationLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sipMediaApplicationId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          transactionId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Arguments: Schema.Record(Schema.String, SensitiveStringSchema).annotate({
            description:
              'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSipMediaApplicationCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
