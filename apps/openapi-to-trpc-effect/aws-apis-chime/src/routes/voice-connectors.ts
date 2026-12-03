import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AreaCodeSchema,
  AssociatePhoneNumbersWithVoiceConnectorResponseSchema,
  BooleanSchema,
  CallingRegionListSchema,
  CapabilitySchema,
  CountrySchema,
  CpsLimitSchema,
  CreateProxySessionResponseSchema,
  CreateVoiceConnectorResponseSchema,
  CredentialSchema,
  DNISEmergencyCallingConfigurationListSchema,
  DataRetentionInHoursSchema,
  DisassociatePhoneNumbersFromVoiceConnectorResponseSchema,
  E164PhoneNumberSchema,
  GetProxySessionResponseSchema,
  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  GetVoiceConnectorLoggingConfigurationResponseSchema,
  GetVoiceConnectorOriginationResponseSchema,
  GetVoiceConnectorProxyResponseSchema,
  GetVoiceConnectorResponseSchema,
  GetVoiceConnectorStreamingConfigurationResponseSchema,
  GetVoiceConnectorTerminationHealthResponseSchema,
  GetVoiceConnectorTerminationResponseSchema,
  ListProxySessionsResponseSchema,
  ListVoiceConnectorTerminationCredentialsResponseSchema,
  ListVoiceConnectorsResponseSchema,
  OriginationRouteListSchema,
  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  PutVoiceConnectorLoggingConfigurationResponseSchema,
  PutVoiceConnectorOriginationResponseSchema,
  PutVoiceConnectorProxyResponseSchema,
  PutVoiceConnectorStreamingConfigurationResponseSchema,
  PutVoiceConnectorTerminationResponseSchema,
  SensitiveStringSchema,
  StreamingNotificationTargetListSchema,
  StringListSchema,
  UpdateProxySessionResponseSchema,
  UpdateVoiceConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const voiceConnectorsRouter = t.router({
  postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('associate-phone-numbers'),
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
          ForceAssociate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatePhoneNumbersWithVoiceConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          status: Schema.optionalKey(Schema.Literals(['Open', 'InProgress', 'Closed'])),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 65535, {
                expected: 'a string of at most 65535 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProxySessionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          ParticipantPhoneNumbers: Schema.Array(E164PhoneNumberSchema)
            .check(Schema.isBetweenLength(2, 2))
            .annotate({ description: 'The participant phone numbers.' }),
          Name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^$|^[a-zA-Z0-9 ]{0,30}$/)).annotate({
              description: 'The name of the proxy session.',
            }),
          ),
          ExpiryMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of minutes allowed for the proxy session.',
            }),
          ),
          Capabilities: Schema.Array(CapabilitySchema).annotate({
            description: 'The proxy session capabilities.',
          }),
          NumberSelectionBehavior: Schema.optionalKey(
            Schema.Literals(['PreferSticky', 'AvoidSticky']).annotate({
              description:
                'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
            }),
          ),
          GeoMatchLevel: Schema.optionalKey(
            Schema.Literals(['Country', 'AreaCode']).annotate({
              description:
                'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
            }),
          ),
          GeoMatchParams: Schema.optionalKey(
            Schema.Struct({
              Country: Schema.optionalKey(
                (() => {
                  const M0 = CountrySchema
                  const M1 = Schema.Unknown.annotate({ description: 'The country.' })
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
              AreaCode: Schema.optionalKey(
                (() => {
                  const M0 = AreaCodeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The area code.' })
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
                'The country and area code for a proxy phone number in a proxy phone session.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProxySessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVoiceConnectorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector.' }),
          AwsRegion: Schema.optionalKey(
            Schema.Literals(['us-east-1', 'us-west-2']).annotate({
              description:
                ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
            }),
          ),
          RequireEncryption: Schema.Boolean.annotate({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateVoiceConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProxySessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Capabilities: Schema.Array(CapabilitySchema).annotate({
            description: 'The proxy session capabilities.',
          }),
          ExpiryMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of minutes allowed for the proxy session.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProxySessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector.' }),
          RequireEncryption: Schema.Boolean.annotate({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateVoiceConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          EmergencyCallingConfiguration: Schema.Struct({
            DNIS: Schema.optionalKey(
              (() => {
                const M0 = DNISEmergencyCallingConfigurationListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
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
          }).annotate({
            description:
              'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorEmergencyCallingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorOriginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Origination: Schema.Struct({
            Routes: Schema.optionalKey(
              (() => {
                const M0 = OriginationRouteListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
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
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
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
          }).annotate({
            description:
              '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorOriginationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorProxyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          DefaultSessionExpiryMinutes: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The default number of minutes allowed for proxy sessions.',
          }),
          PhoneNumberPoolCountries: Schema.Array(CountrySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'The countries for proxy phone numbers to be selected from.',
            }),
          FallBackPhoneNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\+?[1-9]\d{1,14}$/)).annotate({
              description: 'The phone number to route calls to after a proxy session expires.',
            }),
          ),
          Disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorProxyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorStreamingConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          StreamingConfiguration: Schema.Struct({
            DataRetentionInHours: Schema.optionalKey(
              (() => {
                const M0 = DataRetentionInHoursSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The retention period, in hours, for the Amazon Kinesis data.',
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
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'When true, media streaming to Amazon Kinesis is turned off.',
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
            StreamingNotificationTargets: Schema.optionalKey(
              (() => {
                const M0 = StreamingNotificationTargetListSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The streaming notification targets.',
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
          }).annotate({
            description:
              'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorStreamingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorTerminationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Termination: Schema.Struct({
            CpsLimit: Schema.optionalKey(
              (() => {
                const M0 = CpsLimitSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The limit on calls per second. Max value based on account service quota. Default value of 1.',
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
            DefaultPhoneNumber: Schema.optionalKey(
              (() => {
                const M0 = E164PhoneNumberSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The default caller ID phone number.',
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
            CallingRegions: Schema.optionalKey(
              (() => {
                const M0 = CallingRegionListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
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
            CidrAllowedList: Schema.optionalKey(
              (() => {
                const M0 = StringListSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The IP addresses allowed to make calls, in CIDR format. Required.',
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
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'When termination settings are disabled, outbound calls can not be made.',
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
          }).annotate({
            description:
              'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorTerminationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('delete'),
          Usernames: Schema.Array(SensitiveStringSchema).annotate({
            description:
              'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('disassociate-phone-numbers'),
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorLoggingConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          LoggingConfiguration: Schema.Struct({
            EnableSIPLogs: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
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
            EnableMediaMetricLogs: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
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
          }).annotate({
            description:
              'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVoiceConnectorLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorTerminationHealthResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVoiceConnectorTerminationCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('put'),
          Credentials: Schema.optionalKey(
            Schema.Array(CredentialSchema).annotate({
              description: 'The termination SIP credentials.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
