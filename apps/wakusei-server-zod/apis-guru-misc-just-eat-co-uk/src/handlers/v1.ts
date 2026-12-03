import { os } from '@orpc/server'
import * as z from 'zod'
import { LegacyTempOfflineStatusSchema } from '../components'

export const postV1TenantRestaurantsEventOffline = os
  .route({
    method: 'POST',
    path: '/v1/{tenant}/restaurants/event/offline',
    tags: ['Restaurant Events', 'publicly-accessible'],
    summary: 'Create Offline Event',
    description:
      'Creates an event for the specified restaurants that indicates a reason for those restaurants to be offline.',
    successStatus: 201,
  })
  .input(
    z.object({
      tenant: z.string(),
      allowRestaurantOverride: z
        .boolean()
        .meta({
          description:
            'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
        }),
      category: z
        .string()
        .meta({
          description:
            'A free text category used to group multiple events. This field is not intended to be used by clients.',
          deprecated: true,
        })
        .exactOptional(),
      duration: z
        .string()
        .meta({
          description:
            'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
        })
        .exactOptional(),
      endDate: z.iso
        .datetime({ offset: true })
        .min(1)
        .nullable()
        .meta({ description: 'ISO 8601 format of the end datetime of the offline event.' })
        .exactOptional(),
      legacyTempOfflineType: LegacyTempOfflineStatusSchema.exactOptional(),
      name: z.string().meta({ description: 'Name of the offline event to be created.' }),
      reason: z.string().meta({ description: 'The reason for creating the offline event.' }),
      restaurantIds: z
        .string()
        .meta({
          description:
            'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
        }),
      startDate: z.iso
        .datetime({ offset: true })
        .min(1)
        .meta({ description: 'ISO 8601 format of the start datetime of the offline event.' }),
    }),
  )
  .output(
    z
      .object({
        restaurantEventId: z
          .string()
          .meta({ description: 'The ID of the offline event created' })
          .exactOptional(),
        restaurantIds: z
          .string()
          .meta({ description: 'A CSV of the restaurant IDs added to the offline event' })
          .exactOptional(),
      })
      .meta({
        examples: [
          { restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4', restaurantIds: '12345' },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TenantRestaurantsIdEventOffline = os
  .route({
    method: 'DELETE',
    path: '/v1/{tenant}/restaurants/{id}/event/offline',
    tags: ['Restaurant Events', 'publicly-accessible'],
    summary: 'Delete Offline Event',
    description:
      'Removes specified restaurant from offline events. If role header is `System` or `Operations` only events created by the specified role will be affected. If role header is `Restaurant` then all events that have `allowRestaurantOverride=true` will be affected.',
    successDescription: 'No Events to Delete',
  })
  .input(z.object({ tenant: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
