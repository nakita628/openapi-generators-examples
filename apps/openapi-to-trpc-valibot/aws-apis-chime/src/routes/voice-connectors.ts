import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('associate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
        ForceAssociate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            ),
          ),
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        status: v.optional(v.picklist(['Open', 'InProgress', 'Closed'])),
        'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListProxySessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ParticipantPhoneNumbers: v.pipe(
          v.pipe(v.array(E164PhoneNumberSchema), v.length(2)),
          v.description('The participant phone numbers.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)),
            v.description('The name of the proxy session.'),
          ),
        ),
        ExpiryMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of minutes allowed for the proxy session.'),
          ),
        ),
        Capabilities: v.pipe(
          v.array(CapabilitySchema),
          v.description('The proxy session capabilities.'),
        ),
        NumberSelectionBehavior: v.optional(
          v.pipe(
            v.picklist(['PreferSticky', 'AvoidSticky']),
            v.description(
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
            ),
          ),
        ),
        GeoMatchLevel: v.optional(
          v.pipe(
            v.picklist(['Country', 'AreaCode']),
            v.description(
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
            ),
          ),
        ),
        GeoMatchParams: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Country: v.intersect([
                  CountrySchema,
                  v.pipe(v.any(), v.description('The country.')),
                ]),
                AreaCode: v.intersect([
                  AreaCodeSchema,
                  v.pipe(v.any(), v.description('The area code.')),
                ]),
              }),
            ),
            v.description(
              'The country and area code for a proxy phone number in a proxy phone session.',
            ),
          ),
        ),
      }),
    )
    .output(CreateProxySessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectors: t.procedure
    .input(
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListVoiceConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectors: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector.'),
        ),
        AwsRegion: v.optional(
          v.pipe(
            v.picklist(['us-east-1', 'us-west-2']),
            v.description(
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
            ),
          ),
        ),
        RequireEncryption: v.pipe(
          v.boolean(),
          v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
        ),
      }),
    )
    .output(CreateVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetProxySessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Capabilities: v.pipe(
          v.array(CapabilitySchema),
          v.description('The proxy session capabilities.'),
        ),
        ExpiryMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of minutes allowed for the proxy session.'),
          ),
        ),
      }),
    )
    .output(UpdateProxySessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        proxySessionId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorId: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorId: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector.'),
        ),
        RequireEncryption: v.pipe(
          v.boolean(),
          v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
        ),
      }),
    )
    .output(UpdateVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorId: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        EmergencyCallingConfiguration: v.pipe(
          v.partial(
            v.object({
              DNIS: v.intersect([
                DNISEmergencyCallingConfigurationListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorEmergencyCallingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorOriginationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Origination: v.pipe(
          v.partial(
            v.object({
              Routes: v.intersect([
                OriginationRouteListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
                  ),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorOriginationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetVoiceConnectorProxyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        DefaultSessionExpiryMinutes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The default number of minutes allowed for proxy sessions.'),
        ),
        PhoneNumberPoolCountries: v.pipe(
          v.pipe(v.array(CountrySchema), v.minLength(1), v.maxLength(100)),
          v.description('The countries for proxy phone numbers to be selected from.'),
        ),
        FallBackPhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
            v.description('The phone number to route calls to after a proxy session expires.'),
          ),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
            ),
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorProxyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorStreamingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        StreamingConfiguration: v.pipe(
          v.partial(
            v.object({
              DataRetentionInHours: v.intersect([
                DataRetentionInHoursSchema,
                v.pipe(
                  v.any(),
                  v.description('The retention period, in hours, for the Amazon Kinesis data.'),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('When true, media streaming to Amazon Kinesis is turned off.'),
                ),
              ]),
              StreamingNotificationTargets: v.intersect([
                StreamingNotificationTargetListSchema,
                v.pipe(v.any(), v.description('The streaming notification targets.')),
              ]),
            }),
          ),
          v.description(
            'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorStreamingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorTerminationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Termination: v.pipe(
          v.partial(
            v.object({
              CpsLimit: v.intersect([
                CpsLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The limit on calls per second. Max value based on account service quota. Default value of 1.',
                  ),
                ),
              ]),
              DefaultPhoneNumber: v.intersect([
                E164PhoneNumberSchema,
                v.pipe(v.any(), v.description('The default caller ID phone number.')),
              ]),
              CallingRegions: v.intersect([
                CallingRegionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
                  ),
                ),
              ]),
              CidrAllowedList: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IP addresses allowed to make calls, in CIDR format. Required.',
                  ),
                ),
              ]),
              Disabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When termination settings are disabled, outbound calls can not be made.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorTerminationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('delete'),
        Usernames: v.pipe(
          v.array(SensitiveStringSchema),
          v.description(
            'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('disassociate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        LoggingConfiguration: v.pipe(
          v.partial(
            v.object({
              EnableSIPLogs: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
                ),
              ]),
              EnableMediaMetricLogs: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          ),
        ),
      }),
    )
    .output(PutVoiceConnectorLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationHealth: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorTerminationHealthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationCredentials: t.procedure
    .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(ListVoiceConnectorTerminationCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut: t.procedure
    .input(
      v.object({
        voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('put'),
        Credentials: v.optional(
          v.pipe(v.array(CredentialSchema), v.description('The termination SIP credentials.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
