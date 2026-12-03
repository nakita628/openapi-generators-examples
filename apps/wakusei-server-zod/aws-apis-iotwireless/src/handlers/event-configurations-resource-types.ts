import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetEventConfigurationByResourceTypesResponseSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
} from '../components'

export const getEventConfigurationsResourceTypes = os
  .route({
    method: 'GET',
    path: '/event-configurations-resource-types',
    description: 'Get the event configuration based on resource types.',
    successDescription: 'Success',
  })
  .output(GetEventConfigurationByResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventConfigurationsResourceTypes = os
  .route({
    method: 'PATCH',
    path: '/event-configurations-resource-types',
    description: 'Update the event configuration based on resource types.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceRegistrationState: z
        .object({
          Sidewalk: z
            .intersection(
              SidewalkResourceTypeEventConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Device registration state resource type event configuration object for enabling or disabling topic.',
        })
        .exactOptional(),
      Proximity: z
        .object({
          Sidewalk: z
            .intersection(
              SidewalkResourceTypeEventConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Proximity resource type event configuration object for enabling or disabling topic.',
        })
        .exactOptional(),
      Join: z
        .object({
          LoRaWAN: z
            .intersection(
              LoRaWANJoinResourceTypeEventConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Join resource type event configuration object for enabling or disabling topic.',
        })
        .exactOptional(),
      ConnectionStatus: z
        .object({
          LoRaWAN: z
            .intersection(
              LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Connection status resource type event configuration object for enabling or disabling topic.',
        })
        .exactOptional(),
      MessageDeliveryStatus: z
        .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
        .meta({
          description:
            'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateEventConfigurationByResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
