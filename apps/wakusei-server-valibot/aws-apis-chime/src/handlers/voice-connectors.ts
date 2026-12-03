import { os } from '@orpc/server'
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

export const postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}#operation=associate-phone-numbers',
    description: 'Associates phone numbers with the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdProxySessions = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/proxy-sessions',
    description: 'Lists the proxy sessions for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListProxySessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorsVoiceConnectorIdProxySessions = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}/proxy-sessions',
    description:
      'Creates a proxy session on the specified Amazon Chime Voice Connector for the specified participant phone numbers.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
              Country: v.intersect([CountrySchema, v.pipe(v.any(), v.description('The country.'))]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectors = os
  .route({
    method: 'GET',
    path: '/voice-connectors',
    description: "Lists the Amazon Chime Voice Connectors for the administrator's AWS account.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      'next-token': v.optional(v.string()),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListVoiceConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectors = os
  .route({
    method: 'POST',
    path: '/voice-connectors',
    description:
      "<p>Creates an Amazon Chime Voice Connector under the administrator's AWS account. You can choose to create an Amazon Chime Voice Connector in a specific AWS Region.</p> <p> Enabling <a>CreateVoiceConnectorRequest$RequireEncryption</a> configures your Amazon Chime Voice Connector to use TLS transport for SIP signaling and Secure RTP (SRTP) for media. Inbound calls use TLS transport, and unencrypted outbound calls are blocked. </p>",
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    description:
      'Gets the specified proxy session details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    description: 'Updates the specified proxy session details, such as voice or SMS capabilities.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    description:
      'Deletes the specified proxy session from the specified Amazon Chime Voice Connector.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorId = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}',
    description:
      'Retrieves details for the specified Amazon Chime Voice Connector, such as timestamps,name, outbound host, and encryption requirements.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorId = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}',
    description: 'Updates details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorId = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}',
    description:
      'Deletes the specified Amazon Chime Voice Connector. Any phone numbers associated with the Amazon Chime Voice Connector must be disassociated from it before it can be deleted.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    description:
      'Gets the emergency calling configuration details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    description:
      'Puts emergency calling configuration details to the specified Amazon Chime Voice Connector, such as emergency phone numbers and calling countries. Origination and termination settings must be enabled for the Amazon Chime Voice Connector before emergency calling can be configured.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    description:
      'Deletes the emergency calling configuration details from the specified Amazon Chime Voice Connector.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdOrigination = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/origination',
    description:
      'Retrieves origination setting details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorOriginationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdOrigination = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/origination',
    description:
      '<p>Adds origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off origination settings.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdOrigination = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/origination',
    description:
      '<p>Deletes the origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the origination settings.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    description:
      'Gets the proxy configuration details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    description:
      'Puts the specified proxy configuration to the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    description: 'Deletes the proxy configuration from the specified Amazon Chime Voice Connector.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdStreamingConfiguration = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    description:
      'Retrieves the streaming configuration details for the specified Amazon Chime Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorStreamingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdStreamingConfiguration = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    description:
      'Adds a streaming configuration for the specified Amazon Chime Voice Connector. The streaming configuration specifies whether media streaming is enabled for sending to Kinesis. It also sets the retention period, in hours, for the Amazon Kinesis data.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    description:
      'Deletes the streaming configuration for the specified Amazon Chime Voice Connector.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdTermination = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/termination',
    description:
      'Retrieves termination setting details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorTerminationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdTermination = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/termination',
    description:
      '<p>Adds termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off termination settings.</p> </note>',
    successDescription: 'Success',
  })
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
                v.description('The IP addresses allowed to make calls, in CIDR format. Required.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorsVoiceConnectorIdTermination = os
  .route({
    method: 'DELETE',
    path: '/voice-connectors/{voiceConnectorId}/termination',
    description:
      '<p>Deletes the termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the termination settings.</p> </note>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=delete',
    description:
      'Deletes the specified SIP credentials used by your equipment to authenticate during call termination.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}#operation=disassociate-phone-numbers',
    description:
      'Disassociates the specified phone numbers from the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/logging-configuration',
    description:
      'Retrieves the logging configuration details for the specified Amazon Chime Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorsVoiceConnectorIdLoggingConfiguration = os
  .route({
    method: 'PUT',
    path: '/voice-connectors/{voiceConnectorId}/logging-configuration',
    description:
      'Adds a logging configuration for the specified Amazon Chime Voice Connector. The logging configuration specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdTerminationHealth = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/termination/health',
    description:
      'Retrieves information about the last time a SIP <code>OPTIONS</code> ping was received from your SIP infrastructure for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetVoiceConnectorTerminationHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdTerminationCredentials = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/termination/credentials',
    description: 'Lists the SIP credentials for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(v.object({ voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(ListVoiceConnectorTerminationCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut = os
  .route({
    method: 'POST',
    path: '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=put',
    description: 'Adds termination SIP credentials for the specified Amazon Chime Voice Connector.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      voiceConnectorId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      operation: v.literal('put'),
      Credentials: v.optional(
        v.pipe(v.array(CredentialSchema), v.description('The termination SIP credentials.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
