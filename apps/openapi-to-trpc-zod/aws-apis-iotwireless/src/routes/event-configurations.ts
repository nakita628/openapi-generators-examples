import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventNotificationTopicStatusSchema,
  GetResourceEventConfigurationResponseSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  SidewalkEventNotificationConfigurationsSchema,
  UpdateResourceEventConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsRouter = t.router({
  getEventConfigurationsIdentifierIdentifierType: t.procedure
    .input(
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
      }),
    )
    .output(GetResourceEventConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurationsIdentifierIdentifierType: t.procedure
    .input(
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
        DeviceRegistrationState: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Join event configuration object for enabling or disabling topic.' })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessGatewayIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({
            Sidewalk: SidewalkEventNotificationConfigurationsSchema.exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Message delivery status event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateResourceEventConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
