import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EventNotificationTopicStatusSchema,
  GetResourceEventConfigurationResponseSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  SidewalkEventNotificationConfigurationsSchema,
  UpdateResourceEventConfigurationResponseSchema,
} from '../components'

export const getEventConfigurationsIdentifierIdentifierType = os
  .route({
    method: 'GET',
    path: '/event-configurations/{Identifier}#identifierType',
    description: 'Get the event configuration for a particular resource identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      identifierType: type(
        "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
      ),
      'partnerType?': type("'Sidewalk'"),
    }),
  )
  .output(GetResourceEventConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventConfigurationsIdentifierIdentifierType = os
  .route({
    method: 'PATCH',
    path: '/event-configurations/{Identifier}#identifierType',
    description: 'Update the event configuration for a particular resource identifier.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      identifierType: type(
        "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
      ),
      'partnerType?': type("'Sidewalk'"),
      'DeviceRegistrationState?': type({
        'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
          type('unknown').describe(
            'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
          ),
        ),
        'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
          type('unknown').describe(
            'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
          ),
        ),
      }).describe(
        'Device registration state event configuration object for enabling and disabling relevant topics.',
      ),
      'Proximity?': type({
        'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
          type('unknown').describe(
            'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
          ),
        ),
        'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
          type('unknown').describe(
            'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
          ),
        ),
      }).describe(
        'Proximity event configuration object for enabling and disabling relevant topics.',
      ),
      'Join?': type({
        'LoRaWAN?': type(LoRaWANJoinEventNotificationConfigurationsSchema).and(
          type('unknown').describe(
            'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
          ),
        ),
        'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
          type('unknown').describe(
            'Denotes whether the wireless device ID join event topic is enabled or disabled.',
          ),
        ),
      }).describe('Join event configuration object for enabling or disabling topic.'),
      'ConnectionStatus?': type({
        'LoRaWAN?': type(LoRaWANConnectionStatusEventNotificationConfigurationsSchema).and(
          type('unknown').describe(
            'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
          ),
        ),
        'WirelessGatewayIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
          type('unknown').describe(
            'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
          ),
        ),
      }).describe('Connection status event configuration object for enabling or disabling topic.'),
      'MessageDeliveryStatus?': type({
        'Sidewalk?': SidewalkEventNotificationConfigurationsSchema,
        'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
          type('unknown').describe(
            'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
          ),
        ),
      }).describe(
        'Message delivery status event configuration object for enabling and disabling relevant topics.',
      ),
    }),
  )
  .output(UpdateResourceEventConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
