import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LegacyTempOfflineStatusSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1TenantRestaurantsEventOffline: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantRestaurantsIdEventOffline: t.procedure
    .input(z.object({ tenant: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
