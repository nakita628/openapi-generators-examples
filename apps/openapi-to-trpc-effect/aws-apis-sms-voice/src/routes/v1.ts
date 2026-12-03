import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BooleanSchema,
  CallInstructionsMessageTypeSchema,
  CloudWatchLogsDestinationSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  EventTypesSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  KinesisFirehoseDestinationSchema,
  ListConfigurationSetsResponseSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  SendVoiceMessageResponseSchema,
  SnsDestinationSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1SmsVoiceConfigurationSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          PageSize: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConfigurationSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationSetName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name that you want to give the configuration set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConfigurationSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConfigurationSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConfigurationSetEventDestinationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationSetName: Schema.String,
          EventDestination: Schema.optionalKey(
            Schema.Struct({
              CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestinationSchema),
              Enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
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
              KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestinationSchema),
              MatchingEventTypes: Schema.optionalKey(EventTypesSchema),
              SnsDestination: Schema.optionalKey(SnsDestinationSchema),
            }).annotate({ description: 'An object that defines a single event destination.' }),
          ),
          EventDestinationName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A name that identifies the event destination.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConfigurationSetEventDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConfigurationSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteConfigurationSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ConfigurationSetName: Schema.String,
            EventDestinationName: Schema.String,
            EventDestination: Schema.optionalKey(
              Schema.Struct({
                CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestinationSchema),
                Enabled: Schema.optionalKey(
                  (() => {
                    const M0 = BooleanSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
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
                KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestinationSchema),
                MatchingEventTypes: Schema.optionalKey(EventTypesSchema),
                SnsDestination: Schema.optionalKey(SnsDestinationSchema),
              }).annotate({ description: 'An object that defines a single event destination.' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UpdateConfigurationSetEventDestinationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ConfigurationSetName: Schema.String,
            EventDestinationName: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeleteConfigurationSetEventDestinationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1SmsVoiceVoiceMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CallerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The phone number that appears on recipients' devices when they receive the message.",
            }),
          ),
          ConfigurationSetName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the configuration set that you want to use to send the message.',
            }),
          ),
          Content: Schema.optionalKey(
            Schema.Struct({
              CallInstructionsMessage: Schema.optionalKey(CallInstructionsMessageTypeSchema),
              PlainTextMessage: Schema.optionalKey(PlainTextMessageTypeSchema),
              SSMLMessage: Schema.optionalKey(SSMLMessageTypeSchema),
            }).annotate({
              description:
                'An object that contains a voice message and information about the recipient that you want to send it to.',
            }),
          ),
          DestinationPhoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The phone number that you want to send the voice message to.',
            }),
          ),
          OriginationPhoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendVoiceMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
