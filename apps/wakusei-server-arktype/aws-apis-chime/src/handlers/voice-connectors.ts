import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      operation: type("'associate-phone-numbers'"),
      E164PhoneNumbers: type(E164PhoneNumberSchema)
        .array()
        .describe('List of phone numbers, in E.164 format.'),
      'ForceAssociate?': type('boolean').describe(
        'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'status?': type("'Open' | 'InProgress' | 'Closed'"),
      'next-token?': type('string').narrow(
        (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
      ),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ParticipantPhoneNumbers: type(type(E164PhoneNumberSchema).array())
        .and(type('unknown[] == 2'))
        .describe('The participant phone numbers.'),
      'Name?': type('string')
        .and(/^$|^[a-zA-Z0-9 ]{0,30}$/)
        .describe('The name of the proxy session.'),
      'ExpiryMinutes?': type('number.integer >= 1').describe(
        'The number of minutes allowed for the proxy session.',
      ),
      Capabilities: type(CapabilitySchema).array().describe('The proxy session capabilities.'),
      'NumberSelectionBehavior?': type("'PreferSticky' | 'AvoidSticky'").describe(
        'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
      ),
      'GeoMatchLevel?': type("'Country' | 'AreaCode'").describe(
        'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
      ),
      'GeoMatchParams?': type({
        'Country?': type(CountrySchema).and(type('unknown').describe('The country.')),
        'AreaCode?': type(AreaCodeSchema).and(type('unknown').describe('The area code.')),
      }).describe('The country and area code for a proxy phone number in a proxy phone session.'),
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
    type({
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the Amazon Chime Voice Connector.'),
      'AwsRegion?': type("'us-east-1' | 'us-west-2'").describe(
        ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
      ),
      RequireEncryption: type('boolean').describe(
        'When enabled, requires encryption for the Amazon Chime Voice Connector.',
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      proxySessionId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      proxySessionId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Capabilities: type(CapabilitySchema).array().describe('The proxy session capabilities.'),
      'ExpiryMinutes?': type('number.integer >= 1').describe(
        'The number of minutes allowed for the proxy session.',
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      proxySessionId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the Amazon Chime Voice Connector.'),
      RequireEncryption: type('boolean').describe(
        'When enabled, requires encryption for the Amazon Chime Voice Connector.',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    description:
      'Gets the emergency calling configuration details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      EmergencyCallingConfiguration: type({
        'DNIS?': type(DNISEmergencyCallingConfigurationListSchema).and(
          type('unknown').describe(
            'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
          ),
        ),
      }).describe(
        'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdOrigination = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/origination',
    description:
      'Retrieves origination setting details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      Origination: type({
        'Routes?': type(OriginationRouteListSchema).and(
          type('unknown').describe(
            'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
          ),
        ),
        'Disabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
          ),
        ),
      }).describe(
        '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      DefaultSessionExpiryMinutes: type('number.integer').describe(
        'The default number of minutes allowed for proxy sessions.',
      ),
      PhoneNumberPoolCountries: type(type(CountrySchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('The countries for proxy phone numbers to be selected from.'),
      'FallBackPhoneNumber?': type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe('The phone number to route calls to after a proxy session expires.'),
      'Disabled?': type('boolean').describe(
        'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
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
    type({
      voiceConnectorId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      StreamingConfiguration: type({
        'DataRetentionInHours?': type(DataRetentionInHoursSchema).and(
          type('unknown').describe('The retention period, in hours, for the Amazon Kinesis data.'),
        ),
        'Disabled?': type(BooleanSchema).and(
          type('unknown').describe('When true, media streaming to Amazon Kinesis is turned off.'),
        ),
        'StreamingNotificationTargets?': type(StreamingNotificationTargetListSchema).and(
          type('unknown').describe('The streaming notification targets.'),
        ),
      }).describe(
        'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdTermination = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/termination',
    description:
      'Retrieves termination setting details for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      Termination: type({
        'CpsLimit?': type(CpsLimitSchema).and(
          type('unknown').describe(
            'The limit on calls per second. Max value based on account service quota. Default value of 1.',
          ),
        ),
        'DefaultPhoneNumber?': type(E164PhoneNumberSchema).and(
          type('unknown').describe('The default caller ID phone number.'),
        ),
        'CallingRegions?': type(CallingRegionListSchema).and(
          type('unknown').describe(
            'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
          ),
        ),
        'CidrAllowedList?': type(StringListSchema).and(
          type('unknown').describe(
            'The IP addresses allowed to make calls, in CIDR format. Required.',
          ),
        ),
        'Disabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'When termination settings are disabled, outbound calls can not be made.',
          ),
        ),
      }).describe(
        'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      operation: type("'delete'"),
      Usernames: type(SensitiveStringSchema)
        .array()
        .describe(
          'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      operation: type("'disassociate-phone-numbers'"),
      E164PhoneNumbers: type(E164PhoneNumberSchema)
        .array()
        .describe('List of phone numbers, in E.164 format.'),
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      LoggingConfiguration: type({
        'EnableSIPLogs?': type(BooleanSchema).and(
          type('unknown').describe(
            'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
          ),
        ),
        'EnableMediaMetricLogs?': type(BooleanSchema).and(
          type('unknown').describe(
            'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
          ),
        ),
      }).describe(
        'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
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
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
  .output(GetVoiceConnectorTerminationHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorsVoiceConnectorIdTerminationCredentials = os
  .route({
    method: 'GET',
    path: '/voice-connectors/{voiceConnectorId}/termination/credentials',
    description: 'Lists the SIP credentials for the specified Amazon Chime Voice Connector.',
    successDescription: 'Success',
  })
  .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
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
    type({
      voiceConnectorId: type('string').and(/.*\S.*/),
      operation: type("'put'"),
      'Credentials?': type(CredentialSchema).array().describe('The termination SIP credentials.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
