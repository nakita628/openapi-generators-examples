import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DeviceRegistrationState?': type({
        'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
          type('unknown').describe(
            'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
          ),
        ),
      }).describe(
        'Device registration state resource type event configuration object for enabling or disabling topic.',
      ),
      'Proximity?': type({
        'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
          type('unknown').describe(
            'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
          ),
        ),
      }).describe(
        'Proximity resource type event configuration object for enabling or disabling topic.',
      ),
      'Join?': type({
        'LoRaWAN?': type(LoRaWANJoinResourceTypeEventConfigurationSchema).and(
          type('unknown').describe(
            'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
          ),
        ),
      }).describe('Join resource type event configuration object for enabling or disabling topic.'),
      'ConnectionStatus?': type({
        'LoRaWAN?': type(LoRaWANConnectionStatusResourceTypeEventConfigurationSchema).and(
          type('unknown').describe(
            'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
          ),
        ),
      }).describe(
        'Connection status resource type event configuration object for enabling or disabling topic.',
      ),
      'MessageDeliveryStatus?': type({
        'Sidewalk?': SidewalkResourceTypeEventConfigurationSchema,
      }).describe(
        'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
      ),
    }),
  )
  .output(UpdateEventConfigurationByResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
