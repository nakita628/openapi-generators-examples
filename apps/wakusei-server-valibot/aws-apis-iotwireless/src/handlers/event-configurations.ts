import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
      identifierType: v.picklist([
        'PartnerAccountId',
        'DevEui',
        'GatewayEui',
        'WirelessDeviceId',
        'WirelessGatewayId',
      ]),
      partnerType: v.optional(v.literal('Sidewalk')),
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
    v.object({
      Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
      identifierType: v.picklist([
        'PartnerAccountId',
        'DevEui',
        'GatewayEui',
        'WirelessDeviceId',
        'WirelessGatewayId',
      ]),
      partnerType: v.optional(v.literal('Sidewalk')),
      DeviceRegistrationState: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Sidewalk: v.intersect([
                SidewalkEventNotificationConfigurationsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                  ),
                ),
              ]),
              WirelessDeviceIdEventTopic: v.intersect([
                EventNotificationTopicStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Device registration state event configuration object for enabling and disabling relevant topics.',
          ),
        ),
      ),
      Proximity: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Sidewalk: v.intersect([
                SidewalkEventNotificationConfigurationsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                  ),
                ),
              ]),
              WirelessDeviceIdEventTopic: v.intersect([
                EventNotificationTopicStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Proximity event configuration object for enabling and disabling relevant topics.',
          ),
        ),
      ),
      Join: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LoRaWAN: v.intersect([
                LoRaWANJoinEventNotificationConfigurationsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                  ),
                ),
              ]),
              WirelessDeviceIdEventTopic: v.intersect([
                EventNotificationTopicStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Join event configuration object for enabling or disabling topic.'),
        ),
      ),
      ConnectionStatus: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LoRaWAN: v.intersect([
                LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                  ),
                ),
              ]),
              WirelessGatewayIdEventTopic: v.intersect([
                EventNotificationTopicStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Connection status event configuration object for enabling or disabling topic.',
          ),
        ),
      ),
      MessageDeliveryStatus: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Sidewalk: SidewalkEventNotificationConfigurationsSchema,
              WirelessDeviceIdEventTopic: v.intersect([
                EventNotificationTopicStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Message delivery status event configuration object for enabling and disabling relevant topics.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateResourceEventConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
