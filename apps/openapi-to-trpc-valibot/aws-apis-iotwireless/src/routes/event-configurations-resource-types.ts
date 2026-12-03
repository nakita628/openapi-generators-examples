import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetEventConfigurationByResourceTypesResponseSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypesRouter = t.router({
  getEventConfigurationsResourceTypes: t.procedure
    .output(GetEventConfigurationByResourceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurationsResourceTypes: t.procedure
    .input(
      v.partial(
        v.object({
          DeviceRegistrationState: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Device registration state resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Proximity: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Proximity resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Join: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANJoinResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Join resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          ConnectionStatus: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Connection status resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          MessageDeliveryStatus: v.pipe(
            v.partial(v.object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema })),
            v.description(
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateEventConfigurationByResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
