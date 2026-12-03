import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      tenant: type('string'),
      allowRestaurantOverride: type('boolean').describe(
        'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
      ),
      'category?': type('string').describe(
        'A free text category used to group multiple events. This field is not intended to be used by clients.',
      ),
      'duration?': type('string').describe(
        'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
      ),
      'endDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      )
        .or('null')
        .describe('ISO 8601 format of the end datetime of the offline event.'),
      'legacyTempOfflineType?': LegacyTempOfflineStatusSchema,
      name: type('string').describe('Name of the offline event to be created.'),
      reason: type('string').describe('The reason for creating the offline event.'),
      restaurantIds: type('string').describe(
        'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
      ),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ISO 8601 format of the start datetime of the offline event.'),
    }),
  )
  .output(
    type({
      'restaurantEventId?': type('string').describe('The ID of the offline event created'),
      'restaurantIds?': type('string').describe(
        'A CSV of the restaurant IDs added to the offline event',
      ),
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
  .input(type({ tenant: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
